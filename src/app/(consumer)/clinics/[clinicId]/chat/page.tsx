'use client';

import { useState, useRef, useEffect, use } from 'react';
import { matchClinicFaqOrEscalate } from '@/mocks/ai/clinic-ai';
import { clinics } from '@/mocks/seeds/clinics';
import { notFound } from 'next/navigation';

type Message = {
  id: string;
  sender: 'user' | 'clinic';
  text: string;
};

export default function ClinicChatPage(props: { params: Promise<{ clinicId: string }> }) {
  const params = use(props.params);
  const clinic = clinics.find(c => c.id === params.clinicId);
  const [escalated, setEscalated] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'clinic',
      text: `您好，這裡是${clinic?.name || '診所'}的諮詢服務。請問有什麼我們可以幫忙的嗎？\n您的問題將由 AI 助手為您初步解答，若需專人服務，隨時為您轉接！`,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!clinic) return notFound();

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { id: crypto.randomUUID(), sender: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // If already escalated, do not reply automatically (wait for human demo admin)
    if (escalated) return;

    // AI Check
    setTimeout(() => {
      const match = matchClinicFaqOrEscalate(clinic.id, text);
      setMessages(prev => [...prev, { id: crypto.randomUUID(), sender: 'clinic', text: match.answer }]);
      if (match.escalate) {
         setEscalated(true);
      }
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto md:px-4 py-0 md:py-8 h-[calc(100vh-64px)] md:h-[80vh] flex flex-col">
      <div className="bg-white border rounded-none md:rounded-xl shadow-sm flex flex-col h-full overflow-hidden">
        
        {/* Header */}
        <div className="border-b px-6 py-4 bg-gray-50 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">🏥</div>
            <div>
              <h1 className="font-bold text-gray-900">{clinic.name}</h1>
              {escalated ? (
                 <p className="text-xs text-yellow-600 font-medium">👨‍💼 專人服務中</p>
              ) : (
                 <p className="text-xs text-indigo-600 font-medium">🤖 AI 助手服務中</p>
              )}
            </div>
          </div>
        </div>

        {/* Message Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[80%] rounded-2xl px-4 py-3 whitespace-pre-wrap ${
                  m.sender === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-sm' 
                    : 'bg-gray-100 text-gray-800 rounded-tl-sm'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t p-4 bg-white">
          <div className="flex items-center gap-2">
             <input
               type="text"
               value={inputValue}
               onChange={(e) => setInputValue(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
               placeholder="輸入您的疑問..."
               className="flex-1 border-gray-300 border rounded-full px-4 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
             />
             <button
               onClick={() => handleSend(inputValue)}
               disabled={!inputValue.trim()}
               className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center disabled:opacity-50"
             >
               ➤
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
