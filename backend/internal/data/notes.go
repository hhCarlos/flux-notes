package data

import "time"

type Note struct {
	ID          int64     `json:"id"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
	Title       string    `json:"title"`
	Description string    `json:"description"`
	Author      string    `json:"author"`
}

type CreateNoteRequest struct {
	Title       string `json:"title"`
	Description string `json:"description"`
	Author      string `json:"author"`
}

type UpdateNoteRequest struct {
	Title       string `json:"title"`
	Description string `json:"description"`
	Author      string `json:"author"`
}

type NotesResponse = APIResponse[[]Note]
type NoteResponse = APIResponse[Note]

func GetMockNotes() []Note {
	return []Note{}
}
