export type GoblinMode = 'default' | 'expert' | 'political' | 'best_friend';

export type Mood = 'energized' | 'curious' | 'focused' | 'playful';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  mood?: Mood;
  codeBlock?: string;
}

export interface UserProfile {
  username: string;
  preferredTone: 'friendly' | 'formal' | 'humorous';
  xp: number;
  level: number;
}

export interface SentimentScore {
  label: 'positive' | 'neutral' | 'negative';
  score: number;
}
