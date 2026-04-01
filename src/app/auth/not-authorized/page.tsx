'use client';

import { useRouter } from 'next/navigation';

export default function NotAuthorized() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-xl font-bold text-red-500">
        ❌ Anda belum login
      </h1>

      <button
        onClick={() => router.push('/auth/login')}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Ke Login
      </button>
    </div>
  );
}