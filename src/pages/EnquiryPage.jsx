import React from 'react';
import { Navbar, Footer, FloatingActions, BottomBar, Enquiry, LoginModal, useReveal } from '@components/sections.jsx';

export default function EnquiryPage() {
  const [login, setLogin] = React.useState(null);
  useReveal();
  return (
    <>
      <Navbar onOpenAdmin={setLogin} />
      <main className="page-main">
        <Enquiry />
      </main>
      <Footer onAdminLogin={() => setLogin('admin')} onStudentLogin={() => setLogin('student')} />
      <FloatingActions />
      <BottomBar />
      <LoginModal mode={login} onClose={() => setLogin(null)} onAdminEnter={() => setLogin(null)} />
    </>
  );
}