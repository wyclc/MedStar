'use client';

import { useState, useEffect } from 'react';
import { getDemoSession } from '@/lib/demo-session';
import { mergeSeedWithOverlay, upsertOverlay, softDeleteOverlay } from '@/lib/demo-store';
import { doctors as initialDoctors } from '@/mocks/seeds/doctors';
import type { Doctor } from '@/types';

export default function ClinicDoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [clinicId, setClinicId] = useState('');
  const [editingDoc, setEditingDoc] = useState<Doctor | null>(null);

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'clinic') {
      setClinicId(session.clinicId);
      loadDoctors(session.clinicId);
    }
  }, []);

  const loadDoctors = (cid: string) => {
     const docs = mergeSeedWithOverlay(initialDoctors, 'medstar_demo_doctor_overrides');
     setDoctors(docs.filter(d => d.clinicId === cid));
  };

  const handleSave = () => {
    if (!editingDoc) return;
    const isNew = !editingDoc.id;
    const docToSave = {
      ...editingDoc,
      id: isNew ? `doc-new-${Date.now()}` : editingDoc.id,
      clinicId,
    };
    upsertOverlay('medstar_demo_doctor_overrides', docToSave);
    setEditingDoc(null);
    loadDoctors(clinicId);
  };

  const handleDelete = (id: string) => {
    if (confirm('確定要刪除這位醫師嗎？前台將不再顯示。')) {
       softDeleteOverlay('medstar_demo_doctor_overrides', id);
       loadDoctors(clinicId);
    }
  };

  const handleAdd = () => {
    setEditingDoc({
      id: '',
      clinicId,
      name: '',
      photoUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&h=200&fit=crop',
      education: [],
      experience: [],
      specialties: [],
      boardCertifications: [],
      manufacturerCertifications: [],
      intro: '',
      verified: true
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-xl font-bold">醫師陣容管理</h2>
        <button
          onClick={handleAdd}
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-indigo-700 transition"
        >
          + 新增醫師
        </button>
      </div>

      {editingDoc ? (
        <div className="bg-gray-50 border rounded-xl p-6 mb-8 mt-4">
          <h3 className="font-bold mb-4">{editingDoc.id ? '編輯醫師' : '新增醫師'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label className="block text-sm font-medium mb-1">醫師姓名</label>
               <input 
                 className="w-full border rounded px-3 py-2" 
                 value={editingDoc.name} 
                 onChange={e => setEditingDoc({...editingDoc, name: e.target.value})} 
                 placeholder="王大明 醫師"
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-1">大頭照網址</label>
               <input 
                 className="w-full border rounded px-3 py-2" 
                 value={editingDoc.photoUrl} 
                 onChange={e => setEditingDoc({...editingDoc, photoUrl: e.target.value})} 
               />
             </div>
             <div className="col-span-2">
               <label className="block text-sm font-medium mb-1">專長介紹 (必填)</label>
               <input 
                 className="w-full border rounded px-3 py-2 text-sm" 
                 value={editingDoc.specialties.join(', ')} 
                 onChange={e => setEditingDoc({...editingDoc, specialties: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})} 
                 placeholder="例如：音波拉提, 肉毒桿菌注射, 雷射光療 (以逗號分隔)"
               />
             </div>
             <div className="col-span-2">
               <label className="block text-sm font-medium mb-1">簡短介紹</label>
               <textarea 
                 rows={3}
                 className="w-full border rounded px-3 py-2 text-sm" 
                 value={editingDoc.intro} 
                 onChange={e => setEditingDoc({...editingDoc, intro: e.target.value})} 
               />
             </div>
          </div>
          <div className="flex gap-3 justify-end mt-6">
             <button onClick={() => setEditingDoc(null)} className="px-4 py-2 text-gray-500 hover:bg-gray-200 border border-gray-200 rounded">取消</button>
             <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">儲存</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-4">
          {doctors.map(doc => (
            <div key={doc.id} className="border rounded-xl p-5 shadow-sm bg-white flex flex-col">
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                     <img src={doc.photoUrl} alt={doc.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{doc.name}</h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{doc.specialties.join('、')}</p>
                  </div>
               </div>
               <div className="mt-auto pt-4 border-t flex justify-end gap-3 opacity-90 hover:opacity-100">
                  <button onClick={() => setEditingDoc(doc)} className="text-indigo-600 font-medium text-sm hover:underline">編輯</button>
                  <button onClick={() => handleDelete(doc.id)} className="text-red-500 font-medium text-sm hover:underline">刪除</button>
               </div>
            </div>
          ))}
          {doctors.length === 0 && <div className="text-gray-400">目前尚無建檔醫師</div>}
        </div>
      )}
    </div>
  );
}
