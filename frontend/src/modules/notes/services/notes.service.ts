import { httpGet, httpPost } from "../../../shared/services/httpClient";
import type { CreateNoteRequest, NoteResponse, NotesResponse } from "../types/notes.types";

export function getNotes() {
  return httpGet<NotesResponse>("/v1/notes");
}

export function postNote(noteData: CreateNoteRequest) {
  return httpPost<NoteResponse>("/v1/notes", noteData);
}
