import React from 'react';
import Cell from './Cell';

export default function Board({ board, initialBoard, onCellChange }) {
  return (
    <div className="board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="row">
          {row.map((cellValue, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              row={rowIndex}
              col={colIndex}
              value={cellValue}
              isInitial={initialBoard[rowIndex][colIndex] !== 0}
              onChange={onCellChange}
            />
          ))}
        </div>
      ))}
    </div>
  );
}