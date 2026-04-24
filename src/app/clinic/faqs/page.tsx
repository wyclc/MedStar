'use client';

import { useState, useEffect } from 'react';
import { getDemoSession } from '@/lib/demo-session';
import { mergeSeedWithOverlay, upsertOverlay, softDeleteOverlay } from '@/lib/demo-store';
import { clinicFaqs as initialFaqs } from '@/mocks/seeds/clinic-faqs';
import type { ClinicFaq } from '@/types';

export default function ClinicFaqsPage() {
  const [faqs, setFaqs] = useState<ClinicFaq[]>([]);
  const [clinicId, setClinicId] = useState('');
  const [editingItem, setEditingItem] = useState<ClinicFaq | null>(null);

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'clinic') {
      setClinicId(session.clinicId);
      loadFaqs(session.clinicId);
    }
  }, []);

  const loadFaqs = (cid: string) => {
     const f = mergeSeedWithOverlay(initialFaqs, 'medstar_demo_faq_overrides');
     setFaqs(f.filter(x => x.clinicId === cid));
  };

  const handleSave = () => {
    if (!editingItem) return;
    const isNew = !editingItem.id;
    const docToSave = {
      ...editingItem,
      id: isNew ? `faq-new-${Date.now()}` : editingItem.id,
      clinicId,
    };
    upsertOverlay('medstar_demo_faq_overrides', docToSave);
    setEditingItem(null);
    loadFaqs(clinicId);
  };

  const handleDelete = (id: string) => {
    if (confirm('確定要刪除這筆 FAQ 回覆嗎？')) {
       softDeleteOverlay('medstar_demo_faq_overrides', id);
       loadFaqs(clinicId);
    }
  };

  const handleAdd = () => {
    setEditingItem({
      id: '',
      clinicId,
      question: '',
      answer: '',
      escalationKeywords: [],
      requiredPrecheckFields: []
    });
  };

  return (
    <div>
      <div className="mb-6 border-b pb-4">
        <div className="flex justify-between items-center mb-2">
           <h2 className="text-xl font-bold">自動諮詢腳本 (AI FAQ)</h2>
           <button
             onClick={handleAdd}
             className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-indigo-700 transition"
           >
             + 新增劇本
           </button>
        </div>
        <p className="text-sm text-gray-500">當消費者在「診所聊聊」中發問時，AI 將透過模糊比對您的這些腳本自動答覆。</p>
      </div>

      {editingItem ? (
        <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-6 mb-8 mt-4">
          <h3 className="font-bold mb-4">{editingItem.id ? '編輯劇本' : '新增劇本'}</h3>
          <div className="space-y-4">
             <div>
               <label className="block text-sm font-medium mb-1 text-indigo-900">常見問題 (消費者意圖)</label>
               <input 
                 className="w-full border rounded px-3 py-2" 
                 value={editingItem.question} 
                 onChange={e => setEditingItem({...editingItem, question: e.target.value})} 
                 placeholder="例如：你們診所的皮秒雷射會痛嗎？"
               />
               <p className="text-xs text-gray-500 mt-1">AI 會參考這句話捕捉消費者的相似提問。</p>
             </div>
             <div>
               <label className="block text-sm font-medium mb-1 text-indigo-900">自動回覆文本</label>
               <textarea 
                 rows={4}
                 className="w-full border rounded px-3 py-2 text-sm" 
                 value={editingItem.answer} 
                 onChange={e => setEditingItem({...editingItem, answer: e.target.value})} 
                 placeholder="填寫您希望自動回覆的內容..."
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-1 text-indigo-900">強制升級人工的關鍵字 (選填，逗號分隔)</label>
               <input 
                 className="w-full border rounded px-3 py-2 text-sm" 
                 value={editingItem.escalationKeywords?.join(', ')} 
                 onChange={e => {
                    const keys = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                    setEditingItem({...editingItem, escalationKeywords: keys});
                 }}
                 placeholder="例如：價錢, 負評, 退費"
               />
             </div>
          </div>
          <div className="flex gap-3 justify-end mt-6">
             <button onClick={() => setEditingItem(null)} className="px-4 py-2 text-gray-500 hover:bg-gray-200 border border-gray-200 rounded">取消</button>
             <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">儲存腳本</button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {faqs.map(f => (
            <div key={f.id} className="border border-l-4 border-l-indigo-400 rounded-lg p-5 shadow-sm bg-white">
               <div className="flex justify-between items-start">
                  <div className="flex-1 pr-6">
                    <h3 className="font-bold text-gray-900 mb-2">Q: {f.question}</h3>
                    <p className="text-sm text-gray-600 whitespace-pre-wrap bg-gray-50 p-3 rounded">
                      <span className="font-bold text-indigo-700">A: </span>{f.answer}
                    </p>
                    {f.escalationKeywords && f.escalationKeywords.length > 0 && (
                       <div className="mt-3 text-xs text-red-600 font-medium">
                          包含此字眼立即轉人工：{f.escalationKeywords.join(', ')}
                       </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <button onClick={() => setEditingItem(f)} className="text-indigo-600 text-xs font-medium border border-indigo-200 px-3 py-1.5 rounded hover:bg-indigo-50">編輯</button>
                    <button onClick={() => handleDelete(f.id)} className="text-gray-400 text-xs hover:text-red-500 transition px-3 py-1.5">刪除</button>
                  </div>
               </div>
            </div>
          ))}
          {faqs.length === 0 && <div className="text-gray-400">目前尚無預設腳本</div>}
        </div>
      )}
    </div>
  );
}
