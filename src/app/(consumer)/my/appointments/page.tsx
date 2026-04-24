'use client';

import { useState, useEffect } from 'react';
import { mergeSeedWithOverlay } from '@/lib/demo-store';
import { getDemoSession } from '@/lib/demo-session';
import { appointments as initialAppointments } from '@/mocks/seeds/appointments';
import { clinics } from '@/mocks/seeds/clinics';
import { treatments as mockTreatments } from '@/mocks/seeds/treatments';
import type { Appointment } from '@/types';

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'CONFIRMED' | 'PAST'>('ALL');

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'consumer') {
       const allAppts = mergeSeedWithOverlay(initialAppointments, 'medstar_demo_appointments');
       // Filter by current user
       const userAppts = allAppts.filter(a => a.consumerId === session.userId);
       // eslint-disable-next-line react-hooks/set-state-in-effect
       setAppointments(userAppts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
  }, []);

  const getFilteredAppointments = () => {
    return appointments.filter(appt => {
      switch (filter) {
        case 'PENDING':
          return appt.status === 'PENDING' || appt.status === 'NEEDS_INFO';
        case 'CONFIRMED':
          return appt.status === 'CONFIRMED';
        case 'PAST':
          return appt.status === 'COMPLETED' || appt.status === 'CANCELLED' || appt.status === 'NO_SHOW';
        default:
          return true;
      }
    });
  };

  const getStatusBadge = (status: Appointment['status']) => {
    const statusMap = {
      PENDING: { label: '待確認', className: 'bg-yellow-100 text-yellow-800' },
      CONFIRMED: { label: '預約成功', className: 'bg-green-100 text-green-800' },
      NEEDS_INFO: { label: '需補件', className: 'bg-orange-100 text-orange-800' },
      COMPLETED: { label: '已完成', className: 'bg-gray-100 text-gray-800' },
      CANCELLED: { label: '已取消', className: 'bg-red-100 text-red-800' },
      NO_SHOW: { label: '未到', className: 'bg-red-100 text-red-800' }
    };
    const s = statusMap[status];
    return <span className={`text-xs px-2 py-1 rounded font-medium ${s.className}`}>{s.label}</span>;
  };

  const filteredData = getFilteredAppointments();

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">我的預約</h2>

      <div className="flex gap-2 mb-6 border-b pb-4 overflow-x-auto hidden-scrollbar">
        {[
          { id: 'ALL', label: '全部' },
          { id: 'PENDING', label: '處理中' },
          { id: 'CONFIRMED', label: '已預約' },
          { id: 'PAST', label: '歷史紀錄' }
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as 'ALL' | 'PENDING' | 'CONFIRMED' | 'PAST')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${
              filter === f.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredData.length === 0 ? (
          <div className="text-center py-10 text-gray-400">目前沒有相關預約記錄</div>
        ) : (
          filteredData.map(appt => {
            const clinic = clinics.find(c => c.id === appt.clinicId);
            const treatment = mockTreatments.find(t => t.id === appt.treatmentId);
            return (
              <div key={appt.id} className="border rounded-xl p-5 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-gray-900">{clinic?.name || '未知診所'}</h3>
                    <p className="text-sm text-gray-500 mt-1">療程：{treatment?.name || '未知療程'}</p>
                    <p className="text-sm text-gray-500">
                      時間：{appt.requestedDate ? `${appt.requestedDate} ${appt.requestedTimeSlot || ''}` : '診所確認中'}
                    </p>
                  </div>
                  {getStatusBadge(appt.status)}
                </div>
                {appt.status === 'PENDING' && (
                  <div className="bg-blue-50 text-blue-700 p-2 rounded text-xs mt-3">
                     診所專員將於營業時間內與您聯繫確認時間
                  </div>
                )}
                {appt.status === 'CONFIRMED' && (
                  <div className="bg-green-50 text-green-700 p-2 rounded text-xs mt-3 flex justify-between items-center">
                     <span>請於預約時間前 10 分鐘抵達</span>
                     <button className="text-red-500 font-medium hover:underline">取消預約</button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
