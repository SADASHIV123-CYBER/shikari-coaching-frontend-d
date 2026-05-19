import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { saveSession } from '../lib/auth';
import { Navbar, Footer, FloatingActions, BottomBar } from '@components/sections.jsx';
import { Icon } from '../lib/icons.jsx';

const schema = z.object({
  identifier: z.string().min(2, 'ID आवश्यक आहे'),
  password: z.string().min(4, 'पासवर्ड आवश्यक आहे'),
  roleHint: z.enum(['student', 'admin']),
});

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const [mode, setMode] = React.useState('student');
  const [error, setError] = React.useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { identifier: '', password: '', roleHint: 'student' },
  });

  const onSubmit = async (values) => {
    setError('');
    try {
      const { data } = await api.post('/auth/login', values);
      login(data.data.token, data.data.user);
      saveSession(data.data.token, data.data.user);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || 'लॉगिन अयशस्वी');
    }
  };

  return (
    <>
      <Navbar />
      <main className="page-main">
        <section className="wrap py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div className="card p-8">
              <span className="eyebrow">लॉगिन</span>
              <h1 className="h-section mt-3">पोर्टलमध्ये प्रवेश</h1>
              <p className="lead mt-4">विद्यार्थी आणि प्रशासनासाठी स्वतंत्र सुरक्षित प्रवेश. role निवडा आणि पुढे जा.</p>
              <div className="mt-6 flex gap-2">
                <button className={`btn btn-sm ${mode === 'student' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setMode('student')}>Student</button>
                <button className={`btn btn-sm ${mode === 'admin' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setMode('admin')}>Admin</button>
              </div>
            </div>
            <form className="card p-8" onSubmit={handleSubmit((v) => onSubmit({ ...v, roleHint: mode }))}>
              <div className="login-body !p-0 !bg-transparent">
                <label className="login-field">
                  <span>{mode === 'admin' ? 'Admin ID / Email' : 'विद्यार्थी ID / मोबाईल'}</span>
                  {/* <input {...register('identifier')} placeholder={mode === 'admin' ? 'admin@shikari.com' : 'SCC2026 किंवा १० अंकी मोबाईल'} /> */}

                  <input
                  {...register('identifier')}
                  placeholder={mode === 'admin' ? 'admin@shikari.local' : 'SCC2026001 किंवा 9000000000'}
                />

                
                  {errors.identifier && <span className="tiny text-red-700">{errors.identifier.message}</span>}
                </label>
                <label className="login-field mt-3">
                  <span>पासवर्ड</span>
                  <input type="password" {...register('password')} placeholder="••••••••" />
                  {errors.password && <span className="tiny text-red-700">{errors.password.message}</span>}
                </label>
                {error && <div className="mt-3 rounded-2xl bg-red-50 p-3 text-sm text-red-700">{error}</div>}
                <button disabled={isSubmitting} className="btn btn-primary mt-5 w-full" type="submit">
                  <Icon id="dashboard" /> {isSubmitting ? 'पाठवत आहे...' : 'लॉगिन करा'}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
      <BottomBar />
    </>
  );
}