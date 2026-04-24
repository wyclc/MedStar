import type { DashboardStats } from '@/types';

export const dashboardStats: Record<string, DashboardStats> = {
  'clinic-001': { todayAppointments: 5, pendingAppointments: 2, pendingHumanChats: 1, completedTreatments: 28, pendingReviewInvites: 3, topTreatments: ['玻尿酸蘋果肌填充', '皮秒雷射', '肉毒桿菌除皺'], aiHandledCount: 45 },
  'clinic-002': { todayAppointments: 3, pendingAppointments: 1, pendingHumanChats: 1, completedTreatments: 22, pendingReviewInvites: 2, topTreatments: ['飛梭雷射', '玻尿酸豐唇'], aiHandledCount: 38 },
  'clinic-003': { todayAppointments: 4, pendingAppointments: 1, pendingHumanChats: 1, completedTreatments: 35, pendingReviewInvites: 4, topTreatments: ['皮秒雷射除斑', '染料雷射', '肉毒桿菌瘦小臉'], aiHandledCount: 52 },
  'clinic-004': { todayAppointments: 3, pendingAppointments: 1, pendingHumanChats: 1, completedTreatments: 20, pendingReviewInvites: 2, topTreatments: ['飛梭雷射痘疤', '電波拉皮'], aiHandledCount: 30 },
  'clinic-005': { todayAppointments: 2, pendingAppointments: 1, pendingHumanChats: 1, completedTreatments: 15, pendingReviewInvites: 1, topTreatments: ['隆鼻手術', '雙眼皮手術'], aiHandledCount: 25 },
  'clinic-006': { todayAppointments: 4, pendingAppointments: 1, pendingHumanChats: 1, completedTreatments: 24, pendingReviewInvites: 3, topTreatments: ['玻尿酸填充', '皮秒雷射', '電波拉皮'], aiHandledCount: 40 },
};
