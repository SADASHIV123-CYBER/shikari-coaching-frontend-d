import React from 'react';
import { Navbar, Footer, FloatingActions, BottomBar, LoginModal, useReveal } from '@components/sections.jsx';
import { Link } from 'react-router-dom';
import { Icon } from '../lib/icons.jsx';

export default function StudentCornerPage() {
  const [login, setLogin] = React.useState(null);
  useReveal();
  return (
    <>
      <Navbar onOpenAdmin={setLogin} />
      <main className="page-main">
        <section className="wrap py-16 md:py-24">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card p-8">
              <span className="eyebrow">Student Corner</span>
              <h1 className="h-section mt-3">विद्यार्थ्यांसाठी एकच केंद्र</h1>
              <p className="lead mt-4">Notes, announcements, fee status आणि study resources एका सुरक्षित पोर्टलमध्ये.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/login" className="btn btn-primary"><Icon id="lock" /> Student Login</Link>
                <Link to="/login" className="btn btn-ghost"><Icon id="arrow" /> Access Notes</Link>
              </div>
            </div>
            <div className="card p-8">
              <h2 className="font-serif text-3xl text-[var(--maroon)]">काय मिळेल?</h2>
              <ul className="mt-4 space-y-3 text-[var(--ink-2)]">
                <li>• सुरक्षित प्रवेश</li>
                <li>• Paid students साठी notes access</li>
                <li>• Announcements आणि class updates</li>
                <li>• Fee status आणि profile details</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer onAdminLogin={() => setLogin('admin')} onStudentLogin={() => setLogin('student')} />
      <FloatingActions />
      <BottomBar />
      <LoginModal mode={login} onClose={() => setLogin(null)} onAdminEnter={() => setLogin(null)} />
    </>
  );
}