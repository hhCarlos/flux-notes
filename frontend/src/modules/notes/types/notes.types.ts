export type Note = {
  id: number;
  title: string;
  description: string;
  author: string;
  created_at: string;
  updated_at: string;
};

export type CreateNoteRequest = {
  title: string;
  description: string;
  author: string;
};

export type NotesResponse = {
  message: string;
  status: string;
  version: string;
  environment: string;
  data: Note[];
};

export type NoteResponse = {
  message: string;
  status: string;
  version: string;
  environment: string;
  data: Note;
};
