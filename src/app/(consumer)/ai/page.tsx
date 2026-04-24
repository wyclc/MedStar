'use client';

import { useState, useRef, useEffect } from 'react';
import { matchAiSafetyRules } from '@/lib/safety';
import { suggestedQuestions, personalAiResponses } from '@/mocks/ai/personal-ai';

type Message = {
  id: string;
  sender: 'user' | 'ai';
  text: string;
};

export default function PersonalAIPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: '您好！我是您的醫美資訊小助手。您可以詢問我關於醫美療程的基礎知識、術後照護建議，或參考下方的常見問題。',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { id: crypto.randomUUID(), sender: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Mock AI response delay
    setTimeout(() => {
      // 1. Check safety rules first
      const safetyHit = matchAiSafetyRules(text);
      if (safetyHit) {
        setMessages(prev => [...prev, { id: crypto.randomUUID(), sender: 'ai', text: safetyHit }]);
        return;
      }

      // 2. Exact match response or fallback
      const exactMatch = personalAiResponses[text];
      if (exactMatch) {
         setMessages(prev => [...prev, { id: crypto.randomUUID(), sender: 'ai', text: exactMatch }]);
      } else {
         let bestMatchScore = 0;
         let bestMatchAns = '';
         for (const [q, ans] of Object.entries(personalAiResponses)) {
            const matches = q.split('').filter(c => text.includes(c)).length;
            if (matches > bestMatchScore && matches > q.length * 0.3) {
               bestMatchScore = matches;
               bestMatchAns = ans;
            }
         }
         
         const reply = bestMatchAns 
            ? bestMatchAns 
            : '這個問題目前超出了我的知識範圍！建議您使用我們的「診所搜尋」去詢問專業的諮詢師喔！';
         
         setMessages(prev => [...prev, { id: crypto.randomUUID(), sender: 'ai', text: reply }]);
      }
    }, 600);
  };

  return (
    <div className="max-w-3xl mx-auto md:px-4 py-0 md:py-8 h-[calc(100vh-64px)] md:h-[80vh] flex flex-col">
      <div className="bg-white border rounded-none md:rounded-xl shadow-sm flex flex-col h-full overflow-hidden">
        
        {/* Header */}
        <div className="border-b px-6 py-4 bg-indigo-50 flex items-center">
          <div className="w-10 h-10 bg-indigo-200 rounded-full flex items-center justify-center text-xl mr-3">✨</div>
          <div>
            <h1 className="font-bold text-gray-900">個人 AI 助手</h1>
            <p className="text-xs text-indigo-600">非真實諮詢，僅提供基礎醫美資訊參考</p>
          </div>
        </div>

        {/* Message Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 flex flex-col gap-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[80%] rounded-2xl px-4 py-3 whitespace-pre-wrap ${
                  m.sender === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-sm' 
                    : 'bg-white border text-gray-800 rounded-tl-sm shadow-sm'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions Area */}
        {messages.length < 5 && (
          <div className="px-4 pb-2 bg-gray-50 overflow-x-auto whitespace-nowrap hidden-scrollbar">
            <div className="flex gap-2 pb-2">
              {suggestedQuestions.map(q => (
                <button
                  key={q.id}
                  onClick={() => handleSend(q.text)}
                  className="px-3 py-1.5 bg-white border rounded-full text-xs text-indigo-600 hover:bg-indigo-50 flex-shrink-0"
                >
                  {q.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="border-t p-4 bg-white">
          <p className="text-[10px] text-gray-400 mb-2 text-center">
             ⚠️ 免責聲明：AI 對話內容僅供參考，不構成任何醫療建議或診斷，實際狀況請由專業醫師親自評估。
          </p>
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
