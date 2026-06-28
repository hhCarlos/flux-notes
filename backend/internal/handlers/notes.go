package handlers

import (
	"encoding/json"
	"errors"
	"flux-notes-backend/internal/app"
	"flux-notes-backend/internal/data"
	"flux-notes-backend/internal/httpresponse"
	"net/http"
	"strconv"
	"strings"
	"time"
)

var (
	ErrTitleRequired       = errors.New("Title is required")
	ErrDescriptionRequired = errors.New("Description is required")
	ErrAuthorRequired      = errors.New("Author is required")
	ErrNoteNotFound        = errors.New("Note not found")
	ErrInvalidPayload      = errors.New("Invalid request payload")
)

func NotesHandler(app *app.Application) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		switch r.Method {
		case http.MethodGet:
			getNotes(app, w, r)
		case http.MethodPost:
			postNote(app, w, r)
		case http.MethodDelete:
			deleteNotes(app, w, r)

		default:
			writeError(w, http.StatusMethodNotAllowed, "Method not allowed")
		}
	}
}

func NotesHandlerById(app *app.Application) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		idText := strings.TrimPrefix(r.URL.Path, "/v1/notes/")
		if idText == "" || strings.Contains(idText, "/") {
			writeNoteError(w, http.StatusNotFound, ErrNoteNotFound)
			return
		}

		id, err := strconv.ParseInt(idText, 10, 64)
		if err != nil || id < 1 {
			writeError(w, http.StatusBadRequest, "Invalid note id")
			return
		}

		switch r.Method {
		case http.MethodGet:
			getNoteByID(app, w, r, id)
		case http.MethodDelete:
			deleteNoteByID(app, w, r, id)
		case http.MethodPut:
			updateNoteByID(app, w, r, id)
		default:
			writeError(w, http.StatusMethodNotAllowed, "Method not allowed")
		}
	}
}

func getNoteByID(app *app.Application, w http.ResponseWriter, _ *http.Request, id int64) {
	note, found := findNoteByID(app.Notes, id)
	if !found {
		writeNoteError(w, http.StatusNotFound, ErrNoteNotFound)
		return
	}

	response := data.NoteResponse{
		Status:      "success",
		Message:     "Note retrieved successfully",
		Version:     "1.0.0",
		Environment: app.Config.Env,
		Data:        *note,
	}

	if err := httpresponse.WriteJSON(w, http.StatusOK, response); err != nil {
		app.Logger.Println(err)
	}
}

func deleteNoteByID(app *app.Application, w http.ResponseWriter, r *http.Request, id int64) {
	index, found := findNoteIndex(app.Notes, id)
	if !found {
		writeNoteError(w, http.StatusNotFound, ErrNoteNotFound)
		return
	}

	app.Notes = append(app.Notes[:index], app.Notes[index+1:]...)

	response := data.APIResponse[any]{
		Status:      "success",
		Message:     "Note deleted successfully",
		Version:     "1.0.0",
		Environment: app.Config.Env,
		Data:        nil,
	}

	if err := httpresponse.WriteJSON(w, http.StatusOK, response); err != nil {
		app.Logger.Println(err)
	}
}

func updateNoteByID(app *app.Application, w http.ResponseWriter, r *http.Request, id int64) {
	note, found := findNoteByID(app.Notes, id)
	if !found {
		writeNoteError(w, http.StatusNotFound, ErrNoteNotFound)
		return
	}

	var input data.UpdateNoteRequest
	if err := decodeJSON(r, &input); err != nil {
		writeNoteError(w, http.StatusBadRequest, err)
		return
	}

	if err := validateNoteInput(input.Title, input.Description, input.Author); err != nil {
		writeNoteError(w, http.StatusBadRequest, err)
		return
	}

	note.Title = input.Title
	note.Description = input.Description
	note.Author = input.Author
	note.UpdatedAt = time.Now().UTC()

	response := data.NoteResponse{
		Status:      "success",
		Message:     "Note updated successfully",
		Version:     "1.0.0",
		Environment: app.Config.Env,
		Data:        *note,
	}

	if err := httpresponse.WriteJSON(w, http.StatusOK, response); err != nil {
		app.Logger.Println(err)
	}
}

