import React from 'react';
import { Navbar, Footer, FloatingActions, BottomBar, AboutSnippet, WhyChoose, Faculty, LoginModal, useReveal } from '@components/sections.jsx';

export default function AboutPage() {
  const [login, setLogin] = React.useState(null);
  useReveal();
  return (
    <>
      <Navbar onOpenAdmin={setLogin} />
      <main className="page-main">
        <AboutSnippet />
        <WhyChoose />
        <Faculty />
      </main>
      <Footer onAdminLogin={() => setLogin('admin')} onStudentLogin={() => setLogin('student')} />
      <FloatingActions />
      <BottomBar />
      <LoginModal mode={login} onClose={() => setLogin(null)} onAdminEnter={() => setLogin(null)} />
    </>
  );
}