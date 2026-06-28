package handlers

import (
	"flux-notes-backend/internal/app"
	"flux-notes-backend/internal/httpresponse"
	"net/http"
)

func HealthCheck(app *app.Application) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
			return
		}

		response := map[string]string{
			"status":      "healthy",
			"message":     "API is healthy",
			"version":     "1.0.0",
			"environment": app.Config.Env,
		}

		if err := httpresponse.WriteJSON(w, http.StatusOK, response); err != nil {
			app.Logger.Println(err)
		}
	}
}