func findNoteByID(notes []data.Note, id int64) (*data.Note, bool) {
	for i := range notes {
		if notes[i].ID == id {
			return &notes[i], true
		}
	}

	return nil, false
}

func findNoteIndex(notes []data.Note, id int64) (int, bool) {
	for index, note := range notes {
		if note.ID == id {
			return index, true
		}
	}

	return 0, false
}

func getNotes(app *app.Application, w http.ResponseWriter, _ *http.Request) {
	response := data.NotesResponse{
		Status:      "success",
		Message:     "Notes retrieved successfully",
		Version:     "1.0.0",
		Environment: app.Config.Env,
		Data:        app.Notes,
	}

	if err := httpresponse.WriteJSON(w, http.StatusOK, response); err != nil {
		app.Logger.Println(err)
	}
}

func deleteNotes(app *app.Application, w http.ResponseWriter, _ *http.Request) {
	if app.Config.Env != "development" {
		writeError(w, http.StatusForbidden, "Operation not allowed.")
		return
	}

	app.Notes = nil

	response := data.NotesResponse{
		Status:      "success",
		Message:     "Note deleted for developers propuse.",
		Version:     "1.0.0",
		Environment: app.Config.Env,
		Data:        app.Notes,
	}

	if err := httpresponse.WriteJSON(w, http.StatusOK, response); err != nil {
		app.Logger.Println(err)
	}
}

func postNote(app *app.Application, w http.ResponseWriter, r *http.Request) {
	var input data.CreateNoteRequest
	if err := decodeJSON(r, &input); err != nil {
		writeNoteError(w, http.StatusBadRequest, err)
		return
	}

	if err := validateNoteInput(input.Title, input.Description, input.Author); err != nil {
		writeNoteError(w, http.StatusBadRequest, err)
		return
	}

	now := time.Now().UTC()
	newNote := data.Note{
		ID:          nextNoteID(app.Notes),
		Title:       input.Title,
		Description: input.Description,
		Author:      input.Author,
		CreatedAt:   now,
		UpdatedAt:   now,
	}

	app.Notes = append(app.Notes, newNote)

	response := data.NoteResponse{
		Status:      "success",
		Message:     "Note created successfully",
		Version:     "1.0.0",
		Environment: app.Config.Env,
		Data:        newNote,
	}

	if err := httpresponse.WriteJSON(w, http.StatusCreated, response); err != nil {
		app.Logger.Println(err)
	}
}

func decodeJSON(r *http.Request, dst any) error {
	decoder := json.NewDecoder(r.Body)
	decoder.DisallowUnknownFields()

	if err := decoder.Decode(dst); err != nil {
		return ErrInvalidPayload
	}

	return nil
}

func validateNoteInput(title, description, author string) error {
	if strings.TrimSpace(title) == "" {
		return ErrTitleRequired
	}

	if strings.TrimSpace(description) == "" {
		return ErrDescriptionRequired
	}

	if strings.TrimSpace(author) == "" {
		return ErrAuthorRequired
	}

	return nil
}

func nextNoteID(notes []data.Note) int64 {
	var maxID int64
	for _, note := range notes {
		if note.ID > maxID {
			maxID = note.ID
		}
	}

	return maxID + 1
}

func writeNoteError(w http.ResponseWriter, status int, err error) {
	writeError(w, status, noteErrorMessage(err))
}

func noteErrorMessage(err error) string {
	switch {
	case errors.Is(err, ErrTitleRequired):
		return ErrTitleRequired.Error()
	case errors.Is(err, ErrDescriptionRequired):
		return ErrDescriptionRequired.Error()
	case errors.Is(err, ErrAuthorRequired):
		return ErrAuthorRequired.Error()
	case errors.Is(err, ErrNoteNotFound):
		return ErrNoteNotFound.Error()
	case errors.Is(err, ErrInvalidPayload):
		return ErrInvalidPayload.Error()
	default:
		return err.Error()
	}
}

func writeError(w http.ResponseWriter, status int, message string) {
	_ = httpresponse.WriteJSON(w, status, map[string]string{
		"status":  "error",
		"message": message,
	})
}
