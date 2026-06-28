import './styles.css';

type HeaderProps = {
  onCreateNote?: () => void;
}

export function Header({ onCreateNote }: HeaderProps) {
  function handleNewNote() {
    if (onCreateNote) {
      onCreateNote();
    }
  }

  return (
    <div className="notes-page__header">
      {/*
      <div className="notes-page__heading">
        <h1 
          className="notes-page__title"
          data-testid="notes-page-title"
        >
          Notas
        </h1>
        <p className="notes-page__description">
          Consulta tus notas registradas.
        </p>
      </div>
      */}

      <button 
        className="notes-page__create-button" 
        type="button" 
        onClick={handleNewNote}
        data-testid="create-note-button"
      >
        Crear una nota
      </button>
    </div>
  );
}
