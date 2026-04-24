import type { InquiryThread, InquiryMessage } from '@/types';

// 3 threads per clinic × 6 clinics = 18 threads
// Status variants: AI_REPLIED, PENDING_HUMAN, HUMAN_REPLIED
export const threads: InquiryThread[] = [
  // clinic-001
  { id: 'thread-001', clinicId: 'clinic-001', consumerId: 'user-001', status: 'AI_REPLIED', createdAt: '2026-04-10T10:00:00', updatedAt: '2026-04-10T10:05:00', convertibleToBooking: false },
  { id: 'thread-002', clinicId: 'clinic-001', consumerId: 'user-002', status: 'PENDING_HUMAN', createdAt: '2026-04-11T14:00:00', updatedAt: '2026-04-11T14:10:00', convertibleToBooking: false },
  { id: 'thread-003', clinicId: 'clinic-001', consumerId: 'user-003', status: 'HUMAN_REPLIED', createdAt: '2026-04-12T09:00:00', updatedAt: '2026-04-12T11:00:00', convertibleToBooking: true },
  // clinic-002
  { id: 'thread-004', clinicId: 'clinic-002', consumerId: 'user-001', status: 'AI_REPLIED', createdAt: '2026-04-10T11:00:00', updatedAt: '2026-04-10T11:03:00', convertibleToBooking: false },
  { id: 'thread-005', clinicId: 'clinic-002', consumerId: 'user-004', status: 'PENDING_HUMAN', createdAt: '2026-04-11T15:00:00', updatedAt: '2026-04-11T15:08:00', convertibleToBooking: false },
  { id: 'thread-006', clinicId: 'clinic-002', consumerId: 'user-005', status: 'HUMAN_REPLIED', createdAt: '2026-04-12T10:00:00', updatedAt: '2026-04-12T12:00:00', convertibleToBooking: true },
  // clinic-003
  { id: 'thread-007', clinicId: 'clinic-003', consumerId: 'user-002', status: 'AI_REPLIED', createdAt: '2026-04-10T09:00:00', updatedAt: '2026-04-10T09:04:00', convertibleToBooking: false },
  { id: 'thread-008', clinicId: 'clinic-003', consumerId: 'user-006', status: 'PENDING_HUMAN', createdAt: '2026-04-11T16:00:00', updatedAt: '2026-04-11T16:12:00', convertibleToBooking: false },
  { id: 'thread-009', clinicId: 'clinic-003', consumerId: 'user-003', status: 'HUMAN_REPLIED', createdAt: '2026-04-13T08:00:00', updatedAt: '2026-04-13T10:00:00', convertibleToBooking: false },
  // clinic-004
  { id: 'thread-010', clinicId: 'clinic-004', consumerId: 'user-004', status: 'AI_REPLIED', createdAt: '2026-04-10T13:00:00', updatedAt: '2026-04-10T13:05:00', convertibleToBooking: false },
  { id: 'thread-011', clinicId: 'clinic-004', consumerId: 'user-005', status: 'PENDING_HUMAN', createdAt: '2026-04-12T14:00:00', updatedAt: '2026-04-12T14:15:00', convertibleToBooking: false },
  { id: 'thread-012', clinicId: 'clinic-004', consumerId: 'user-001', status: 'HUMAN_REPLIED', createdAt: '2026-04-13T09:00:00', updatedAt: '2026-04-13T11:30:00', convertibleToBooking: true },
  // clinic-005
  { id: 'thread-013', clinicId: 'clinic-005', consumerId: 'user-006', status: 'AI_REPLIED', createdAt: '2026-04-11T10:00:00', updatedAt: '2026-04-11T10:04:00', convertibleToBooking: false },
  { id: 'thread-014', clinicId: 'clinic-005', consumerId: 'user-002', status: 'PENDING_HUMAN', createdAt: '2026-04-12T16:00:00', updatedAt: '2026-04-12T16:20:00', convertibleToBooking: false },
  { id: 'thread-015', clinicId: 'clinic-005', consumerId: 'user-003', status: 'HUMAN_REPLIED', createdAt: '2026-04-13T11:00:00', updatedAt: '2026-04-13T13:00:00', convertibleToBooking: true },
  // clinic-006
  { id: 'thread-016', clinicId: 'clinic-006', consumerId: 'user-004', status: 'AI_REPLIED', createdAt: '2026-04-11T11:00:00', updatedAt: '2026-04-11T11:05:00', convertibleToBooking: false },
  { id: 'thread-017', clinicId: 'clinic-006', consumerId: 'user-005', status: 'PENDING_HUMAN', createdAt: '2026-04-12T15:00:00', updatedAt: '2026-04-12T15:10:00', convertibleToBooking: false },
  { id: 'thread-018', clinicId: 'clinic-006', consumerId: 'user-006', status: 'HUMAN_REPLIED', createdAt: '2026-04-14T09:00:00', updatedAt: '2026-04-14T10:30:00', convertibleToBooking: false },
];

export const threadMessages: InquiryMessage[] = [
  // thread-001 (AI_REPLIED)
  { id: 'msg-001', threadId: 'thread-001', senderType: 'CONSUMER', content: '請問玻尿酸蘋果肌填充大概要多少錢？', createdAt: '2026-04-10T10:00:00', safetyFlag: false },
  { id: 'msg-002', threadId: 'thread-001', senderType: 'AI', content: '您好！蘋果肌填充的價格區間約為 NT$15,000-35,000，實際費用依醫師評估與使用劑量而定。建議您預約諮詢，讓醫師為您評估最合適的方案。', createdAt: '2026-04-10T10:01:00', safetyFlag: false },

  // thread-002 (PENDING_HUMAN) — escalated due to special condition
  { id: 'msg-003', threadId: 'thread-002', senderType: 'CONSUMER', content: '我有蟹足腫體質，想做埋線拉提可以嗎？', createdAt: '2026-04-11T14:00:00', safetyFlag: false },
  { id: 'msg-004', threadId: 'thread-002', senderType: 'AI', content: '您好，由於您提到有蟹足腫體質，這屬於需要醫師個別評估的情況。已為您轉接專人服務，諮詢師會盡快回覆您。', createdAt: '2026-04-11T14:01:00', safetyFlag: true },

  // thread-003 (HUMAN_REPLIED)
  { id: 'msg-005', threadId: 'thread-003', senderType: 'CONSUMER', content: '想做音波拉提，請問恢復期大概多久？', createdAt: '2026-04-12T09:00:00', safetyFlag: false },
  { id: 'msg-006', threadId: 'thread-003', senderType: 'AI', content: '音波拉提屬於非侵入性療程，大部分人術後可正常作息，可能有輕微紅腫會在數小時內消退。效果約1-3個月漸進顯現。如需進一步了解，我為您轉接諮詢師。', createdAt: '2026-04-12T09:01:00', safetyFlag: false },
  { id: 'msg-007', threadId: 'thread-003', senderType: 'CONSUMER', content: '那我想了解一下適合打幾條線？', createdAt: '2026-04-12T09:05:00', safetyFlag: false },
  { id: 'msg-008', threadId: 'thread-003', senderType: 'STAFF', content: '您好，我是星光美學的諮詢師小美。音波的條數需要依您的皮膚鬆弛程度來評估，建議您到店讓醫師親自評估。我可以幫您安排下週的諮詢時段，請問您方便的時間是？', createdAt: '2026-04-12T11:00:00', safetyFlag: false },
];
