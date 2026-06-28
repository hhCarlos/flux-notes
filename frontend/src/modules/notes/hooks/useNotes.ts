import { useEffect, useState } from "react";
import type { Note } from "../types/notes.types";
import { getNotes, postNote } from "../services/notes.service";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loadingNotes, setLoadingNotes] = useState(false);
  const [errorNotes, setErrorNotes] = useState<string | null>(null);

  const [creatingNote, setCreatingNote] = useState(false);
  const [errorCreatingNote, setErrorCreatingNote] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    author: "",
  });

  async function fetchNotes() {
    try {
      setLoadingNotes(true);
      setErrorNotes(null);

      const response = await getNotes();

      console.log('Notas obtenidas:', response);

      setNotes(response.data);
    } catch(e) {
      setErrorNotes("No se puede cargar las notas.");
      console.log('Error al cargar las notas:', e);
    } finally {
      setLoadingNotes(false);
    }
  }

  async function createNote(formData: typeof form) {
    try {
      setCreatingNote(true);
      setErrorCreatingNote(null);

      console.log("Creando nota con datos:", formData);

      const response = await postNote(formData);

      console.log('Nota creada:', response);
    } catch(e) {
      setErrorCreatingNote("No se puede crear la nota.");
      console.log('Error al crear la nota:', e);
    } finally {
      setCreatingNote(false);
      fetchNotes();
    }
  }

  function updateField(field: keyof typeof form, value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  return {
    form,
    notes,
    loadingNotes,
    errorNotes,
    creatingNote,
    errorCreatingNote,
    updateField,
    fetchNotes,
    createNote,
  }
}
