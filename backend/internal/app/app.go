package app

import (
	"flux-notes-backend/internal/data"
	"log"
)

type Config struct {
	Port int
	Env  string
}

type Application struct {
	Config Config
	Logger *log.Logger
	Notes  []data.Note
}
