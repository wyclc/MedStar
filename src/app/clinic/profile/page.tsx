'use client';

import { useState, useEffect } from 'react';
import { getDemoSession } from '@/lib/demo-session';
import { mergeSeedWithOverlay, upsertOverlay } from '@/lib/demo-store';
import { clinics as initialClinics } from '@/mocks/seeds/clinics';
import type { Clinic } from '@/types';

export default function ClinicProfilePage() {
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<'' | 'saving' | 'saved'>('');

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'clinic') {
      const cls = mergeSeedWithOverlay(initialClinics, 'medstar_demo_clinic_profile_overrides');
      const mine = cls.find(c => c.id === session.clinicId);
      if (mine) setClinic(mine);
    }
    setLoading(false);
  }, []);

  const handleChange = (field: keyof Clinic, value: any) => {
    if (!clinic) return;
    setClinic({ ...clinic, [field]: value });
  };

  const handleSave = () => {
    if (!clinic) return;
    setSaveStatus('saving');
    upsertOverlay('medstar_demo_clinic_profile_overrides', clinic);
    
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(''), 2000);
    }, 500);
  };

  if (loading) return null;
  if (!clinic) return <div className="p-8">發生錯誤：找不到診所資料</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">基本資訊</h2>
        <button
          onClick={handleSave}
          className="bg-indigo-600 text-white px-4 py-2 rounded font-medium hover:bg-indigo-700 transition"
        >
          {saveStatus === 'saving' ? '儲存中...' : saveStatus === 'saved' ? '已儲存 ✓' : '儲存變更'}
        </button>
      </div>

      <div className="space-y-6 max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">診所名稱 (唯讀)</label>
            <input type="text" value={clinic.name} disabled className="w-full bg-gray-100 border rounded px-3 py-2 text-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">聯絡電話</label>
            <input 
              type="text" 
              value={clinic.phone} 
              onChange={e => handleChange('phone', e.target.value)}
              className="w-full border rounded px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500" 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">診所地址</label>
          <input 
            type="text" 
            value={clinic.address} 
            onChange={e => handleChange('address', e.target.value)}
            className="w-full border rounded px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500" 
          />
        </div>

        <div>
           <label className="block text-sm font-medium mb-1">交通資訊</label>
           <input 
             type="text" 
             value={clinic.transportInfo} 
             onChange={e => handleChange('transportInfo', e.target.value)}
             className="w-full border rounded px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500" 
             placeholder="例如：捷運忠孝敦化站 3 號出口步行 2 分鐘"
           />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">診所簡介</label>
          <textarea 
            rows={5}
            value={clinic.intro} 
            onChange={e => handleChange('intro', e.target.value)}
            className="w-full border rounded px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500" 
          />
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded p-4 text-sm text-blue-800">
           💡 營業時間、信任標章等目前設定需聯絡平台營運方修改，這段時間若需變更直接與客服聯絡即可。
        </div>
      </div>
    </div>
  );
}
