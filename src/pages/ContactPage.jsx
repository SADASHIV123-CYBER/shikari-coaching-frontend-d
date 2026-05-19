import React from 'react';
import { Navbar, Footer, FloatingActions, BottomBar, LoginModal, useReveal, wpLink } from '@components/sections.jsx';
import { DEFAULT_CTA } from '../lib/constants';
import { Icon } from '../lib/icons.jsx';

export default function ContactPage() {
  const [login, setLogin] = React.useState(null);
  useReveal();
  return (
    <>
      <Navbar onOpenAdmin={setLogin} />
      <main className="page-main">
        <section className="wrap py-16 md:py-24">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card p-8">
              <span className="eyebrow">संपर्क</span>
              <h1 className="h-section mt-3">थेट संपर्क साधा</h1>
              <p className="lead mt-4">प्रवेश, demo lecture, batch आणि fee संदर्भात आम्ही WhatsApp, कॉल आणि प्रत्यक्ष भेटीद्वारे मदत करतो.</p>
              <div className="mt-6 grid gap-3">
                <a className="btn btn-wp" href={wpLink()} target="_blank" rel="noreferrer"><Icon id="wp" /> WhatsApp</a>
                <a className="btn btn-ghost" href={`tel:${DEFAULT_CTA.phone}`}><Icon id="phone" /> {DEFAULT_CTA.phone}</a>
              </div>
            </div>
            <div className="card p-8">
              <h2 className="font-serif text-3xl text-[var(--maroon)]">पत्ता</h2>
              <p className="mt-4 text-[var(--ink-2)]">{DEFAULT_CTA.addressLine1}<br />{DEFAULT_CTA.addressLine2}</p>
              <a className="mt-6 inline-flex items-center gap-2 text-[var(--maroon)] font-medium" href="https://www.google.com/maps/search/?api=1&query=Ganesh+Peth+Ganpati+Mandir+Vasmatnagar" target="_blank" rel="noreferrer">
                <Icon id="arrow" /> Map वर पाहा
              </a>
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