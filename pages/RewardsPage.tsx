
import React, { useState } from 'react';
import { AppState, Reward, RewardStatus } from '../types';
import Modal from '../components/Modal';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const RewardsPage: React.FC<Props> = ({ state, setState }) => {
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [isFelipeMode, setIsFelipeMode] = useState(false);

  const filterRewards = (status: RewardStatus) => {
    return state.rewards.filter(r => r.status === status);
  };

  const resgatar = (id: string) => {
    setState(prev => ({
      ...prev,
      rewards: prev.rewards.map(r => r.id === id ? { ...r, status: 'resgatado', resgatadoEm: Date.now() } : r)
    }));
    setSelectedReward(null);
  };

  const entregar = (id: string) => {
    if (state.settings.pin && pinInput !== state.settings.pin) {
      alert('PIN incorreto! Modo Felipe Protegido.');
      return;
    }
    setState(prev => ({
      ...prev,
      rewards: prev.rewards.map(r => r.id === id ? { ...r, status: 'entregue', entregueEm: Date.now() } : r)
    }));
    setPinInput('');
    setIsFelipeMode(false);
    setSelectedReward(null);
  };

  const Section = ({ title, status, emptyMsg }: { title: string, status: RewardStatus, emptyMsg: string }) => {
    const list = filterRewards(status);
    if (list.length === 0) return null;
    return (
      <div className="space-y-3">
        <h2 className="text-xs font-black text-purple-300 uppercase tracking-widest px-1">{title}</h2>
        <div className="grid gap-3">
          {list.map(reward => (
            <button 
              key={reward.id}
              onClick={() => setSelectedReward(reward)}
              className="bg-white p-4 rounded-2xl shadow-sm border border-purple-100 flex items-center text-left hover:border-purple-300 transition"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 text-2xl ${
                reward.tipo === 'principal' ? 'bg-amber-100' : 'bg-purple-100'
              }`}>
                {reward.tipo === 'principal' ? '👑' : '🎁'}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-purple-900 text-sm leading-tight">{reward.titulo}</h4>
                <p className="text-[10px] text-purple-400 mt-1 line-clamp-1">{reward.descricao}</p>
              </div>
              <div className="text-purple-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><polyline points="9 18 15 12 9 6" /></svg>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 pb-24 space-y-8">
      <div>
        <h1 className="text-2xl font-black text-purple-900">Presentes 🎁</h1>
        <p className="text-sm text-purple-500">Complete cartelas para liberar mimos.</p>
      </div>

      <Section title="Liberados" status="liberado" emptyMsg="Nenhum presente liberado ainda." />
      <Section title="Resgatados (Aguardando Entrega)" status="resgatado" emptyMsg="" />
      <Section title="Entregues" status="entregue" emptyMsg="" />

      {state.rewards.every(r => r.status === 'bloqueado') && (
        <div className="flex flex-col items-center justify-center py-20 opacity-50 text-center">
           <div className="text-5xl mb-4">🔒</div>
           <p className="text-purple-900 font-bold">Tudo bloqueado!</p>
           <p className="text-xs text-purple-500 mt-1">Complete linhas e cartelas no Bingo para ver o que tem aqui.</p>
        </div>
      )}

      <Modal 
        isOpen={!!selectedReward} 
        onClose={() => {
          setSelectedReward(null);
          setIsFelipeMode(false);
          setPinInput('');
        }}
        title={selectedReward?.titulo || ''}
      >
        {selectedReward && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
               <div className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center text-4xl mb-4 ${
                 selectedReward.tipo === 'principal' ? 'bg-amber-100' : 'bg-purple-100'
               }`}>
                  {selectedReward.tipo === 'principal' ? '👑' : '🎁'}
               </div>
               <p className="text-purple-800 font-medium">{selectedReward.descricao}</p>
               {selectedReward.valorLimite && (
                 <p className="text-xs font-bold text-purple-400 uppercase tracking-tighter">
                   Valor máximo: {selectedReward.moeda} {selectedReward.valorLimite},00
                 </p>
               )}
            </div>

            <div className="bg-purple-50 p-6 rounded-2xl text-center border-2 border-dashed border-purple-200">
               <span className="block text-[10px] font-black text-purple-300 uppercase mb-2">Código do Cupom</span>
               <span className="text-2xl font-black text-purple-600 tracking-widest font-mono">
                 {selectedReward.status === 'liberado' ? '••••••••' : selectedReward.codigoCupom}
               </span>
            </div>

            <div className="flex flex-col gap-2">
              {selectedReward.status === 'liberado' && (
                <button 
                  onClick={() => resgatar(selectedReward.id)}
                  className="w-full py-4 bg-purple-600 text-white font-black rounded-2xl shadow-lg hover:bg-purple-700 transition"
                >
                  Resgatar Presente 💜
                </button>
              )}

              {selectedReward.status === 'resgatado' && (
                <div className="space-y-4 pt-4 border-t border-purple-100">
                  {!isFelipeMode ? (
                    <button 
                      onClick={() => setIsFelipeMode(true)}
                      className="w-full py-3 bg-white text-purple-600 border-2 border-purple-600 font-bold rounded-2xl"
                    >
                      Marcar como Entregue (Modo Felipe)
                    </button>
                  ) : (
                    <div className="space-y-3 p-4 bg-purple-50 rounded-xl">
                      <p className="text-xs font-bold text-purple-900">Digite seu PIN para confirmar a entrega:</p>
                      <input 
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="PIN"
                        className="w-full p-3 border border-purple-200 rounded-lg text-center text-xl font-bold font-mono"
                        value={pinInput}
                        onChange={e => setPinInput(e.target.value)}
                        autoFocus
                      />
                      <button 
                         onClick={() => entregar(selectedReward.id)}
                         className="w-full py-3 bg-purple-600 text-white font-bold rounded-xl"
                      >
                         Confirmar Entrega
                      </button>
                    </div>
                  )}
                </div>
              )}

              {selectedReward.status === 'entregue' && (
                <div className="py-3 text-center text-green-600 font-bold flex items-center justify-center gap-2">
                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                   Entregue em {new Date(selectedReward.entregueEm!).toLocaleDateString()}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default RewardsPage;
