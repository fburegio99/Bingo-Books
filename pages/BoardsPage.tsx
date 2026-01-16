
import React, { useState } from 'react';
import { AppState, BingoBoard, BingoCell } from '../types';
import { Icons, ROMANCE_TROPES } from '../constants';
import { generateId } from '../utils/id';
import Modal from '../components/Modal';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const BoardsPage: React.FC<Props> = ({ state, setState }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBoardName, setNewBoardName] = useState('');

  const createBoard = () => {
    if (!newBoardName.trim()) return;

    // Shuffle and pick 25 tropes
    const shuffled = [...ROMANCE_TROPES].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 25);

    const newCells: BingoCell[] = selected.map((text) => ({
      id: generateId(),
      texto: text,
      marcado: false
    }));

    const newBoard: BingoBoard = {
      id: generateId(),
      nome: newBoardName,
      tamanho: 5,
      celulas: newCells,
      ativo: state.boards.length === 0, // Auto-activate if it's the first
      criadoEm: Date.now()
    };

    setState(prev => ({
      ...prev,
      boards: [...prev.boards, newBoard]
    }));

    setNewBoardName('');
    setIsModalOpen(false);
  };

  const deleteBoard = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta cartela? Todo o progresso nela será perdido.')) {
      setState(prev => ({
        ...prev,
        boards: prev.boards.filter(b => b.id !== id)
      }));
    }
  };

  const activateBoard = (id: string) => {
    setState(prev => ({
      ...prev,
      boards: prev.boards.map(b => ({ ...b, ativo: b.id === id }))
    }));
  };

  return (
    <div className="p-4 pb-20 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-black text-purple-900">Suas Cartelas 💜</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-purple-600 text-white p-2 rounded-full shadow-lg hover:bg-purple-700 transition"
        >
          <Icons.Plus />
        </button>
      </div>

      {state.boards.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
          <div className="bg-purple-100 p-6 rounded-full mb-4">
            <Icons.Board />
          </div>
          <p className="text-purple-900 font-medium">Crie sua primeira cartela 💜</p>
          <p className="text-sm text-purple-700 mt-2 max-w-[200px]">Preencha seu bingo com os melhores clichês românticos.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {state.boards.map(board => (
            <div 
              key={board.id} 
              className={`bg-white p-5 rounded-2xl border-2 transition-all ${
                board.ativo ? 'border-purple-600 shadow-md' : 'border-purple-100 opacity-80'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg text-purple-900">{board.nome}</h3>
                  <p className="text-xs text-purple-500">
                    Criada em {new Date(board.criadoEm).toLocaleDateString()}
                  </p>
                </div>
                {board.ativo ? (
                  <span className="bg-purple-100 text-purple-600 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                    Ativa
                  </span>
                ) : (
                  <button 
                    onClick={() => activateBoard(board.id)}
                    className="text-purple-600 text-sm font-bold hover:underline"
                  >
                    Ativar
                  </button>
                )}
              </div>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-1">
                   <div className="w-24 h-2 bg-purple-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-purple-600 transition-all" 
                        style={{ width: `${(board.celulas.filter(c => c.marcado).length / 25) * 100}%` }}
                      ></div>
                   </div>
                   <span className="text-[10px] text-purple-500 font-bold ml-1">
                      {board.celulas.filter(c => c.marcado).length}/25
                   </span>
                </div>
                <button 
                  onClick={() => deleteBoard(board.id)}
                  className="text-red-400 p-1 hover:text-red-600 transition"
                >
                  <Icons.Trash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Nova Cartela"
        footer={
          <>
            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-purple-600 font-bold">Cancelar</button>
            <button onClick={createBoard} className="px-6 py-2 bg-purple-600 text-white font-bold rounded-xl shadow-md">Criar</button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-purple-900 mb-1">Nome da Cartela</label>
            <input 
              type="text" 
              placeholder="Ex: Minha Leitura de Verão" 
              className="w-full p-4 bg-purple-50 border border-purple-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={newBoardName}
              onChange={e => setNewBoardName(e.target.value)}
              autoFocus
            />
          </div>
          <p className="text-xs text-purple-500 italic">
            * A cartela será preenchida automaticamente com 25 tropes românticos aleatórios.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default BoardsPage;
