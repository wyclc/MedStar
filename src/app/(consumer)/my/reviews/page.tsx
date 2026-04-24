'use client';

import { useState, useEffect } from 'react';
import { mergeSeedWithOverlay } from '@/lib/demo-store';
import { getDemoSession } from '@/lib/demo-session';
import { reviews as initialReviews } from '@/mocks/seeds/reviews';
import { clinics } from '@/mocks/seeds/clinics';
import type { Review } from '@/types';

export default function MyReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'consumer') {
       const allReviews = mergeSeedWithOverlay(initialReviews, 'medstar_demo_reviews');
       const userReviews = allReviews.filter(r => r.consumerId === session.userId);
       // eslint-disable-next-line react-hooks/set-state-in-effect
       setReviews(userReviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
  }, []);

  const getStatusBadge = (status: Review['status']) => {
    switch (status) {
      case 'PUBLISHED': return <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">已發佈</span>;
      case 'INELIGIBLE': return <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">已被隱藏/違規</span>;
      default: return null;
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">我的評價</h2>
      
      {/* 評價資格提示（Prototype mock 顯示） */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-bold text-indigo-800 mb-1">💡 如何獲得評價資格？</h3>
        <p className="text-xs text-indigo-700">
           只有當您的預約狀態變更為「已完成」，且在完成後 30 天內，系統才會開放您針對該次療程發布真實評價。
        </p>
      </div>

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="text-center py-10 text-gray-400">目前沒有發布過任何評價</div>
        ) : (
          reviews.map(review => {
            const clinic = clinics.find(c => c.id === review.clinicId);
            return (
              <div key={review.id} className="block border rounded-xl p-5 shadow-sm">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-gray-900">{clinic?.name || '未知診所'}</h3>
                  {getStatusBadge(review.status)}
                </div>
                <div className="text-yellow-500 text-sm mb-2">{'⭐'.repeat(review.rating)}</div>
                <p className="text-gray-700 text-sm mb-3">{review.content}</p>
                <div className="flex gap-2">
                   {review.tags.map(tag => (
                      <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                         {tag}
                      </span>
                   ))}
                </div>
                <p className="text-xs text-gray-400 mt-4">發佈於：{new Date(review.createdAt).toLocaleDateString()}</p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
