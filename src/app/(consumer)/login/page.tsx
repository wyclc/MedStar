'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createConsumerSession } from '@/lib/demo-session';
import { APP_NAME } from '@/lib/constants';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextTarget = searchParams.get('next') || '/';
  
  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^09\d{8}$/.test(phone)) {
      setError('請輸入有效的台灣手機號碼 (09xxxxxxxx)');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '123456') {
      setError('驗證碼錯誤，測試版請輸入 123456');
      return;
    }
    if (!agreed) {
      setError('請同意使用者條款與隱私權政策');
      return;
    }
    setError('');
    createConsumerSession(phone);
    window.location.href = nextTarget;
  };

  return (
    <div className="bg-white border rounded-xl p-6 shadow-sm">
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm font-medium">
          {error}
        </div>
      )}

      {step === 1 ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">手機號碼</label>
            <input
              type="tel"
              placeholder="0912345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={10}
              required
              className="w-full border-gray-300 border rounded-lg px-4 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-medium py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            發送驗證碼
          </button>
        </form>
      ) : (
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">驗證碼 (Demo: 123456)</label>
            <input
              type="text"
              placeholder="請輸入 6 位數驗證碼"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              required
              className="w-full border-gray-300 border rounded-lg px-4 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div className="flex items-start">
            <input
              type="checkbox"
              id="agree"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 mr-2"
            />
            <label htmlFor="agree" className="text-sm text-gray-600">
              我同意接受 MedStar 的<a href="/terms" className="text-indigo-600 hover:underline">服務條款</a>與<a href="/privacy" className="text-indigo-600 hover:underline">隱私權政策</a>
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-medium py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
            disabled={!agreed || otp.length < 6}
          >
            登入
          </button>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="w-full text-indigo-600 py-2 hover:bg-indigo-50 rounded-lg text-sm transition"
          >
            修改手機號碼
          </button>
        </form>
      )}
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">登入 {APP_NAME}</h1>
        <p className="text-gray-500 text-sm">請使用手機號碼進行登入或註冊</p>
      </div>

      <Suspense fallback={<div className="p-6 text-center">載入中...</div>}>
        <LoginForm />
      </Suspense>

      <div className="mt-8 text-center text-xs text-gray-400">
        <p>※ 這是 Prototype 測試版，手機不會收到真實簡訊</p>
        <p>※ 請直接輸入 &apos;123456&apos; 作為 OTP 驗證碼</p>
      </div>
    </div>
  );
}
