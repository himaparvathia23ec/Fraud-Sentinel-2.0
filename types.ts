export enum DecisionStatus {
  FRAUD = "FRAUD",
  SUSPICIOUS = "SUSPICIOUS",
  SAFE = "SAFE",
}

export interface Transaction {
  id: string;
  amount: number;
  time: string;
  accountId: string;
  status: DecisionStatus;
}

export interface PredictionResponse {
  decision: DecisionStatus;
  confidence: number;
}
