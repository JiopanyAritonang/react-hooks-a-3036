'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthFormWrapper from '../../../components/AuthFormWrapper';
import SocialAuth from '../../../components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';

interface LoginFormData {
  email: string;
  password: string;
  captchaInput: string;
  rememberMe?: boolean;
}

interface ErrorObject {
  email?: string;
  password?: string;
  captcha?: string;
}

export default function LoginPage() {
  const router = useRouter();

  const [attempt, setAttempt] = useState(3);
  const [showPassword, setShowPassword] = useState(false);

  const generateCaptcha = () =>
    Math.random().toString(36).substring(2, 8);

  const [captcha, setCaptcha] = useState('');

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    captchaInput: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState<ErrorObject>({});

  // ❗ TANPA VALIDASI DI SINI
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ VALIDASI DI SINI
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (attempt === 0) {
      toast.error('Kesempatan login habis!', { position: 'top-right' });
      return;
    }

    const newErrors: ErrorObject = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email tidak boleh kosong';
    } else if (!/^[0-9]+@gmail\.com$/.test(formData.email)) {
      newErrors.email = 'Format email salah (cth: 1905@gmail.com)';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password tidak boleh kosong';
    } else if (!/^[0-9]+$/.test(formData.password)) {
      newErrors.password = 'Password harus angka';
    }

    if (!formData.captchaInput.trim()) {
      newErrors.captcha = 'Captcha belum diisi';
    } else if (formData.captchaInput !== captcha) {
      newErrors.captcha = 'Captcha salah';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setAttempt((prev) => Math.max(prev - 1, 0));

      toast.error(`Login Gagal! Sisa kesempatan: ${attempt - 1}`, {
        position: 'top-right',
      });

      return;
    }

    toast.success('Login Berhasil!', { position: 'top-right' });

    localStorage.setItem('isLogin', 'true');
    router.push('/home');
  };

  return (
    <AuthFormWrapper title="Login">
      <form onSubmit={handleSubmit} className="space-y-5 w-full">

        <p className="text-center text-sm text-gray-600">
          Sisa kesempatan: {attempt}
        </p>

        {/* EMAIL */}
        <div className="space-y-2">
          <label>Email</label>
          <input
            name="email"
            placeholder="Masukan email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm italic">{errors.email}</p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="space-y-2">
          <label>Password</label>

          <div className="relative">
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Masukan password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-lg border ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              👁️
            </span>
          </div>

          {errors.password && (
            <p className="text-red-500 text-sm italic">{errors.password}</p>
          )}
        </div>

        {/* INGAT SAYA */}
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.rememberMe}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  rememberMe: e.target.checked,
                }))
              }
            />
            Ingat Saya
          </label>

          <Link href="#" className="text-blue-600">
            Forgot Password?
          </Link>
        </div>

        {/* CAPTCHA */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Captcha:</span>

            {captcha && (
              <span className="bg-gray-200 px-3 py-1 rounded font-mono font-bold">
                {captcha}
              </span>
            )}

            <button type="button" onClick={() => setCaptcha(generateCaptcha())}>
              🔄
            </button>
          </div>

          <input
            name="captchaInput"
            placeholder="Masukan captcha"
            value={formData.captchaInput}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.captcha ? 'border-red-500' : 'border-gray-300'
            }`}
          />

          {errors.captcha && (
            <p className="text-red-500 text-sm italic">{errors.captcha}</p>
          )}
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={attempt === 0}
          className={`w-full py-2.5 rounded-lg text-white ${
            attempt === 0
              ? 'bg-gray-400'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          Sign In
        </button>

        {/* RESET */}
        <button
          type="button"
          disabled={attempt > 0}
          onClick={() => {
            setAttempt(3);
            toast.success('Kesempatan direset!', { position: 'top-right' });
          }}
          className={`w-full py-2.5 rounded-lg ${
            attempt === 0
              ? 'bg-green-500 text-white'
              : 'bg-gray-300'
          }`}
        >
          Reset Kesempatan
        </button>

        <SocialAuth />

        <p className="text-center text-sm">
          Tidak punya akun?{' '}
          <Link href="/auth/register" className="text-blue-600 font-semibold">
            Daftar
          </Link>
        </p>

      </form>
    </AuthFormWrapper>
  );
}