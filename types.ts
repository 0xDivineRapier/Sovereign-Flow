export interface ParsedPacs008 {
  msgId: string;
  creDtTm: string;
  nbOfTxs: string;
  sttlmAmt: {
    value: number;
    currency: string;
  };
  instgAgtBic: string;
  instdAgtBic: string;
  endToEndId: string;
  uetr: string;
  isValidUetr: boolean;
}

export enum AppTab {
  HOME = 'HOME',
  VISUALIZER = 'VISUALIZER',
  GENERATOR = 'GENERATOR',
  DOCS = 'DOCS',
  GUIDE = 'GUIDE',
}

export interface RustGenerationState {
  code: string;
  loading: boolean;
  error: string | null;
}