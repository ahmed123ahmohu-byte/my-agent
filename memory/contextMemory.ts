import type { ChatMessage } from '../core/types';

export class ContextMemory {
  private maxMessages = 30;

  summarize(messages: ChatMessage[]): string {
    const recent = messages.slice(-this.maxMessages);
    const topics = new Set<string>();

    recent.forEach((m) => {
      const txt = m.content.toLowerCase();
      if (/python|javascript|typescript|rust|java|c\+\+/.test(txt)) topics.add('برمجة');
      if (/movie|series|فيلم|مسلسل/.test(txt)) topics.add('ترفيه');
      if (/policy|سياس|politic/.test(txt)) topics.add('سياسة');
      if (/relationship|حب|علاق/.test(txt)) topics.add('علاقات');
    });

    return topics.size ? `سياق الحوار الحالي: ${Array.from(topics).join('، ')}.` : 'سياق الحوار: دردشة عامة.';
  }

  retrieveRelevant(messages: ChatMessage[], input: string): ChatMessage[] {
    const keywords = input.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
    return messages
      .filter((m) => keywords.some((k) => m.content.toLowerCase().includes(k)))
      .slice(-4);
  }
}
