import { describe, expect, it } from 'vitest';
import { GoblinEngine } from '../ai_engine/engine';

describe('GoblinEngine', () => {
  it('generates code block when user asks for huge project', () => {
    const engine = new GoblinEngine();
    const response = engine.respond('اعمل مشروع كبير 2000 سطر typescript', 'expert', { username: 'u', preferredTone: 'friendly', xp: 0, level: 1 }, []);

    expect(response.codeBlock).toBeDefined();
    expect(response.codeBlock?.split('\n').length).toBeGreaterThan(2000);
  });
});
