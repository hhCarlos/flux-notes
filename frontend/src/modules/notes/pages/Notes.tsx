import './styles.css';
import { useNotes } from "../hooks/useNotes";
import { Header } from '../components/header/Header';
import { EmptyState } from '../../../shared/components/states/empty-state/EmptyState';
import { ModalBase } from '../../../shared/components/ModalBase/ModalBase';
import { useState } from 'react';
import { BaseInput } from '../../../shared/components/ui/base-input/BaseInput';
import { BaseTextArea } from '../../../shared/components/ui/base-textarea/BaseTextArea';

export function Notes() {
  const { form, updateField, notes, loadingNotes, errorNotes, createNote } = useNotes();
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleShowModal() {
    setIsModalOpen((prev: boolean) => !prev);
  }

  function handleCreateNote() {
    createNote(form);
    setIsModalOpen(false);
  }

  function renderCreateNoteModal() {
    return (
      <ModalBase
        title="Crear nota"
        isOpen={isModalOpen}
        closeOnEsc
        closeOnBackdrop
        onConfirm={handleCreateNote}
        onCancel={handleShowModal}
        confirmTestId="create-note-confirm-button"
        cancelTestId="create-note-cancel-button"
      >
        <BaseInput
          value={form.title}
          onChange={(value) => updateField("title", value)}
          name="noteTitle"
          label="Título"
          placeholder="Escribe el título de la nota"
          required
          maxLength={50}
          minLength={3}
          showCounter
          data-testid="note-title-input"
        />

        <BaseTextArea
          value={form.description}
          onChange={(value) => updateField("description", value)}
          name="noteDescription"
          label="Descripción"
          placeholder="Escribe la descripción de la nota"
          required
          minLength={10}
          maxLength={250}
          showCounter
          data-testid="note-description-input"
        />

        <BaseInput
          value={form.author}
          onChange={(value) => updateField("author", value)}
          name="noteAuthor"
          label="Autor"
          placeholder="Escribe el autor de la nota"
          required
          maxLength={20}
          minLength={3}
          showCounter
          data-testid="note-author-input"
        />
      </ModalBase>
    );
  }

  if (loadingNotes) return <p>Cargando notas...</p>;

  if (errorNotes) return <p>(errorNotes)</p>;

  if (!notes?.length) return (
    <>
      <div className='note-cards-states'>
        <EmptyState
          className='note-cards-states__state'
          title="No hay notas"
          message="Aún no has creado ninguna nota. ¡Empieza creando una!" 
          action={
            <Header onCreateNote={handleShowModal} />
          }
        />
      </div>
      {renderCreateNoteModal()}
    </>
  );

  function handleOpenNoteDetail(noteId: number) {
    console.log("Abrir detalle de nota:", noteId);
    // aquí luego puedes navegar:
    // navigate(`/notes/${noteId}`);
  }

  return (
    <>
      <section className="notes-page">
        <Header onCreateNote={handleShowModal} />

        <div className="notes-grid" data-testid="notes-grid">
          {notes.map((note) => (
            <article
              key={note.id}
              className="note-card"
              data-testid="note-card"
              onClick={() => handleOpenNoteDetail(note.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleOpenNoteDetail(note.id);
                }
              }}
            >
              <div className="note-card__content">
                <h2 className="note-card__title">{note.title}</h2>
                <p className="note-card__description">{note.description}</p>
              </div>

              <footer className="note-card__footer">
                <span>{note.author}</span>
                <span>{new Date(note.created_at).toLocaleDateString()}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>
      {renderCreateNoteModal()}
    </>
  );
}
