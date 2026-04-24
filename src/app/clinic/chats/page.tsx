'use client';

import { useState, useEffect } from 'react';
import { getDemoSession } from '@/lib/demo-session';
import { mergeSeedWithOverlay, upsertOverlay } from '@/lib/demo-store';
import { threads as initialThreads, threadMessages as initialMessages } from '@/mocks/seeds/threads';
import { users as mockUsers } from '@/mocks/seeds/users';
import type { InquiryThread, InquiryMessage } from '@/types';

export default function ClinicChatsPage() {
  const [threads, setThreads] = useState<InquiryThread[]>([]);
  const [clinicId, setClinicId] = useState('');
  const [selectedThread, setSelectedThread] = useState<InquiryThread | null>(null);
  const [replyText, setReplyText] = useState('');

  // Local state for messages just to fake live appending during session
  const [messages, setMessages] = useState<InquiryMessage[]>([]);

  useEffect(() => {
    const session = getDemoSession();
    if (session && session.role === 'clinic') {
      setClinicId(session.clinicId);
      loadThreads(session.clinicId);
      // We load initial seed messages on mount
      setMessages([...initialMessages]);
    }
  }, []);

  const loadThreads = (cid: string) => {
     const t = mergeSeedWithOverlay(initialThreads, 'medstar_demo_threads');
     setThreads(t.filter(x => x.clinicId === cid).sort((a,b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()));
  };

  const getThreadMessages = (threadId: string) => {
     return messages.filter(m => m.threadId === threadId).sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  };

  const handleReply = () => {
     if (!selectedThread || !replyText.trim()) return;

     // Add local message
     const newMsg: InquiryMessage = {
       id: `msg-new-${Date.now()}`,
       threadId: selectedThread.id,
       senderType: 'STAFF',
       content: replyText,
       createdAt: new Date().toISOString(),
       safetyFlag: false
     };
     setMessages([...messages, newMsg]);

     // Update thread status globally
     const updatedThread = { ...selectedThread, status: 'HUMAN_REPLIED' as const, updatedAt: new Date().toISOString() };
     upsertOverlay('medstar_demo_threads', updatedThread);
     
     setReplyText('');
     setSelectedThread(updatedThread);
     loadThreads(clinicId);
  };

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col md:flex-row -m-6 bg-white overflow-hidden rounded-lg">
       {/* Threads List Sidebar */}
       <div className="w-full md:w-1/3 border-r flex flex-col h-full bg-slate-50">
          <div className="p-4 border-b bg-white">
             <h2 className="font-bold text-lg">客訴與諮詢列表</h2>
             <div className="text-xs text-gray-500 mt-1">需人工介入及歷史紀錄</div>
          </div>
          <div className="flex-1 overflow-y-auto">
             {threads.map(t => {
                const user = mockUsers.find(u => u.id === t.consumerId);
                const isSelected = selectedThread?.id === t.id;
                return (
                   <button 
                     key={t.id} 
                     onClick={() => setSelectedThread(t)}
                     className={`w-full text-left p-4 border-b hover:bg-indigo-50 transition ${isSelected ? 'bg-indigo-100 border-l-4 border-l-indigo-600' : 'border-l-4 border-l-transparent'}`}
                   >
                     <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-gray-900">{user?.phone || '未知用戶'}</span>
                        <span className="text-[10px] text-gray-400">{new Date(t.updatedAt).toLocaleTimeString()}</span>
                     </div>
                     <div className="mt-2">
                        {t.status === 'PENDING_HUMAN' && <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full font-medium">🚨 待人工回覆</span>}
                        {t.status === 'HUMAN_REPLIED' && <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">已回覆</span>}
                        {t.status === 'AI_REPLIED' && <span className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded-full">AI 已結案</span>}
                     </div>
                   </button>
                )
             })}
          </div>
       </div>

       {/* Chat Area */}
       <div className="flex-1 flex flex-col h-full bg-white relative">
          {!selectedThread ? (
             <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                請從左側選擇一位客戶對話以開始回覆
             </div>
          ) : (
             <>
                <div className="p-4 border-b flex justify-between items-center bg-white z-10 shadow-sm">
                   <h3 className="font-bold">與 {mockUsers.find(u => u.id === selectedThread.consumerId)?.phone} 的對話</h3>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 bg-[#f8f9fa] flex flex-col gap-4">
                   {getThreadMessages(selectedThread.id).map(msg => (
                      <div key={msg.id} className={`flex flex-col max-w-[75%] ${['AI', 'STAFF'].includes(msg.senderType) ? 'self-end items-end' : 'self-start items-start'}`}>
                         <span className="text-[10px] text-gray-400 mb-1">
                            {msg.senderType === 'AI' ? '自動回覆 (AI)' : msg.senderType === 'STAFF' ? '診所專員 (您)' : '客戶'}
                         </span>
                         <div className={`px-4 py-3 rounded-2xl text-sm ${
                            ['AI', 'STAFF'].includes(msg.senderType) 
                              ? 'bg-indigo-600 text-white rounded-tr-sm shadow-sm' 
                              : 'bg-white border text-gray-800 rounded-tl-sm shadow-sm'
                         }`}>
                            {msg.content}
                         </div>
                         {msg.safetyFlag && <div className="text-[10px] text-red-500 mt-1">⚠️ 此對話觸發敏感安全詞，自動轉接前置。</div>}
                      </div>
                   ))}
                </div>

                <div className="p-4 border-t bg-white">
                   <div className="flex gap-2">
                      <input 
                         type="text" 
                         value={replyText}
                         onChange={e => setReplyText(e.target.value)}
                         onKeyDown={e => e.key === 'Enter' && handleReply()}
                         placeholder="輸入客服訊息回覆..."
                         className="flex-1 border rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      <button 
                         onClick={handleReply}
                         disabled={!replyText.trim()}
                         className="bg-indigo-600 text-white px-6 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50"
                      >
                         發送
                      </button>
                   </div>
                </div>
             </>
          )}
       </div>
    </div>
  );
}
