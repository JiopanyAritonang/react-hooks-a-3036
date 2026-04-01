'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Game1 from '../../components/Game1';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const isLogin = localStorage.getItem('isLogin');
    if (!isLogin) {
      router.push('/auth/login');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLogin');
    router.push('/auth/login');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">

      {/* LOGOUT TENGAH */}
      <div className="w-full flex justify-center">
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <h1 className="text-2xl font-bold">Selamat Datang</h1>

      <Game1 />

    </div>
  );
}