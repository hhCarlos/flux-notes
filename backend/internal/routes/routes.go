package routes

import (
	"flux-notes-backend/internal/app"
	"flux-notes-backend/internal/handlers"
	"net/http"
)

func Route(app *app.Application) http.Handler {
	mux := http.NewServeMux()

	mux.HandleFunc("/v1/health", handlers.HealthCheck(app))
	mux.HandleFunc("/v1/notes", handlers.NotesHandler(app))
	mux.HandleFunc("/v1/notes/", handlers.NotesHandlerById(app))

	return mux
}
