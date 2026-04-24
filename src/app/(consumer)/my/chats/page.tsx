'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { mergeSeedWithOverlay } from '@/lib/demo-store';
import { getDemoSession } from '@/lib/demo-session';
import { threads as initialThreads } from '@/mocks/seeds/threads';
import { clinics } from '@/mocks/seeds/clinics';
import type { InquiryThread } from '@/types';

export default function MyChatsPage() {
  const [threads, setThreads] = useState<InquiryThread[]>([]);

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'consumer') {
       const allThreads = mergeSeedWithOverlay(initialThreads, 'medstar_demo_threads');
       const userThreads = allThreads.filter(t => t.consumerId === session.userId);
       // eslint-disable-next-line react-hooks/set-state-in-effect
       setThreads(userThreads.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()));
    }
  }, []);

  const getStatusBadge = (status: InquiryThread['status']) => {
    switch (status) {
      case 'PENDING_HUMAN': return <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">等待診所回覆</span>;
      case 'HUMAN_REPLIED': return <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">診所已回覆</span>;
      case 'AI_REPLIED': return <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">AI 智慧回覆中</span>;
      default: return null;
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">我的諮詢</h2>

      <div className="space-y-4">
        {threads.length === 0 ? (
          <div className="text-center py-10 text-gray-400">目前沒有諮詢記錄</div>
        ) : (
          threads.map(thread => {
            const clinic = clinics.find(c => c.id === thread.clinicId);
            return (
              <Link 
                href={`/clinics/${thread.clinicId}/chat`}
                key={thread.id} 
                className="block border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-gray-900">{clinic?.name || '未知診所'}</h3>
                  {getStatusBadge(thread.status)}
                </div>
                <p className="text-xs text-gray-400 mt-2">最後更新：{new Date(thread.updatedAt).toLocaleString()}</p>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
