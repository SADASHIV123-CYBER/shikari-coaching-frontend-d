import React from 'react';
import {
  Announcements,
  Navbar,
  Hero,
  TrustStrip,
  Courses,
  WhyChoose,
  AboutSnippet,
  Faculty,
  StudentProcess,
  ParentTrust,
  Stories,
  Gallery,
  FAQ,
  Enquiry,
  Footer,
  FloatingActions,
  BottomBar,
  LoginModal,
  useReveal,
} from '@components/sections.jsx';

export default function HomePage() {
  const [login, setLogin] = React.useState(null);
  useReveal();

  return (
    <>
      <Announcements />
      <Navbar onOpenAdmin={setLogin} />
      <main className="page-main">
        <Hero />
        <TrustStrip />
        <Courses />
        <WhyChoose />
        <AboutSnippet />
        <StudentProcess />
        <ParentTrust />
        <Faculty />
        <Stories />
        <Gallery />
        <FAQ />
        <Enquiry />
      </main>
      <Footer onAdminLogin={() => setLogin('admin')} onStudentLogin={() => setLogin('student')} />
      <FloatingActions />
      <BottomBar />
      <LoginModal mode={login} onClose={() => setLogin(null)} onAdminEnter={() => setLogin(null)} />
    </>
  );
}