package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"sync"
	"time"

	"github.com/google/uuid"
)

// TaskStore gerencia o armazenamento de tarefas em memória
type TaskStore struct {
	tasks map[string]*Task
	mu    sync.RWMutex
}

// NewTaskStore cria uma nova instância do TaskStore
func NewTaskStore() *TaskStore {
	return &TaskStore{
		tasks: make(map[string]*Task),
	}
}

// GetAll retorna todas as tarefas
func (ts *TaskStore) GetAll() []*Task {
	ts.mu.RLock()
	defer ts.mu.RUnlock()

	tasks := make([]*Task, 0, len(ts.tasks))
	for _, task := range ts.tasks {
		tasks = append(tasks, task)
	}
	return tasks
}

// Get retorna uma tarefa específica
func (ts *TaskStore) Get(id string) (*Task, bool) {
	ts.mu.RLock()
	defer ts.mu.RUnlock()

	task, exists := ts.tasks[id]
	return task, exists
}

// Create adiciona uma nova tarefa
func (ts *TaskStore) Create(task *Task) {
	ts.mu.Lock()
	defer ts.mu.Unlock()

	task.ID = uuid.New().String()
	task.CreatedAt = time.Now()
	task.UpdatedAt = time.Now()
	ts.tasks[task.ID] = task
}

// Update atualiza uma tarefa existente
func (ts *TaskStore) Update(id string, task *Task) bool {
	ts.mu.Lock()
	defer ts.mu.Unlock()

	if _, exists := ts.tasks[id]; !exists {
		return false
	}

	task.ID = id
	task.UpdatedAt = time.Now()
	// Mantém a data de criação original
	if oldTask, ok := ts.tasks[id]; ok {
		task.CreatedAt = oldTask.CreatedAt
	}
	ts.tasks[id] = task
	return true
}

// Delete remove uma tarefa
func (ts *TaskStore) Delete(id string) bool {
	ts.mu.Lock()
	defer ts.mu.Unlock()

	if _, exists := ts.tasks[id]; !exists {
		return false
	}

	delete(ts.tasks, id)
	return true
}

// Handlers HTTP

// HandleGetTasks retorna todas as tarefas
func HandleGetTasks(store *TaskStore) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		tasks := store.GetAll()
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(tasks)
	}
}

// HandleCreateTask cria uma nova tarefa
func HandleCreateTask(store *TaskStore) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var task Task
		if err := json.NewDecoder(r.Body).Decode(&task); err != nil {
			http.Error(w, fmt.Sprintf("Erro ao decodificar JSON: %v", err), http.StatusBadRequest)
			return
		}

		if err := task.Validate(); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		store.Create(&task)

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(task)
	}
}

// HandleUpdateTask atualiza uma tarefa existente
func HandleUpdateTask(store *TaskStore) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := r.PathValue("id")
		if id == "" {
			http.Error(w, "ID da tarefa é obrigatório", http.StatusBadRequest)
			return
		}

		var task Task
		if err := json.NewDecoder(r.Body).Decode(&task); err != nil {
			http.Error(w, fmt.Sprintf("Erro ao decodificar JSON: %v", err), http.StatusBadRequest)
			return
		}

		if err := task.Validate(); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		if !store.Update(id, &task) {
			http.Error(w, "Tarefa não encontrada", http.StatusNotFound)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(task)
	}
}

// HandleDeleteTask remove uma tarefa
func HandleDeleteTask(store *TaskStore) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := r.PathValue("id")
		if id == "" {
			http.Error(w, "ID da tarefa é obrigatório", http.StatusBadRequest)
			return
		}

		if !store.Delete(id) {
			http.Error(w, "Tarefa não encontrada", http.StatusNotFound)
			return
		}

		w.WriteHeader(http.StatusNoContent)
	}
}
