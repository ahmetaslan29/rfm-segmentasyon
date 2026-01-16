import { Customer, CustomerWithScores } from "./types";

const calculateScore = (sortedValues: number[], value: number, reverse: boolean = false): number => {
  const quintileSize = Math.ceil(sortedValues.length / 5);

  let score = 1;
  for (let i = 0; i < 5; i++) {
    const threshold = sortedValues[Math.min((i + 1) * quintileSize - 1, sortedValues.length - 1)];
    if (value <= threshold) {
      score = i + 1;
      break;
    }
  }

  return reverse ? 6 - score : score;
};

// Yüzdelik dilimlerine göre RFM skorlarını hesaplar (1-5)
export function calculateRFMScores(customers: Customer[]): CustomerWithScores[] {
  const frequencyValues = customers.map((c) => c.frequency);
  const monetaryValues = customers.map((c) => c.monetary);

  const sortedFrequency = [...frequencyValues].sort((a, b) => a - b);
  const sortedMonetary = [...monetaryValues].sort((a, b) => a - b);

  return customers.map((customer) => ({
    ...customer,
    frequency_score: calculateScore(sortedFrequency, customer.frequency),
    monetary_score: calculateScore(sortedMonetary, customer.monetary)
  }));
}
