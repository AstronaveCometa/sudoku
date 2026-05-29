import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import Board from './components/Board';
import Controls from './components/Controls';
import { generateSudoku, checkWinCondition } from './utils/sudokuLogic';
import './App.css';

export default function App() {
  const [board, setBoard] = useState([]);
  const [initialBoard, setInitialBoard] = useState([]);
  const [history, setHistory] = useState([]);

  const startNewGame = () => {
    const newPuzzle = generateSudoku();
    // Acá estoy guardando una copia profunda del nuevo tablero para evitar referencias compartidas
    setBoard(JSON.parse(JSON.stringify(newPuzzle)));
    setInitialBoard(JSON.parse(JSON.stringify(newPuzzle)));
    setHistory([]);
  };

  useEffect(() => {
    startNewGame();
  }, []);

  const handleCellChange = (row, col, value) => {
    // Guardo el estado actual en el historial antes de cambiarlo
    setHistory([...history, JSON.parse(JSON.stringify(board))]);

    // Actualizar el tablero
    const newBoard = JSON.parse(JSON.stringify(board));
    newBoard[row][col] = value;
    setBoard(newBoard);

    // Comprobar victoria
    if (checkWinCondition(newBoard)) {
      Swal.fire({
        title: '¡Felicitaciones!',
        text: 'Has resuelto el Sudoku correctamente.',
        icon: 'success',
        confirmButtonText: 'Jugar de nuevo',
        confirmButtonColor: '#4CAF50'
      }).then((result) => {
        if (result.isConfirmed) {
          startNewGame();
        }
      });
    }
  };

  const handleUndo = () => {
    if (history.length > 0) {
      const previousBoard = history[history.length - 1];
      setBoard(previousBoard);
      setHistory(history.slice(0, -1));
    }
  };

  if (board.length === 0) return <div>Cargando...</div>;

  return (
    <div className="app-container">
      <h1>Sudoku</h1>
      <Controls 
        onUndo={handleUndo} 
        onNewGame={startNewGame} 
        canUndo={history.length > 0} 
      />
      <Board 
        board={board} 
        initialBoard={initialBoard} 
        onCellChange={handleCellChange} 
      />
    </div>
  );
}