export interface Customer {
  id: number;
  recency: number;
  frequency: number;
  monetary: number;
}

export interface CustomerWithScores extends Customer {
  frequency_score: number;
  monetary_score: number;
}

export interface FilterState {
  recency: { min: number; max: number };
  frequency: { min: number; max: number };
  monetary: { min: number; max: number };
}
