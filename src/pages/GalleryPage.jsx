import React from 'react';
import { Navbar, Footer, FloatingActions, BottomBar, Gallery, LoginModal, useReveal } from '@components/sections.jsx';

export default function GalleryPage() {
  const [login, setLogin] = React.useState(null);
  useReveal();
  return (
    <>
      <Navbar onOpenAdmin={setLogin} />
      <main className="page-main">
        <Gallery />
      </main>
      <Footer onAdminLogin={() => setLogin('admin')} onStudentLogin={() => setLogin('student')} />
      <FloatingActions />
      <BottomBar />
      <LoginModal mode={login} onClose={() => setLogin(null)} onAdminEnter={() => setLogin(null)} />
    </>
  );
}