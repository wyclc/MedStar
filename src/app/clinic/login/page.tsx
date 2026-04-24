'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { createClinicSession } from '@/lib/demo-session';
import { demoCredentials } from '@/mocks/scenarios/demo-credentials';

function ClinicLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextTarget = searchParams.get('next') || '/clinic';

  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const match = demoCredentials.find(
      c => c.account === account && c.password === password
    );

    if (match) {
      setError('');
      createClinicSession(match.clinicId, match.clinicName);
      window.location.href = nextTarget;
      } else {
      setError('帳號或密碼錯誤。Hint: clinic001 / demo1234');
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm font-medium">
          {error}
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">診所管理帳號</label>
        <input
          type="text"
          value={account}
          onChange={(e) => setAccount(e.target.value)}
          placeholder="clinic001"
          required
          className="w-full border-gray-300 border rounded-lg px-4 py-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">密碼</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="demo1234"
          required
          className="w-full border-gray-300 border rounded-lg px-4 py-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-indigo-600 text-white font-medium py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        登入後台
      </button>
    </form>
  );
}

export default function ClinicLoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 border-b pb-4">
          👨‍⚕️ 診所管理中樞
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <Suspense fallback={<div>載入中...</div>}>
            <ClinicLoginForm />
          </Suspense>

          <div className="mt-6 border-t pt-4 text-sm text-gray-500 text-center">
            這是一個給診所管理營運的示範前台。<br />
            任何登入後所作的變更都會即時反映至前端消費者頁面。
          </div>
          
          <div className="mt-4 text-center">
            <a href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition">
              &larr; 返回 MedStar 首頁
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
