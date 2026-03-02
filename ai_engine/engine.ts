import type { ChatMessage, GoblinMode, UserProfile } from '../core/types';
import { analyzeSentiment } from './sentiment';
import { ContextMemory } from '../memory/contextMemory';
import { chooseMood, voiceLine } from '../personality/personality';
import { generateLargeProjectSnippet } from './codeForge';

const ideaBank = [
  'منصة تعليم تكيفية بالذكاء الاصطناعي مع تتبع تقدم الطالب.',
  'لعبة تعاونية تحكي قصة تفاعلية بناءً على قرارات اللاعبين.',
  'تطبيق إدارة عادة يومية مع نظام مكافآت XP وجماعات تحدي.'
];

function modeHint(mode: GoblinMode): string {
  if (mode === 'expert') return 'هقدم تحليل هندسي + تقسيم طبقات + خطة تنفيذ.';
  if (mode === 'political') return 'هقدم تحليل محايد: سياق، مصالح، سيناريوهات.';
  if (mode === 'best_friend') return 'هسمعك وأرد باحتواء ودعم.';
  return 'جاهز لأي موضوع من أفلام لبرمجة لسياسة.';
}

export class GoblinEngine {
  private memory = new ContextMemory();

  respond(input: string, mode: GoblinMode, profile: UserProfile, history: ChatMessage[]): ChatMessage {
    const mood = chooseMood(input);
    const sentiment = analyzeSentiment(input);
    const context = this.memory.summarize(history);
    const relevant = this.memory.retrieveRelevant(history, input).map((m) => `- ${m.content}`).join('\n');

    let content = `${voiceLine(mode, profile)}\n${modeHint(mode)}\n${context}`;

    if (sentiment.label === 'negative') {
      content += '\nحاسس إن يومك تقيل شوية، خليني أخففها خطوة خطوة 💚';
    }

    if (/project ideas|فكرة مشروع|startup/i.test(input)) {
      content += `\nأفكار سريعة:\n- ${ideaBank.join('\n- ')}`;
    } else if (/song|اغنية|lyrics/i.test(input)) {
      content += '\n🎵 كوبليه جوبلن: "نمشي بخطوة، والحلم فوق، حتى لو الليل طويل.. هنقوم."';
    } else if (/scenario|سيناريو|movie|فيلم/i.test(input)) {
      content += '\nمشهد افتتاحي: مدينة مطرية، بطلنا يسمع رسالة غامضة تغيّر مصيره.';
    } else if (/code|build|مشروع|python|javascript|typescript|rust|java|c\+\+/i.test(input)) {
      content += '\nخطة التنفيذ: تحليل المتطلبات -> تصميم معماري -> تنفيذ -> اختبارات -> تحسين أداء.';
    }

    if (relevant) {
      content += `\n\nذكريات مرتبطة:\n${relevant}`;
    }

    const codeBlock = /2000|كبير|mega|huge/i.test(input) ? generateLargeProjectSnippet('TypeScript') : undefined;

    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      content,
      timestamp: Date.now(),
      mood,
      codeBlock
    };
  }
}
