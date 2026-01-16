
import React, { useState, useEffect } from 'react';
import { AppState, Reward } from '../types';
import { checkWin } from '../utils/bingoRules';
import Modal from '../components/Modal';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const BingoPage: React.FC<Props> = ({ state, setState }) => {
  const activeBoard = state.boards.find(b => b.ativo);
  const [winModal, setWinModal] = useState<{ isOpen: boolean; title: string; desc: string }>({ 
    isOpen: false, title: '', desc: '' 
  });

  const toggleCell = (cellId: string) => {
    if (!activeBoard) return;

    const newBoards = state.boards.map(board => {
      if (board.id !== activeBoard.id) return board;
      
      const newCells = board.celulas.map(cell => {
        if (cell.id !== cellId) return cell;
        return { ...cell, marcado: !cell.marcado, marcadoEm: !cell.marcado ? Date.now() : undefined };
      });

      return { ...board, celulas: newCells };
    });

    const updatedActiveBoard = newBoards.find(b => b.id === activeBoard.id)!;
    const { hasBingo, lines, cols } = checkWin(updatedActiveBoard);
    
    // Logic to unlock rewards
    const totalLinesCols = lines.length + cols.length;
    let newRewards = [...state.rewards];
    let showModal = false;
    let modalTitle = '';
    let modalDesc = '';

    // If a line/col is completed for the first time, unlock a mini
    // In this MVP, we unlock based on count of completed lines/cols
    const unlockedMiniCount = state.rewards.filter(r => r.status !== 'bloqueado' && r.tipo === 'mini' && r.boardId === activeBoard.id).length;
    
    if (totalLinesCols > unlockedMiniCount) {
      // Find a blocked mini reward
      const availableMiniIndex = newRewards.findIndex(r => r.status === 'bloqueado' && r.tipo === 'mini');
      if (availableMiniIndex !== -1) {
        newRewards[availableMiniIndex] = {
          ...newRewards[availableMiniIndex],
          status: 'liberado',
          liberadoEm: Date.now(),
          boardId: activeBoard.id
        };
        showModal = true;
        modalTitle = 'Mini Presente Liberado! 🎁';
        modalDesc = `Você completou uma linha ou coluna! Ganhou: "${newRewards[availableMiniIndex].titulo}"`;
      }
    }

    // If full bingo
    const mainReward = newRewards.find(r => r.tipo === 'principal' && r.boardId === activeBoard.id);
    if (hasBingo && !mainReward) {
        const principalIndex = newRewards.findIndex(r => r.tipo === 'principal' && r.status === 'bloqueado');
        if (principalIndex !== -1) {
          newRewards[principalIndex] = {
            ...newRewards[principalIndex],
            status: 'liberado',
            liberadoEm: Date.now(),
            boardId: activeBoard.id
          };
          showModal = true;
          modalTitle = 'BINGO!!! 🎉💜';
          modalDesc = `PARABÉNS! Você completou toda a cartela! Ganhou o presente principal: "${newRewards[principalIndex].titulo}"`;
        }
        // Mark board as finished
        updatedActiveBoard.concluidoEm = Date.now();
    }

    setState(prev => ({
      ...prev,
      boards: newBoards,
      rewards: newRewards
    }));

    if (showModal) {
      setWinModal({ isOpen: true, title: modalTitle, desc: modalDesc });
    }
  };

  if (!activeBoard) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-[60vh] text-center opacity-70">
        <h2 className="text-xl font-bold text-purple-900 mb-2">Sem Cartela Ativa</h2>
        <p className="text-purple-700 text-sm">Vá para a aba "Cartelas" e crie ou ative uma para jogar!</p>
      </div>
    );
  }

  const markedCount = activeBoard.celulas.filter(c => c.marcado).length;

  return (
    <div className="p-4 pb-24 max-w-lg mx-auto space-y-4">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-xl font-black text-purple-900 leading-tight">{activeBoard.nome}</h1>
          <p className="text-xs text-purple-500">Toque para marcar seu progresso</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-black text-purple-600">{markedCount}</span>
          <span className="text-sm font-bold text-purple-300">/25</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1.5 aspect-square bg-purple-100 p-1.5 rounded-2xl shadow-inner border-2 border-purple-200">
        {activeBoard.celulas.map((cell) => (
          <button
            key={cell.id}
            onClick={() => toggleCell(cell.id)}
            className={`
              relative flex items-center justify-center p-1 text-[9px] leading-[1.1] font-bold rounded-lg transition-all
              ${cell.marcado 
                ? 'bg-purple-600 text-white shadow-md scale-95' 
                : 'bg-white text-purple-800 shadow-sm hover:bg-purple-50'}
            `}
          >
            <span className="z-10 text-center">{cell.texto}</span>
            {cell.marcado && (
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                 <svg className="w-full h-full p-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/></svg>
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
         <div className="bg-white p-3 rounded-xl shadow-sm border border-purple-100">
            <span className="block text-[10px] text-purple-400 font-bold uppercase">Mini Presentes</span>
            <span className="text-lg font-black text-purple-600">
              {state.rewards.filter(r => r.status !== 'bloqueado' && r.tipo === 'mini' && r.boardId === activeBoard.id).length}
            </span>
         </div>
         <div className="bg-white p-3 rounded-xl shadow-sm border border-purple-100">
            <span className="block text-[10px] text-purple-400 font-bold uppercase">Status</span>
            <span className={`text-sm font-black ${activeBoard.concluidoEm ? 'text-green-500' : 'text-purple-600'}`}>
               {activeBoard.concluidoEm ? 'Bingo!' : 'Em Progresso'}
            </span>
         </div>
      </div>

      <Modal 
        isOpen={winModal.isOpen} 
        onClose={() => setWinModal({ ...winModal, isOpen: false })} 
        title={winModal.title}
        footer={
          <button 
            onClick={() => setWinModal({ ...winModal, isOpen: false })}
            className="w-full py-3 bg-purple-600 text-white font-bold rounded-xl"
          >
            Oba! 💜
          </button>
        }
      >
        <div className="text-center py-4">
          <div className="text-5xl mb-4">✨</div>
          <p className="text-purple-900 font-medium">{winModal.desc}</p>
          <p className="mt-4 text-xs text-purple-400">Verifique a aba "Presentes" para resgatar!</p>
        </div>
      </Modal>
    </div>
  );
};

export default BingoPage;
