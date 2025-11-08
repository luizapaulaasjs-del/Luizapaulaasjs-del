package main

import (
	"errors"
	"time"
)

// Task representa uma tarefa no Kanban
type Task struct {
	ID          string    `json:"id"`
	Title       string    `json:"title"`
	Description string    `json:"description"`
	Status      string    `json:"status"` // "todo", "in_progress", "done"
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

// ValidStatuses define os status válidos para uma tarefa
var ValidStatuses = map[string]bool{
	"todo":        true,
	"in_progress": true,
	"done":        true,
}

// Validate valida os campos da tarefa
func (t *Task) Validate() error {
	if t.Title == "" {
		return errors.New("título é obrigatório")
	}
	if !ValidStatuses[t.Status] {
		return errors.New("status inválido. Use: todo, in_progress ou done")
	}
	return nil
}
