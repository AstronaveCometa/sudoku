export function generateSudoku() {
  const board = Array.from({ length: 9 }, () => Array(9).fill(0));

  const isValid = (board, row, col, num) => {
    for (let i = 0; i < 9; i++) {
      if (board[row][i] === num || board[i][col] === num) return false;
      // Verificar cuadrícula de 3x3
      const boxRow = 3 * Math.floor(row / 3) + Math.floor(i / 3);
      const boxCol = 3 * Math.floor(col / 3) + (i % 3);
      if (board[boxRow][boxCol] === num) return false;
    }
    return true;
  };

  const solve = (board) => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0) {
          // Mezclar números del 1 al 9 para garantizar aleatoriedad
          const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
          for (let num of nums) {
            if (isValid(board, r, c, num)) {
              board[r][c] = num;
              if (solve(board)) return true;
              board[r][c] = 0; // Retroceder si no es válido
            }
          }
          return false;
        }
      }
    }
    return true;
  };

  solve(board);

  // Ocultar celdas para crear el rompecabezas (ej. 45 celdas vacías)
  let attempts = 45;
  while (attempts > 0) {
    let r = Math.floor(Math.random() * 9);
    let c = Math.floor(Math.random() * 9);
    if (board[r][c] !== 0) {
      board[r][c] = 0;
      attempts--;
    }
  }

  return board;
}

export function checkWinCondition(board) {
  // Verifica si el tablero está completo y es válido
  for (let i = 0; i < 9; i++) {
    let row = new Set(), col = new Set(), box = new Set();
    for (let j = 0; j < 9; j++) {
      let rVal = board[i][j];
      let cVal = board[j][i];
      let boxVal = board[3 * Math.floor(i / 3) + Math.floor(j / 3)][3 * (i % 3) + (j % 3)];

      if (rVal === 0 || row.has(rVal)) return false;
      row.add(rVal);

      if (cVal === 0 || col.has(cVal)) return false;
      col.add(cVal);

      if (boxVal === 0 || box.has(boxVal)) return false;
      box.add(boxVal);
    }
  }
  return true;
}