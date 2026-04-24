'use client';

import { useState, useEffect } from 'react';
import { getDemoSession } from '@/lib/demo-session';
import { mergeSeedWithOverlay, upsertOverlay, softDeleteOverlay } from '@/lib/demo-store';
import { treatments as initialTreatments } from '@/mocks/seeds/treatments';
import { validateTreatment } from '@/lib/clinic/rules';
import type { Treatment } from '@/types';

export default function ClinicTreatmentsPage() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [clinicId, setClinicId] = useState('');
  const [editingItem, setEditingItem] = useState<Treatment | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'clinic') {
      setClinicId(session.clinicId);
      loadTreatments(session.clinicId);
    }
  }, []);

  const loadTreatments = (cid: string) => {
     const t = mergeSeedWithOverlay(initialTreatments, 'medstar_demo_treatment_overrides');
     setTreatments(t.filter(x => x.clinicId === cid));
  };

  const handleSave = () => {
    if (!editingItem) return;
    
    // Safety Rule: if Invasive, cannot be directBookingEnabled
    const validation = validateTreatment(editingItem);
    if (!validation.valid) {
      setErrorMsg(validation.error || '驗證失敗');
      setEditingItem({ ...editingItem, directBookingEnabled: false });
      return;
    }

    const isNew = !editingItem.id;
    const docToSave = {
      ...editingItem,
      id: isNew ? `trt-new-${Date.now()}` : editingItem.id,
      clinicId,
      updatedAt: new Date().toISOString()
    };
    
    upsertOverlay('medstar_demo_treatment_overrides', docToSave);
    setEditingItem(null);
    setErrorMsg('');
    loadTreatments(clinicId);
  };

  const handleDelete = (id: string) => {
    if (confirm('確定要關閉此療程方案嗎？前台將不再顯示。')) {
       softDeleteOverlay('medstar_demo_treatment_overrides', id);
       loadTreatments(clinicId);
    }
  };

  const handleAdd = () => {
    setEditingItem({
      id: '',
      clinicId,
      name: '',
      category: '雷射光療',
      isInvasive: false,
      directBookingEnabled: true,
      priceMin: null,
      priceMax: null,
      pricingNote: '',
      precautions: [],
      description: '',
      updatedAt: new Date().toISOString()
    });
    setErrorMsg('');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-xl font-bold">療程價格與規則設定</h2>
        <button
          onClick={handleAdd}
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-indigo-700 transition"
        >
          + 新增療程
        </button>
      </div>

      {editingItem ? (
        <div className="bg-gray-50 border rounded-xl p-6 mb-8 mt-4">
          <h3 className="font-bold mb-4">{editingItem.id ? '編輯療程' : '新增療程'}</h3>
          {errorMsg && (
             <div className="mb-4 bg-red-50 text-red-700 p-3 rounded text-sm font-medium border border-red-200">
               ⚠️ {errorMsg}
             </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="col-span-1 md:col-span-1">
               <label className="block text-sm font-medium mb-1">療程名稱</label>
               <input 
                 className="w-full border rounded px-3 py-2" 
                 value={editingItem.name} 
                 onChange={e => setEditingItem({...editingItem, name: e.target.value})} 
               />
             </div>
             <div className="col-span-2 md:col-span-1">
               <label className="block text-sm font-medium mb-1">隸屬分類</label>
               <select 
                 className="w-full border rounded px-3 py-2" 
                 value={editingItem.category} 
                 onChange={e => setEditingItem({...editingItem, category: e.target.value})} 
               >
                  <option value="雷射光療">雷射光療</option>
                  <option value="微整注射">微整注射</option>
                  <option value="電音波拉提">電音波拉提</option>
                  <option value="整形手術">整形手術</option>
                  <option value="體雕減脂">體雕減脂</option>
               </select>
             </div>
             <div>
               <label className="block text-sm font-medium mb-1">最低價格 (選填)</label>
               <input 
                 type="number"
                 className="w-full border rounded px-3 py-2" 
                 value={editingItem.priceMin || ''} 
                 onChange={e => setEditingItem({...editingItem, priceMin: parseInt(e.target.value) || null})} 
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-1">最高價格 (選填)</label>
               <input 
                 type="number"
                 className="w-full border rounded px-3 py-2" 
                 value={editingItem.priceMax || ''} 
                 onChange={e => setEditingItem({...editingItem, priceMax: parseInt(e.target.value) || null})} 
               />
             </div>

             {/* Safety rule inputs */}
             <div className="col-span-2 mt-2 p-4 border rounded bg-white">
                <h4 className="font-medium text-sm text-gray-800 mb-3 border-b pb-2">法規與預約設定</h4>
                <div className="flex gap-8">
                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input 
                       type="checkbox" 
                       checked={editingItem.isInvasive} 
                       onChange={e => {
                          const isInv = e.target.checked;
                          setEditingItem({
                             ...editingItem, 
                             isInvasive: isInv,
                             directBookingEnabled: isInv ? false : editingItem.directBookingEnabled
                          });
                       }}
                       className="w-4 h-4 text-indigo-600 rounded border-gray-300"
                    />
                    此為侵入性療程或手術
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input 
                       type="checkbox" 
                       checked={editingItem.directBookingEnabled} 
                       disabled={editingItem.isInvasive}
                       onChange={e => setEditingItem({...editingItem, directBookingEnabled: e.target.checked})}
                       className="w-4 h-4 text-indigo-600 rounded border-gray-300 disabled:opacity-50"
                    />
                    開放消費者前端直接確定預約時間
                  </label>
                </div>
             </div>
          </div>
          <div className="flex gap-3 justify-end mt-6">
             <button onClick={() => setEditingItem(null)} className="px-4 py-2 text-gray-500 hover:bg-gray-200 border border-gray-200 rounded">取消</button>
             <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">儲存</button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {treatments.map(t => (
            <div key={t.id} className="border rounded-xl p-5 shadow-sm bg-white flex justify-between items-center group">
               <div>
                 <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{t.category}</span>
                    <h3 className="font-bold text-gray-900">{t.name}</h3>
                 </div>
                 <div className="mt-2 text-sm text-gray-600 flex gap-4">
                    <span>價格：{t.priceMin ? `$${t.priceMin.toLocaleString()}` : '?'} ~ {t.priceMax ? `$${t.priceMax.toLocaleString()}` : '?'}</span>
                    <span className={`px-2 py-0.5 rounded text-xs ${t.isInvasive ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                       {t.isInvasive ? '侵入性' : '非侵入性'}
                    </span>
                    <span className="text-gray-400">|</span>
                    <span className={t.directBookingEnabled ? 'text-indigo-600' : 'text-gray-500'}>
                       {t.directBookingEnabled ? '✓ 允許直接預約' : '✕ 需人工諮詢排程'}
                    </span>
                 </div>
               </div>
               <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setEditingItem(t)} className="text-indigo-600 font-medium text-sm hover:bg-indigo-50 px-3 py-1.5 rounded">編輯</button>
                  <button onClick={() => handleDelete(t.id)} className="text-red-500 font-medium text-sm hover:bg-red-50 px-3 py-1.5 rounded">關閉下架</button>
               </div>
            </div>
          ))}
          {treatments.length === 0 && <div className="text-gray-400">尚無建檔療程</div>}
        </div>
      )}
    </div>
  );
}
