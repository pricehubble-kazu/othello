'use client';

import { useState, useCallback } from 'react';

type Cell = 0 | 1 | 2; // 0: empty, 1: black, 2: white
type Board = Cell[][];

export default function Othello() {
  const initBoard = (): Board => {
    const board: Board = Array(8).fill(null).map(() => Array(8).fill(0));
    board[3][3] = 2; board[3][4] = 1;
    board[4][3] = 1; board[4][4] = 2;
    return board;
  };

  const [board, setBoard] = useState<Board>(initBoard);
  const [currentPlayer, setCurrentPlayer] = useState<1 | 2>(1);
  const [gameOver, setGameOver] = useState(false);

  const directions = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];

  const isValidMove = useCallback((row: number, col: number, player: 1 | 2, testBoard: Board): number[][] => {
    if (testBoard[row][col] !== 0) return [];

    const opponent = player === 1 ? 2 : 1;
    const flippedCells: number[][] = [];

    for (const [dr, dc] of directions) {
      const temp: number[][] = [];
      let r = row + dr, c = col + dc;

      while (r >= 0 && r < 8 && c >= 0 && c < 8 && testBoard[r][c] === opponent) {
        temp.push([r, c]);
        r += dr; c += dc;
      }

      if (temp.length > 0 && r >= 0 && r < 8 && c >= 0 && c < 8 && testBoard[r][c] === player) {
        flippedCells.push(...temp);
      }
    }

    return flippedCells;
  }, [directions]);

  const hasValidMoves = useCallback((player: 1 | 2, testBoard: Board): boolean => {
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        if (isValidMove(i, j, player, testBoard).length > 0) return true;
      }
    }
    return false;
  }, [isValidMove]);

  const handleCellClick = useCallback((row: number, col: number) => {
    if (gameOver) return;

    const flippedCells = isValidMove(row, col, currentPlayer, board);
    if (flippedCells.length === 0) return;

    const newBoard = board.map(row => [...row]);
    newBoard[row][col] = currentPlayer;

    for (const [r, c] of flippedCells) {
      newBoard[r][c] = currentPlayer;
    }

    setBoard(newBoard);

    const opponent = currentPlayer === 1 ? 2 : 1;
    if (hasValidMoves(opponent, newBoard)) {
      setCurrentPlayer(opponent);
    } else if (hasValidMoves(currentPlayer, newBoard)) {
      // Opponent has no moves, current player continues
    } else {
      setGameOver(true);
    }
  }, [board, currentPlayer, gameOver, isValidMove, hasValidMoves]);

  const resetGame = () => {
    setBoard(initBoard());
    setCurrentPlayer(1);
    setGameOver(false);
  };

  const countPieces = () => {
    let black = 0, white = 0;
    for (const row of board) {
      for (const cell of row) {
        if (cell === 1) black++;
        if (cell === 2) white++;
      }
    }
    return { black, white };
  };

  const { black, white } = countPieces();
  const validMoveExists = (row: number, col: number) => isValidMove(row, col, currentPlayer, board).length > 0;

  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <h1 className="text-3xl font-bold">オセロゲーム２</h1>

      <div className="flex gap-8 items-center">
        <div className={`text-lg ${currentPlayer === 1 ? 'font-bold' : ''}`}>
          ⚫ 黒: {black}
        </div>
        <div className="text-lg">
          {gameOver ? (
            black > white ? '黒の勝ち!' : white > black ? '白の勝ち!' : '引き分け!'
          ) : (
            `現在: ${currentPlayer === 1 ? '⚫ 黒' : '⚪ 白'}の番`
          )}
        </div>
        <div className={`text-lg ${currentPlayer === 2 ? 'font-bold' : ''}`}>
          ⚪ 白: {white}
        </div>
      </div>

      <div className="grid grid-cols-8 gap-0 border-2 border-gray-800 bg-green-700">
        {board.map((row, i) =>
          row.map((cell, j) => (
            <button
              key={`${i}-${j}`}
              onClick={() => handleCellClick(i, j)}
              className={`w-12 h-12 border border-gray-800 flex items-center justify-center transition-colors
                ${!gameOver && board[i][j] === 0 && validMoveExists(i, j) ? 'hover:bg-green-600 cursor-pointer' : ''}
                ${!gameOver && board[i][j] === 0 && validMoveExists(i, j) ? 'bg-green-700' : 'bg-green-700'}`}
              disabled={gameOver || board[i][j] !== 0}
            >
              {cell === 1 && <div className="w-10 h-10 bg-black rounded-full" />}
              {cell === 2 && <div className="w-10 h-10 bg-white rounded-full border border-gray-300" />}
              {!gameOver && cell === 0 && validMoveExists(i, j) && (
                <div className="w-3 h-3 bg-yellow-400 rounded-full opacity-50" />
              )}
            </button>
          ))
        )}
      </div>

      <button
        onClick={resetGame}
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
      >
        新しいゲーム
      </button>
    </div>
  );
}