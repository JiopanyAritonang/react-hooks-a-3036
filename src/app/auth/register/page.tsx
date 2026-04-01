'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthFormWrapper from '../../../components/AuthFormWrapper';
import SocialAuth from '../../../components/SocialAuth';
import { toast } from 'react-toastify';

type RegisterFormData = {
  username: string;
  email: string;
  nomorTelp: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterPage() {
  const router = useRouter();
  const { register, handleSubmit, watch } = useForm<RegisterFormData>();

  const [captcha, setCaptcha] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [strength, setStrength] = useState(0);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const password = watch('password') || '';

  const generateCaptcha = () =>
    Math.random().toString(36).substring(2, 8);

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  // 🔥 PASSWORD STRENGTH
  useEffect(() => {
    const val =
      (password.length > 7 ? 25 : 0) +
      (/[A-Z]/.test(password) ? 25 : 0) +
      (/[0-9]/.test(password) ? 25 : 0) +
      (/[^A-Za-z0-9]/.test(password) ? 25 : 0);

    setStrength(val);
  }, [password]);

  const onSubmit = (data: RegisterFormData) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Password tidak sama', { position: 'top-right' });
      return;
    }

    if (captchaInput !== captcha) {
      toast.error('Captcha salah', { position: 'top-right' });
      return;
    }

    toast.success('Register Berhasil!', { position: 'top-right' });

    setTimeout(() => {
      router.push('/auth/login');
    }, 1000);
  };

  return (
    <AuthFormWrapper title="Register">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 w-full">

        {/* USERNAME */}
        <div>
          <label className="text-sm">Username (max 8 karakter)</label>
          <input {...register('username')} placeholder="Masukkan username"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300" />
        </div>

        {/* EMAIL */}
        <div>
          <label className="text-sm">Email</label>
          <input {...register('email')} placeholder="Masukkan email"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300" />
        </div>

        {/* NOMOR */}
        <div>
          <label className="text-sm">Nomor Telepon</label>
          <input {...register('nomorTelp')} placeholder="Masukkan nomor telepon"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300" />
        </div>

        {/* PASSWORD */}
        <div>
          <label className="text-sm">Password</label>

          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              {...register('password')}
              placeholder="Masukkan password"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300"
            />

            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-2.5 cursor-pointer"
            >
              👁️
            </span>
          </div>

          {/* 🔥 HANYA MUNCUL KALAU ADA INPUT */}
          {password.length > 0 && (
            <>
              <div className="w-full bg-gray-200 h-2 rounded mt-2">
                <div
                  className={`h-2 rounded ${
                    strength < 50
                      ? 'bg-red-500'
                      : strength < 75
                      ? 'bg-yellow-400'
                      : 'bg-green-500'
                  }`}
                  style={{ width: `${strength}%` }}
                />
              </div>

              <p className="text-sm text-gray-600 mt-1">
                Strength: {strength}%
              </p>
            </>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <label className="text-sm">Konfirmasi Password</label>

          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              {...register('confirmPassword')}
              placeholder="Masukkan ulang password"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300"
            />

            <span
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-2.5 cursor-pointer"
            >
              👁️
            </span>
          </div>
        </div>

        {/* CAPTCHA */}
        <div>
          <div className="flex items-center gap-2">
            <span>Captcha:</span>
            <span className="bg-gray-200 px-3 py-1 rounded font-bold">
              {captcha}
            </span>
            <button type="button" onClick={() => setCaptcha(generateCaptcha())}>
              🔄
            </button>
          </div>

          <input
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            placeholder="Masukkan captcha"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 mt-2"
          />
        </div>

        {/* BUTTON */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg">
          Register
        </button>

        <SocialAuth />

        <p className="text-center text-sm">
          Sudah punya akun?{' '}
          <Link href="/auth/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>

      </form>
    </AuthFormWrapper>
  );
}