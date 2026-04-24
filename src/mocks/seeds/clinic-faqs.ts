import type { ClinicFaq } from '@/types';

// 8 FAQs per clinic × 6 clinics = 48 FAQs
// Sample set covering common patterns
const commonFaqs = (clinicId: string, clinicName: string): ClinicFaq[] => [
  { id: `faq-${clinicId}-01`, clinicId, question: `${clinicName}在哪裡？怎麼去？`, answer: `您可以在診所詳情頁查看我們的地址與交通資訊。歡迎搭乘大眾運輸前來。`, escalationKeywords: [], requiredPrecheckFields: [] },
  { id: `faq-${clinicId}-02`, clinicId, question: '營業時間是什麼時候？', answer: '請參考診所詳情頁的營業時間資訊，建議預約後再前來以免久候。', escalationKeywords: [], requiredPrecheckFields: [] },
  { id: `faq-${clinicId}-03`, clinicId, question: '第一次去需要帶什麼？', answer: '請攜帶身分證件，如有過敏史或用藥紀錄建議一併帶來。首次諮詢通常需30-60分鐘。', escalationKeywords: [], requiredPrecheckFields: [] },
  { id: `faq-${clinicId}-04`, clinicId, question: '療程價格大概多少？', answer: '各療程價格區間請參考診所頁面的療程列表，實際費用依醫師評估與個人狀況而定。', escalationKeywords: ['議價', '打折', '優惠', '折扣'], requiredPrecheckFields: [] },
  { id: `faq-${clinicId}-05`, clinicId, question: '做完療程後需要注意什麼？', answer: '術後注意事項會依療程不同而異，您的主治醫師與諮詢師會在術前詳細說明。一般建議加強防曬保濕、避免刺激性保養品。', escalationKeywords: ['過敏', '副作用', '紅腫不退', '異常'], requiredPrecheckFields: [] },
  { id: `faq-${clinicId}-06`, clinicId, question: '可以分期付款嗎？', answer: '部分療程提供分期付款方案，詳細方案請於現場諮詢或透過聊聊詢問。', escalationKeywords: ['分期', '信用卡', '付款方式'], requiredPrecheckFields: [] },
  { id: `faq-${clinicId}-07`, clinicId, question: '我有特殊病史，可以做療程嗎？', answer: '如有特殊病史（如蟹足腫體質、懷孕、慢性疾病等），建議先透過聊聊告知，我們會安排醫師進一步評估。', escalationKeywords: ['懷孕', '蟹足腫', '糖尿病', '心臟病', '過敏史', '病史'], requiredPrecheckFields: ['是否懷孕', '是否有過敏史', '是否有蟹足腫體質'] },
  { id: `faq-${clinicId}-08`, clinicId, question: '如何取消或改期預約？', answer: '您可以在「我的預約」中申請取消。若需改期，建議提前一天通知診所以便安排。', escalationKeywords: ['退費', '糾紛', '投訴'], requiredPrecheckFields: [] },
];

export const clinicFaqs: ClinicFaq[] = [
  ...commonFaqs('clinic-001', '星光美學診所'),
  ...commonFaqs('clinic-002', '璀璨時光醫美'),
  ...commonFaqs('clinic-003', '淨妍美學中心'),
  ...commonFaqs('clinic-004', '美麗境界皮膚科'),
  ...commonFaqs('clinic-005', '雅致整形外科'),
  ...commonFaqs('clinic-006', '悅顏醫美診所'),
];
