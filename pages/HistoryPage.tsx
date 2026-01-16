
import React from 'react';
import { AppState } from '../types';

interface Props {
  state: AppState;
}

const HistoryPage: React.FC<Props> = ({ state }) => {
  const finishedBoards = state.boards.filter(b => b.concluidoEm);
  const totalMinis = state.rewards.filter(r => r.status !== 'bloqueado' && r.tipo === 'mini').length;
  const totalEntregues = state.rewards.filter(r => r.status === 'entregue').length;

  return (
    <div className="p-4 pb-24 space-y-6">
      <h1 className="text-2xl font-black text-purple-900">Histórico 📖</h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-purple-600 p-4 rounded-2xl text-white shadow-md">
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">Bingos Feitos</span>
          <p className="text-3xl font-black">{finishedBoards.length}</p>
        </div>
        <div className="bg-white border-2 border-purple-100 p-4 rounded-2xl text-purple-900 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">Minis Conquistados</span>
          <p className="text-3xl font-black">{totalMinis}</p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-bold text-purple-400">Jornada de Presentes</h2>
        <div className="bg-white rounded-2xl overflow-hidden border border-purple-100 divide-y divide-purple-50">
           <div className="p-4 flex justify-between items-center">
              <span className="text-sm text-purple-800 font-medium">Total de Entregas realizadas</span>
              <span className="font-bold text-purple-600">{totalEntregues}</span>
           </div>
           <div className="p-4 flex justify-between items-center">
              <span className="text-sm text-purple-800 font-medium">Marcas totais (Células)</span>
              <span className="font-bold text-purple-600">
                {state.boards.reduce((acc, b) => acc + b.celulas.filter(c => c.marcado).length, 0)}
              </span>
           </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-bold text-purple-400">Cartelas Concluídas</h2>
        {finishedBoards.length === 0 ? (
          <p className="text-xs text-purple-300 italic">Nenhuma cartela concluída ainda. Continue jogando!</p>
        ) : (
          <div className="grid gap-3">
            {finishedBoards.sort((a, b) => (b.concluidoEm || 0) - (a.concluidoEm || 0)).map(board => (
              <div key={board.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between border-l-4 border-l-green-400 border border-purple-50">
                 <div>
                   <h4 className="font-bold text-purple-900">{board.nome}</h4>
                   <p className="text-[10px] text-purple-400">Finalizada em {new Date(board.concluidoEm!).toLocaleDateString()}</p>
                 </div>
                 <div className="text-green-500 font-black">100%</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
