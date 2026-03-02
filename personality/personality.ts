import type { GoblinMode, Mood, UserProfile } from '../core/types';

const modeVoices: Record<GoblinMode, string> = {
  default: 'صديقك جوبلن هنا 😎',
  expert: 'وضع الخبير مفعل. هنفكر كمهندس معماري.',
  political: 'خلّينا نحلل بموضوعية وهدوء سياسي.',
  best_friend: 'تعالى فضفض، أنا معاك للنهاية ❤️'
};

export function chooseMood(input: string): Mood {
  if (/debug|error|bug|performance|architecture/i.test(input)) return 'focused';
  if (/movie|song|game|series|فيلم|اغنية|لعبة/i.test(input)) return 'playful';
  if (/why|كيف|ليه|explain|philosophy|policy/i.test(input)) return 'curious';
  return 'energized';
}

export function voiceLine(mode: GoblinMode, user: UserProfile): string {
  const tone = user.preferredTone === 'humorous' ? 'وبمزاج هزار خفيف.' : user.preferredTone === 'formal' ? 'وبأسلوب واضح ومنظم.' : 'وبروح ودودة.';
  return `${modeVoices[mode]} ${tone}`;
}
