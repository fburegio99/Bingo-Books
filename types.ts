
export type RewardStatus = "bloqueado" | "liberado" | "resgatado" | "entregue";
export type RewardType = "mini" | "principal";
export type RewardCriterion = "linha" | "coluna" | "bingo";

export interface BingoCell {
  id: string;
  texto: string;
  marcado: boolean;
  marcadoEm?: number;
}

export interface BingoBoard {
  id: string;
  nome: string;
  tamanho: number;
  celulas: BingoCell[];
  ativo: boolean;
  criadoEm: number;
  concluidoEm?: number;
}

export interface Reward {
  id: string;
  titulo: string;
  descricao: string;
  tipo: RewardType;
  criterio: RewardCriterion;
  valorLimite?: number;
  moeda?: string;
  codigoCupom: string;
  status: RewardStatus;
  boardId?: string;
  liberadoEm?: number;
  resgatadoEm?: number;
  entregueEm?: number;
}

export interface Settings {
  pin: string | null;
  evitarRepetirMini: boolean;
}

export interface AppState {
  version: number;
  boards: BingoBoard[];
  rewards: Reward[];
  settings: Settings;
}

export enum Page {
  Boards = 'boards',
  Bingo = 'bingo',
  Rewards = 'rewards',
  History = 'history',
  Settings = 'settings'
}
