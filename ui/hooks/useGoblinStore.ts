import { create } from 'zustand';
import type { ChatMessage, GoblinMode, UserProfile } from '../../core/types';
import { storage } from '../../utils/storage';
import { GoblinEngine } from '../../ai_engine/engine';

interface GoblinState {
  user: UserProfile | null;
  messages: ChatMessage[];
  mode: GoblinMode;
  loading: boolean;
  darkMode: boolean;
  login: (username: string) => void;
  sendMessage: (input: string) => Promise<void>;
  setMode: (mode: GoblinMode) => void;
  toggleDark: () => void;
}

const engine = new GoblinEngine();

export const useGoblinStore = create<GoblinState>((set, get) => ({
  user: storage.get<UserProfile | null>('goblin_user', null),
  messages: storage.get<ChatMessage[]>('goblin_messages', []),
  mode: 'default',
  loading: false,
  darkMode: storage.get('goblin_dark', true),
  login: (username) => {
    const user: UserProfile = { username, preferredTone: 'friendly', xp: 0, level: 1 };
    storage.set('goblin_user', user);
    set({ user });
  },
  sendMessage: async (input) => {
    const { user, mode, messages } = get();
    if (!user) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    const updated = [...messages, userMsg];
    set({ messages: updated, loading: true });

    await new Promise((r) => setTimeout(r, 900));
    const reply = engine.respond(input, mode, user, updated);
    const newUser = { ...user, xp: user.xp + 15, level: Math.floor((user.xp + 15) / 100) + 1 };
    const finalMessages = [...updated, reply];

    storage.set('goblin_messages', finalMessages);
    storage.set('goblin_user', newUser);

    set({ messages: finalMessages, user: newUser, loading: false });
  },
  setMode: (mode) => set({ mode }),
  toggleDark: () => {
    const next = !get().darkMode;
    storage.set('goblin_dark', next);
    set({ darkMode: next });
  }
}));
