import type { SentimentScore } from '../core/types';

const positive = ['happy', 'great', 'love', 'جميل', 'مبسوط', 'رائع'];
const negative = ['sad', 'angry', 'hate', 'زعلان', 'مخنوق', 'تعبان'];

export function analyzeSentiment(text: string): SentimentScore {
  const normalized = text.toLowerCase();
  const pos = positive.filter((w) => normalized.includes(w)).length;
  const neg = negative.filter((w) => normalized.includes(w)).length;

  if (pos > neg) return { label: 'positive', score: Math.min(1, 0.3 + pos * 0.2) };
  if (neg > pos) return { label: 'negative', score: Math.min(1, 0.3 + neg * 0.2) };
  return { label: 'neutral', score: 0.5 };
}
