import { clinicFaqs } from '@/mocks/seeds/clinic-faqs';

/**
 * Match user message against clinic FAQ or escalate to human
 * Returns { matched: true, answer } or { matched: false, escalate: true }
 */
export function matchClinicFaqOrEscalate(
  clinicId: string,
  userMessage: string
): { matched: boolean; answer: string; escalate: boolean } {
  const faqs = clinicFaqs.filter((f) => f.clinicId === clinicId);

  // Check escalation keywords first
  for (const faq of faqs) {
    for (const keyword of faq.escalationKeywords) {
      if (userMessage.includes(keyword)) {
        return {
          matched: false,
          answer: '您好，由於您的問題需要專人評估，已為您轉接諮詢師，請稍候回覆。',
          escalate: true,
        };
      }
    }
  }

  // Try to match FAQ by keyword similarity (simple substring match for prototype)
  for (const faq of faqs) {
    const questionKeywords = faq.question.replace(/[？?！!，。、]/g, '').split('');
    const matchScore = questionKeywords.filter((char) =>
      userMessage.includes(char)
    ).length;

    if (matchScore > faq.question.length * 0.3) {
      return { matched: true, answer: faq.answer, escalate: false };
    }
  }

  // No match — escalate
  return {
    matched: false,
    answer: '您好，您的問題超出自動回覆範圍，已為您轉接專人服務，諮詢師會盡快回覆。',
    escalate: true,
  };
}

// Escalation keywords that always trigger human handoff
export const clinicEscalationKeywords = [
  '投訴', '客訴', '退費', '糾紛', '法律',
  '手術風險', '副作用', '過敏反應',
  '懷孕', '蟹足腫', '糖尿病', '心臟病',
  '議價', '打折', '優惠',
];
