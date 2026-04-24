'use client';

import { useState, useEffect } from 'react';
import { getDemoSession } from '@/lib/demo-session';
import { mergeSeedWithOverlay } from '@/lib/demo-store';
import { dashboardStats as initialStats } from '@/mocks/seeds/dashboard';
import { appointments as initialAppointments } from '@/mocks/seeds/appointments';
import { threads as initialThreads } from '@/mocks/seeds/threads';
import type { DashboardStats } from '@/types';

export default function ClinicDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'clinic') {
      const clinicId = session.clinicId;
      
      // Calculate dynamic stats from overlay
      const allAppts = mergeSeedWithOverlay(initialAppointments, 'medstar_demo_appointments')
        .filter(a => a.clinicId === clinicId);
      const allThreads = mergeSeedWithOverlay(initialThreads, 'medstar_demo_threads')
        .filter(t => t.clinicId === clinicId);
      
      const seedStats = initialStats[clinicId] || {
        todayAppointments: 0,
        pendingAppointments: 0,
        pendingHumanChats: 0,
        completedTreatments: 0,
        pendingReviewInvites: 0,
        topTreatments: [],
        aiHandledCount: 0
      };

      // Recalculate actionable metrics based on current live state
      const pendingApptsCount = allAppts.filter(a => a.status === 'PENDING').length;
      const pendingChatsCount = allThreads.filter(t => t.status === 'PENDING_HUMAN').length;

      setStats({
        ...seedStats,
        pendingAppointments: pendingApptsCount,
        pendingHumanChats: pendingChatsCount,
      });
    }
  }, []);

  if (!stats) return <div className="p-8">載入統計中...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">營運總覽 Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
          <p className="text-sm font-medium text-indigo-800 mb-1">待確認預約</p>
          <div className="text-4xl font-bold text-indigo-600 flex items-end">
            {stats.pendingAppointments} <span className="text-sm font-normal text-indigo-500 mb-1 ml-1">筆</span>
          </div>
          <div className="mt-4 text-xs text-indigo-700 hover:underline cursor-pointer">立即查看 &rarr;</div>
        </div>

        <div className="bg-orange-50 border border-orange-100 rounded-xl p-6">
          <p className="text-sm font-medium text-orange-800 mb-1">待人工支援客訴/諮詢</p>
          <div className="text-4xl font-bold text-orange-600 flex items-end">
            {stats.pendingHumanChats} <span className="text-sm font-normal text-orange-500 mb-1 ml-1">件</span>
          </div>
          <div className="mt-4 text-xs text-orange-700 hover:underline cursor-pointer">深入回覆 &rarr;</div>
        </div>

        <div className="bg-green-50 border border-green-100 rounded-xl p-6">
          <p className="text-sm font-medium text-green-800 mb-1">今日已安排看診</p>
          <div className="text-4xl font-bold text-green-600 flex items-end">
            {stats.todayAppointments} <span className="text-sm font-normal text-green-500 mb-1 ml-1">人次</span>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
          <p className="text-sm font-medium text-slate-700 mb-1">AI 攔截並完結提問</p>
          <div className="text-4xl font-bold text-slate-800 flex items-end">
            {stats.aiHandledCount} <span className="text-sm font-normal text-slate-500 mb-1 ml-1">件 (本月)</span>
          </div>
          <div className="mt-4 text-xs text-slate-500">減輕 46% 人工回覆時間</div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
           <h2 className="text-lg font-bold text-gray-800 mb-4">最受歡迎療程 (本月 Top 3)</h2>
           <ul className="space-y-3">
             {stats.topTreatments.map((t, idx) => (
                <li key={idx} className="bg-white border rounded p-3 flex justify-between">
                   <span className="font-medium">🏆 {t}</span>
                   <span className="text-gray-400 text-sm">火熱預約中</span>
                </li>
             ))}
           </ul>
        </div>
        <div>
           <h2 className="text-lg font-bold text-gray-800 mb-4">系統提示</h2>
           <div className="bg-yellow-50 border border-yellow-200 p-4 rounded text-sm text-yellow-800">
             ⚠️ 您有 {stats.pendingAppointments} 筆預約尚未確認，系統會在 24 小時後自動轉為「未確認」狀態影響排行評價，請盡快處理。
           </div>
           <div className="bg-blue-50 border border-blue-200 p-4 rounded text-sm text-blue-800 mt-4">
             ℹ️ Prototype 模式說明：<br/>任何從前台送出的預約與對話，只要重製載入，均會在此立刻統計更新！
           </div>
        </div>
      </div>
    </div>
  );
}
