// go run ./cmd/api

// TODOS
// -> Generar utileria para regresar JSON con formato estandarizado (ejemplo: {"status": "success", "data": {...}})

package main

import (
	"flag"
	"flux-notes-backend/internal/app"
	"flux-notes-backend/internal/middleware"
	"flux-notes-backend/internal/routes"
	"fmt"
	"log"
	"net/http"
	"os"
	"time"
)

const version = "1.0.0"

func main() {
	var cfg app.Config

	flag.IntVar(&cfg.Port, "port", 4000, "Server port to listen on")
	flag.StringVar(&cfg.Env, "env", "development", "Environment (development|staging|production)")
	flag.Parse()

	logger := log.New(os.Stdout, "", log.Ldate|log.Ltime)

	app := &app.Application{
		Config: cfg,
		Logger: logger,
	}

	addr := fmt.Sprintf(":%d", cfg.Port)

	srv := &http.Server{
		Addr:         addr,
		Handler:      middleware.EnableCORS(routes.Route(app)),
		IdleTimeout:  time.Minute,
		ReadTimeout:  time.Second * 10,
		WriteTimeout: time.Second * 30,
	}

	logger.Printf("Starting server on %s in %s environment", addr, app.Config.Env)
	err := srv.ListenAndServe()
	logger.Fatal(err)
}
