import React from 'react';

export default function Controls({ onUndo, onNewGame, canUndo }) {
  return (
    <div className="controls">
      <button onClick={onUndo} disabled={!canUndo} className="btn-undo">
        Deshacer
      </button>
      <button onClick={onNewGame} className="btn-new">
        Nuevo Juego
      </button>
    </div>
  );
}