
import React, { useState } from 'react';
import { AppState } from '../types';
import { resetState } from '../utils/storage';
import Modal from '../components/Modal';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const SettingsPage: React.FC<Props> = ({ state, setState }) => {
  const [clickCount, setClickCount] = useState(0);
  const [isEasterEggOpen, setIsEasterEggOpen] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [newPin, setNewPin] = useState('');

  const handleVersionClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount === 7) {
      setIsEasterEggOpen(true);
      setClickCount(0);
    }
  };

  const savePin = () => {
    if (newPin.length !== 4) {
      alert('O PIN deve ter 4 dígitos.');
      return;
    }
    setState(prev => ({
      ...prev,
      settings: { ...prev.settings, pin: newPin }
    }));
    setIsPinModalOpen(false);
    setNewPin('');
    alert('PIN definido com sucesso!');
  };

  return (
    <div className="p-4 pb-24 space-y-8">
      <div>
        <h1 className="text-2xl font-black text-purple-900">Ajustes ⚙️</h1>
        <p className="text-sm text-purple-500">Configure sua experiência.</p>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-2xl shadow-sm border border-purple-50 overflow-hidden divide-y divide-purple-50">
          <div className="p-4 flex items-center justify-between">
            <div className="flex-1">
              <span className="block font-bold text-purple-900 text-sm">PIN de Segurança</span>
              <span className="block text-[10px] text-purple-400 leading-tight">PIN de 4 dígitos para o Modo Felipe (Confirmar Entregas).</span>
            </div>
            <button 
              onClick={() => setIsPinModalOpen(true)}
              className="px-4 py-2 bg-purple-50 text-purple-600 font-bold rounded-lg text-xs"
            >
              {state.settings.pin ? 'Alterar' : 'Definir'}
            </button>
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex-1">
              <span className="block font-bold text-purple-900 text-sm">Evitar repetir Mini</span>
              <span className="block text-[10px] text-purple-400">Garante variedade nos presentes liberados.</span>
            </div>
            <button 
              onClick={() => setState(prev => ({ 
                ...prev, 
                settings: { ...prev.settings, evitarRepetirMini: !prev.settings.evitarRepetirMini } 
              }))}
              className={`w-12 h-6 rounded-full transition-colors relative ${state.settings.evitarRepetirMini ? 'bg-purple-600' : 'bg-purple-200'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${state.settings.evitarRepetirMini ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-purple-50 overflow-hidden divide-y divide-purple-50">
           <button 
             onClick={() => {
                if(confirm('Isso apagará todas as suas cartelas e progresso de presentes. Deseja continuar?')) {
                  resetState();
                }
             }}
             className="w-full p-4 text-left flex items-center justify-between text-red-500 font-bold"
           >
             <span className="text-sm">Limpar todos os dados</span>
             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
           </button>
        </div>
      </div>

      <div className="text-center pt-10">
        <button 
          onClick={handleVersionClick}
          className="text-[10px] text-purple-300 font-mono tracking-widest uppercase hover:text-purple-400 transition"
        >
          Bingo Romance v1.0.4 - Built for Love
        </button>
      </div>

      <Modal
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
        title="Definir PIN"
        footer={
          <>
            <button onClick={() => setIsPinModalOpen(false)} className="px-4 py-2 text-purple-600 font-bold">Cancelar</button>
            <button onClick={savePin} className="px-6 py-2 bg-purple-600 text-white font-bold rounded-xl shadow-md">Salvar</button>
          </>
        }
      >
        <div className="space-y-4">
           <p className="text-xs text-purple-500">O PIN protege o resgate dos presentes, garantindo que o "Felipe" (ou quem estiver presenteando) seja quem confirme a entrega física.</p>
           <input 
             type="password"
             inputMode="numeric"
             maxLength={4}
             placeholder="Digite 4 números"
             className="w-full p-4 bg-purple-50 border border-purple-100 rounded-xl text-center text-2xl font-black font-mono tracking-[1em]"
             value={newPin}
             onChange={e => setNewPin(e.target.value.replace(/\D/g, ''))}
             autoFocus
           />
        </div>
      </Modal>

      <Modal isOpen={isEasterEggOpen} onClose={() => setIsEasterEggOpen(false)} title="❤️">
        <div className="text-center space-y-4 py-6">
           <div className="text-6xl">❤️</div>
           <p className="text-purple-900 font-black text-xl italic leading-tight">
             "De Felipe ❤️ Obrigado por compartilhar seus mundos comigo."
           </p>
           <p className="text-sm text-purple-500">Feito com carinho para o amor da minha vida.</p>
        </div>
      </Modal>
    </div>
  );
};

export default SettingsPage;
