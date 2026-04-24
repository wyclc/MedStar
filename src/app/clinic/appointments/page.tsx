'use client';

import { useState, useEffect } from 'react';
import { getDemoSession } from '@/lib/demo-session';
import { mergeSeedWithOverlay, upsertOverlay } from '@/lib/demo-store';
import { appointments as initialAppointments } from '@/mocks/seeds/appointments';
import { users as mockUsers } from '@/mocks/seeds/users';
import { treatments as mockTreatments } from '@/mocks/seeds/treatments';
import type { Appointment, AppointmentStatus } from '@/types';

export default function ClinicAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [clinicId, setClinicId] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'NEEDS_INFO' | 'CONFIRMED' | 'PAST'>('PENDING');

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'clinic') {
      setClinicId(session.clinicId);
      loadAppts(session.clinicId);
    }
  }, []);

  const loadAppts = (cid: string) => {
     const t = mergeSeedWithOverlay(initialAppointments, 'medstar_demo_appointments');
     setAppointments(t.filter(x => x.clinicId === cid).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const handleUpdateStatus = (appt: Appointment, newStatus: AppointmentStatus) => {
     const updated = { ...appt, status: newStatus, updatedAt: new Date().toISOString() };
     upsertOverlay('medstar_demo_appointments', updated);
     loadAppts(clinicId);
  };

  const filtered = appointments.filter(a => {
    if (filter === 'ALL') return true;
    if (filter === 'PAST') return ['COMPLETED', 'CANCELLED', 'NO_SHOW'].includes(a.status);
    return a.status === filter;
  });

  const getStatusBadge = (status: Appointment['status']) => {
    const statusMap = {
      PENDING: { label: '待確認 (新)', className: 'bg-yellow-100 text-yellow-800' },
      CONFIRMED: { label: '已預約', className: 'bg-green-100 text-green-800' },
      NEEDS_INFO: { label: '需專員聯絡補件', className: 'bg-orange-100 text-orange-800' },
      COMPLETED: { label: '已完成 (可評價)', className: 'bg-gray-100 text-gray-800' },
      CANCELLED: { label: '已取消', className: 'bg-red-100 text-red-800' },
      NO_SHOW: { label: '未到', className: 'bg-red-100 text-red-800' }
    };
    const s = statusMap[status];
    return <span className={`text-xs px-2 py-1 rounded font-medium ${s.className}`}>{s.label}</span>;
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-6 border-b pb-4">預約狀態營運看板</h2>

      <div className="flex gap-2 mb-6 overflow-x-auto hidden-scrollbar">
        {[
          { id: 'PENDING', label: '待處理新預約', count: appointments.filter(a => a.status === 'PENDING').length },
          { id: 'NEEDS_INFO', label: '待聯絡評估', count: appointments.filter(a => a.status === 'NEEDS_INFO').length },
          { id: 'CONFIRMED', label: '已確認排程', count: appointments.filter(a => a.status === 'CONFIRMED').length },
          { id: 'PAST', label: '歷史記錄', count: appointments.filter(a => ['COMPLETED','CANCELLED','NO_SHOW'].includes(a.status)).length },
          { id: 'ALL', label: '全部顯示', count: appointments.length }
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as any)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2
              ${filter === f.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 border border-gray-200 text-gray-700 hover:bg-gray-200'}
            `}
          >
            {f.label} 
            <span className={`px-2 py-0.5 rounded-full text-xs ${filter === f.id ? 'bg-indigo-500' : 'bg-gray-300'}`}>
               {f.count}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-gray-400 border border-dashed rounded-xl">此分類下沒有紀錄</div>
        ) : (
          filtered.map(appt => {
            const user = mockUsers.find(u => u.id === appt.consumerId);
            const treatment = mockTreatments.find(t => t.id === appt.treatmentId);
            return (
              <div key={appt.id} className="border border-l-4 border-l-indigo-500 rounded-xl p-5 shadow-sm bg-white">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                       <h3 className="font-bold text-gray-900 border-b-2 border-indigo-200 pb-0.5">{user?.phone || '未知用戶'}</h3>
                       {getStatusBadge(appt.status)}
                       <span className="text-xs text-gray-400 ml-2">建立於 {new Date(appt.createdAt).toLocaleString()}</span>
                    </div>
                    <div className="text-sm text-gray-600 mt-2 space-y-1">
                      <p><span className="font-medium text-gray-800">預約項目：</span>{treatment?.name || '未知療程'}</p>
                      <p><span className="font-medium text-gray-800">期望日期：</span>{appt.requestedDate || '未指定'} {appt.requestedTimeSlot}</p>
                      {appt.preferredDateNote && <p className="text-orange-700 bg-orange-50 p-2 rounded mt-1"><span className="font-medium text-orange-800">備註：</span>{appt.preferredDateNote}</p>}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded border">來源：{appt.appointmentType === 'DIRECT' ? '直接預訂' : '專員聯絡單'}</span>
                  </div>
                </div>

                {/* State Machine Actions */}
                <div className="mt-4 pt-4 border-t flex flex-wrap gap-2">
                  {appt.status === 'PENDING' && (
                     <>
                       <button onClick={() => handleUpdateStatus(appt, 'CONFIRMED')} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">接受預約 (轉為已確認)</button>
                       <button onClick={() => handleUpdateStatus(appt, 'NEEDS_INFO')} className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600">聯絡補件</button>
                       <button onClick={() => handleUpdateStatus(appt, 'CANCELLED')} className="bg-gray-100 text-red-600 border border-red-200 px-4 py-2 rounded text-sm hover:bg-red-50">拒絕/取消</button>
                     </>
                  )}
                  {appt.status === 'NEEDS_INFO' && (
                     <>
                       <button onClick={() => handleUpdateStatus(appt, 'CONFIRMED')} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">聯絡完畢 (轉為已確認)</button>
                       <button onClick={() => handleUpdateStatus(appt, 'CANCELLED')} className="bg-gray-100 text-red-600 border border-red-200 px-4 py-2 rounded text-sm hover:bg-red-50">客戶取消</button>
                     </>
                  )}
                  {appt.status === 'CONFIRMED' && (
                     <>
                       <button onClick={() => handleUpdateStatus(appt, 'COMPLETED')} className="bg-indigo-600 text-white px-4 py-2 rounded text-sm hover:bg-indigo-700">客戶已到店完成</button>
                       <button onClick={() => handleUpdateStatus(appt, 'NO_SHOW')} className="bg-gray-100 text-red-600 border border-red-200 px-4 py-2 rounded text-sm hover:bg-red-50">未到 (爽約)</button>
                     </>
                  )}
                  {['COMPLETED', 'CANCELLED', 'NO_SHOW'].includes(appt.status) && (
                     <span className="text-gray-400 text-sm">已歸檔結束</span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
