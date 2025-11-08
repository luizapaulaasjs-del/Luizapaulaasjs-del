package main

import (
	"log"
	"net/http"
)

// CORSMiddleware adiciona headers CORS às respostas
func CORSMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		// Handle preflight requests
		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}

func main() {
	store := NewTaskStore()

	mux := http.NewServeMux()

	// Rotas da API
	mux.HandleFunc("GET /tasks", HandleGetTasks(store))
	mux.HandleFunc("POST /tasks", HandleCreateTask(store))
	mux.HandleFunc("PUT /tasks/{id}", HandleUpdateTask(store))
	mux.HandleFunc("DELETE /tasks/{id}", HandleDeleteTask(store))

	// Aplicar middleware CORS
	handler := CORSMiddleware(mux)

	port := ":8080"
	log.Printf("Servidor rodando na porta %s", port)
	log.Fatal(http.ListenAndServe(port, handler))
}
