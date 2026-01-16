
import React from 'react';

export const STORAGE_KEY = 'br_bingo_state_v1';

export const ROMANCE_TROPES = [
  "Inimigos para amantes", "Só tem uma cama", "Proximidade forçada",
  "Amor à primeira vista", "Triângulo amoroso", "Melhores amigos para amantes",
  "Grumpy x Sunshine", "Amor proibido", "Namoro falso", "Casamento de conveniência",
  "Segunda chance", "Identidade secreta", "Reencontro", "Redenção do vilão",
  "Diferença de idade", "Bilionário misterioso", "Slow burn", "Beijo na chuva",
  "Cuidado em ferimento", "Ciúmes saudável", "Viagem inesperada", "Bilhetes de amor",
  "Declaração pública", "O oposto se atrai", "Proteção mútua", "Passado sombrio",
  "Encontro às cegas", "Cartas trocadas", "Pai/Mãe solteiro", "Cidades pequenas",
  "Herdeiro(a) perdido(a)", "Competição feroz", "Almas gêmeas", "Rivalidade familiar",
  "Destino traçado", "Amor de infância", "Guardas e realeza", "Exílio",
  "Aposta de amor", "Pedido de desculpas épico", "Aventura na estrada",
  "Olhares intensos", "Toque acidental", "Piquenique romântico", "Dança lenta"
];

export const INITIAL_REWARDS: any[] = [
  { id: 'm1', titulo: "Hora da Leitura Sagrada (1h)", descricao: "1 hora sem interrupções pra você ler em paz. Eu cuido de tudo.", tipo: "mini", criterio: "linha", codigoCupom: "READ-NOW-2024", status: "bloqueado" },
  { id: 'm2', titulo: "Massagem de 15 minutos", descricao: "Vale massagem relaxante (pescoço/ombros) por 15 min.", tipo: "mini", criterio: "linha", codigoCupom: "RELAX-TIME", status: "bloqueado" },
  { id: 'm3', titulo: "Você escolhe o filme/série hoje", descricao: "Sem debate. Você manda e eu assisto feliz.", tipo: "mini", criterio: "linha", codigoCupom: "MOVIE-PICK", status: "bloqueado" },
  { id: 'm4', titulo: "Café na cama (fim de semana)", descricao: "Café na cama + carinho extra.", tipo: "mini", criterio: "linha", codigoCupom: "COFFEE-BED", status: "bloqueado" },
  { id: 'm5', titulo: "Noite Aconchego", descricao: "Chá + cobertor + luz baixa. Eu organizo o clima perfeito.", tipo: "mini", criterio: "linha", codigoCupom: "COZY-NIGHT", status: "bloqueado" },
  { id: 'm6', titulo: "Café + docinho (até R$25)", descricao: "Mimo gastronômico em sua cafeteria favorita.", tipo: "mini", criterio: "linha", valorLimite: 25, moeda: "BRL", codigoCupom: "SWEET-COFFEE", status: "bloqueado" },
  { id: 'm7', titulo: "Delivery surpresa (até R$40)", descricao: "Vou pedir algo delicioso para nós dois.", tipo: "mini", criterio: "linha", valorLimite: 40, moeda: "BRL", codigoCupom: "DELIVERY-FUN", status: "bloqueado" },
  { id: 'm8', titulo: "Passeio na livraria (até R$30)", descricao: "Mimo literário por minha conta.", tipo: "mini", criterio: "linha", valorLimite: 30, moeda: "BRL", codigoCupom: "BOOKSTORE-WALK", status: "bloqueado" },
  { id: 'm9', titulo: "Sobremesa especial (até R$30)", descricao: "Sua sobremesa favorita entregue ou feita por mim.", tipo: "mini", criterio: "linha", valorLimite: 30, moeda: "BRL", codigoCupom: "SPECIAL-DESSERT", status: "bloqueado" },
  { id: 'm10', titulo: "Drink/lanche romântico (até R$35)", descricao: "Um momento relaxante de happy hour.", tipo: "mini", criterio: "linha", valorLimite: 35, moeda: "BRL", codigoCupom: "ROMANTIC-SNACK", status: "bloqueado" },
  { id: 'main-v-l', titulo: "Vale-Livro 💜", descricao: "Um livro novo de sua escolha!", tipo: "principal", criterio: "bingo", valorLimite: 100, moeda: "BRL", codigoCupom: "BINGO-WINNER-LIVRO", status: "bloqueado" }
];

export const Icons = {
  Board: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></svg>,
  Bingo: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M9 12l2 2 4-4" /></svg>,
  Gift: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect width="18" height="14" x="3" y="8" rx="2" /><path d="M12 5a3 3 0 1 0-3 3M12 5a3 3 0 1 1 3 3M12 5v3" /><path d="M3 12h18" /></svg>,
  History: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 8v4l3 3m6-3a9 9 0 1 1-9-9 8.97 8.97 0 0 1 5.91 2.28L21 8" /><polyline points="16 3 21 3 21 8" /></svg>,
  Settings: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>,
  Plus: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>,
  Trash: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>,
  Check: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
};
