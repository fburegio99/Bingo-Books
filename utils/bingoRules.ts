
import { BingoBoard, BingoCell } from '../types';

export const checkWin = (board: BingoBoard): { 
  hasBingo: boolean; 
  lines: number[]; 
  cols: number[]; 
} => {
  const size = board.tamanho;
  const grid = board.celulas;
  
  const completedLines: number[] = [];
  const completedCols: number[] = [];

  // Check lines
  for (let i = 0; i < size; i++) {
    let allMarked = true;
    for (let j = 0; j < size; j++) {
      if (!grid[i * size + j].marcado) {
        allMarked = false;
        break;
      }
    }
    if (allMarked) completedLines.push(i);
  }

  // Check columns
  for (let j = 0; j < size; j++) {
    let allMarked = true;
    for (let i = 0; i < size; i++) {
      if (!grid[i * size + j].marcado) {
        allMarked = false;
        break;
      }
    }
    if (allMarked) completedCols.push(j);
  }

  const hasBingo = grid.every(cell => cell.marcado);

  return { hasBingo, lines: completedLines, cols: completedCols };
};
