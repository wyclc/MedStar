'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { clinics } from '@/mocks/seeds/clinics';
import { treatments } from '@/mocks/seeds/treatments';
import { upsertOverlay } from '@/lib/demo-store';
import { getDemoSession, createConsumerSession } from '@/lib/demo-session';
import type { Appointment } from '@/types';

export default function BookingPage(props: { params: Promise<{ clinicId: string; treatmentId: string }> }) {
  const params = use(props.params);
  const router = useRouter();
  
  const clinic = clinics.find(c => c.id === params.clinicId);
  const treatment = treatments.find(t => t.id === params.treatmentId);
  
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [note, setNote] = useState('');

  if (!clinic || !treatment) {
    return <div className="p-8 text-center">找不到對應的診所或療程</div>;
  }

  const isDirect = treatment.directBookingEnabled;

  const handleBooking = () => {
    let session = getDemoSession();
    // If not logged in, force a demo session for prototype convenience wrapper
    if (!session || session.role !== 'consumer') {
      createConsumerSession('0912345678');
      session = getDemoSession();
    }
    
    if (!session || session.role !== 'consumer') return;

    const newAppt: Appointment = {
      id: `apt-${Date.now()}`,
      consumerId: session.userId,
      clinicId: clinic.id,
      treatmentId: treatment.id,
      appointmentType: isDirect ? 'DIRECT' : 'MANUAL_REQUEST',
      requestedDate: date || null,
      requestedTimeSlot: time || null,
      preferredDateNote: note || null,
      status: isDirect ? 'CONFIRMED' : 'PENDING',
      reminderPreview: ['記得空腹', '請準時抵達'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      reviewEligibleUntil: null,
    };

    upsertOverlay('medstar_demo_appointments', newAppt);
    router.push('/my/appointments');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">預約療程</h1>
        <p className="text-gray-600">診所：{clinic.name}</p>
        <p className="text-gray-600">療程：{treatment.name}</p>
        {!isDirect && (
          <div className="mt-3 bg-red-50 text-red-700 p-3 rounded text-sm font-medium">
            ⚠️ 此為侵入性或需特別評估之療程，只能送出「人工預約需求」，由診所專員與您確認時間。
          </div>
        )}
      </div>

      <div className="bg-white border rounded-xl p-6 shadow-sm">
        {isDirect ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">選擇日期</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border-gray-300 border rounded-lg px-4 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">選擇時間</label>
              <select 
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full border-gray-300 border rounded-lg px-4 py-2"
              >
                <option value="">請選擇時段</option>
                <option value="10:00 - 11:00">10:00 - 11:00</option>
                <option value="14:00 - 15:00">14:00 - 15:00</option>
                <option value="16:00 - 17:00">16:00 - 17:00</option>
              </select>
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">偏好時段或備註事項</label>
            <textarea 
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="例如：我希望下週三下午可以去諮詢..."
              className="w-full border-gray-300 border rounded-lg px-4 py-2"
            />
          </div>
        )}

        <div className="mt-8 border-t pt-6">
          <button
            onClick={handleBooking}
            className="w-full bg-indigo-600 text-white font-medium py-3 rounded-lg hover:bg-indigo-700 transition"
            disabled={isDirect && (!date || !time)}
          >
            {isDirect ? '確認預約' : '送出預約需求'}
          </button>
        </div>
      </div>
    </div>
  );
}
