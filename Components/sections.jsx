import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Icon } from '../src/lib/icons.jsx';
import { SITE, DEFAULT_CTA } from '../src/lib/constants.js';
import { HOME_COPY } from '../src/data/content.js';

import logo from '../assets/logo.png'

const GoldDivider = ({ width = 80 }) => (
  <svg width={width} height="14" viewBox="0 0 80 14" aria-hidden="true">
    <g stroke="var(--gold)" strokeWidth="1" fill="none">
      <line x1="0" y1="7" x2="28" y2="7" />
      <line x1="52" y1="7" x2="80" y2="7" />
      <circle cx="40" cy="7" r="3" fill="var(--gold)" stroke="none" />
      <circle cx="40" cy="7" r="6" />
    </g>
  </svg>
);

export const wpLink = (msg) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg || SITE.defaultWhatsappMessage)}`;

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const FloatItem = ({ children, className = '', delay = 0 }) => (
  <motion.div
    className={className}
    animate={{ y: [0, -8, 0] }}
    transition={{ duration: 5, repeat: Infinity, delay, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
);

export const Announcements = ({ items = HOME_COPY.announcements }) => {
  const all = [...items, ...items];
  return (
    <div className="ann-strip" role="status" aria-live="polite">
      <div className="ann-track">
        {all.map((t, i) => (
          <span key={i}>
            <span className="ann-dot" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

// export const Navbar = ({ onOpenAdmin }) => {
//   const [open, setOpen] = useState(false);
//   const links = [
//     { href: '/courses', label: 'अभ्यासक्रम' },
//     { href: '/about', label: 'आमच्याबद्दल' },
//     { href: '/faculty', label: 'मार्गदर्शक' },
//     { href: '/stories', label: 'यशोगाथा' },
//     { href: '/gallery', label: 'गॅलरी' },
//     { href: '/contact', label: 'संपर्क' },
//   ];

//   return (
//     <header className="sticky-nav">
//       <div className="wrap nav-row">
//         <Link to="/" className="brand" aria-label={SITE.name}>
//           <span className="brand-mark">
//             <img src={logo} alt="Shikari Coaching Classes logo" />
//           </span>
//           <span className="brand-text">
//             <strong>{SITE.shortName}</strong>
//             <em>Coaching Classes</em>
//           </span>
//         </Link>

//         <nav className="nav-links" aria-label="Primary">
//           {links.map((l) => (
//             <a key={l.href} href={l.href}>{l.label}</a>
//           ))}
//         </nav>

//         <div className="nav-cta">
//           <a href="#login" className="nav-login" onClick={(e) => { e.preventDefault(); onOpenAdmin?.('login'); }}>
//             <Icon id="lock" /> Login
//           </a>
//           <a href="/enquiry" className="btn btn-primary btn-sm">प्रवेश सुरू <Icon id="arrow" /></a>
//         </div>

//         <button className="nav-burger" aria-label="मेनू उघडा" onClick={() => setOpen(true)}>
//           <Icon id="menu" />
//         </button>
//       </div>

//       {open && (
//         <div className="nav-sheet" role="dialog" aria-modal="true">
//           <div className="nav-sheet-card">
//             <div className="nav-sheet-head">
//               <span className="brand-text"><strong>{SITE.shortName}</strong><em>Coaching Classes</em></span>
//               <button className="nav-x" onClick={() => setOpen(false)} aria-label="बंद करा"><Icon id="close" /></button>
//             </div>
//             <div className="nav-sheet-links">
//               {links.map((l) => (
//                 <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
//                   {l.label}<Icon id="arrow" />
//                 </a>
//               ))}
//             </div>
//             <div className="nav-sheet-foot">
//               <a href={wpLink()} className="btn btn-wp" target="_blank" rel="noreferrer">
//                 <Icon id="wp" /> WhatsApp वर बोला
//               </a>
//               <a href={`tel:${DEFAULT_CTA.phone}`} className="btn btn-ghost">
//                 <Icon id="phone" /> {DEFAULT_CTA.phone}
//               </a>
//               <div className="nav-sheet-login">
//                 <a href="/student-login" onClick={() => setOpen(false)}><Icon id="user" /> विद्यार्थी लॉगिन</a>
//                 <a href="/admin-login" onClick={(e) => { e.preventDefault(); setOpen(false); onOpenAdmin?.('admin'); }}>
//                   <Icon id="lock" /> प्रशासन लॉगिन
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };





// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';

export const Navbar = ({ onOpenAdmin }) => {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/courses', label: 'अभ्यासक्रम' },
    { href: '/about', label: 'आमच्याबद्दल' },
    { href: '/faculty', label: 'मार्गदर्शक' },
    { href: '/stories', label: 'यशोगाथा' },
    { href: '/gallery', label: 'गॅलरी' },
    { href: '/contact', label: 'संपर्क' },
  ];

  return (
    <>
      <header
        className="sticky-nav"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 999,
          background: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div
          className="wrap nav-row"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '78px',
            gap: '20px',
          }}
        >
          {/* LOGO */}
          <Link
            to="/"
            className="brand"
            aria-label={SITE.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              textDecoration: 'none',
            }}
          >
            <span
              className="brand-mark"
              style={{
                width: '54px',
                height: '54px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={logo}
                alt="Shikari Coaching Classes logo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            </span>

            <span
              className="brand-text"
              style={{
                display: 'flex',
                flexDirection: 'column',
                lineHeight: 1.1,
              }}
            >
              <strong style={{ fontSize: '18px', color: '#7A1E1E' }}>
                {SITE.shortName}
              </strong>

              <em
                style={{
                  fontSize: '12px',
                  color: '#666',
                  fontStyle: 'normal',
                }}
              >
                Coaching Classes
              </em>
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav
            className="nav-links"
            aria-label="Primary"
            style={{
              display: window.innerWidth > 900 ? 'flex' : 'none',
              gap: '24px',
              alignItems: 'center',
            }}
          >
            {links.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                style={{
                  textDecoration: 'none',
                  color: '#222',
                  fontWeight: '500',
                }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* RIGHT SIDE */}
          <div
            className="nav-cta"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <Link
              to="/enquiry"
              className="btn btn-primary btn-sm"
              style={{
                display: window.innerWidth > 900 ? 'flex' : 'none',
              }}
            >
              प्रवेश सुरू <Icon id="arrow" />
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              className="nav-burger"
              aria-label="मेनू उघडा"
              onClick={() => setOpen(true)}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                border: 'none',
                background: '#7A1E1E',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Icon id="menu" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {open && (
        <div
          className="nav-sheet"
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            backdropFilter: 'blur(5px)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <div
            className="nav-sheet-card"
            style={{
              width: '85%',
              maxWidth: '360px',
              height: '100%',
              background: '#fff',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
            }}
          >
            {/* TOP */}
            <div
              className="nav-sheet-head"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '30px',
              }}
            >
              <span className="brand-text">
                <strong
                  style={{
                    display: 'block',
                    color: '#7A1E1E',
                    fontSize: '20px',
                  }}
                >
                  {SITE.shortName}
                </strong>

                <em
                  style={{
                    color: '#777',
                    fontStyle: 'normal',
                    fontSize: '13px',
                  }}
                >
                  Coaching Classes
                </em>
              </span>

              <button
                className="nav-x"
                onClick={() => setOpen(false)}
                aria-label="बंद करा"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#f3f3f3',
                  cursor: 'pointer',
                }}
              >
                <Icon id="close" />
              </button>
            </div>

            {/* LINKS */}
            <div
              className="nav-sheet-links"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {links.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  onClick={() => setOpen(false)}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '14px',
                    background: '#fafafa',
                    textDecoration: 'none',
                    color: '#222',
                    fontWeight: '600',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  {l.label}
                  <Icon id="arrow" />
                </Link>
              ))}
            </div>

            {/* FOOTER */}
            <div
              className="nav-sheet-foot"
              style={{
                marginTop: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <a
                href={wpLink()}
                className="btn btn-wp"
                target="_blank"
                rel="noreferrer"
              >
                <Icon id="wp" /> WhatsApp वर बोला
              </a>

              <a
                href={`tel:${DEFAULT_CTA.phone}`}
                className="btn btn-ghost"
              >
                <Icon id="phone" /> {DEFAULT_CTA.phone}
              </a>

              <Link
                to="/student-login"
                onClick={() => setOpen(false)}
                className="btn btn-primary"
              >
                <Icon id="user" /> विद्यार्थी लॉगिन
              </Link>

              <button
                onClick={() => {
                  setOpen(false);
                  onOpenAdmin?.('admin');
                }}
                className="btn btn-ghost"
              >
                <Icon id="lock" /> प्रशासन लॉगिन
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};







export const Hero = ({ headline = HOME_COPY.heroHeadline, supportingLine = HOME_COPY.heroSupporting }) => (
  <section id="top" className="hero">
    <div className="wrap hero-grid">
      <div className="hero-left">
        <div className="hero-eyebrow">
          <Icon id="key" /> <span>Key to Success • वसमतनगर</span>
        </div>
        <h1 className="h-display hero-title">{headline}</h1>
        <p className="hero-sub lead">{supportingLine}</p>
        <div className="hero-cta">
          <a href={wpLink(DEFAULT_CTA.defaultWhatsappMessage)} className="btn btn-primary" target="_blank" rel="noreferrer">
            <Icon id="wp" /> प्रवेशासाठी संपर्क
          </a>
          <a href="/courses" className="btn btn-ghost">
            अभ्यासक्रम पहा <Icon id="arrow" />
          </a>
        </div>

        <div className="hero-trust">
          <div className="hero-trust-item"><Icon id="shield" /><span>विश्वासार्ह शिकवणी</span></div>
          <div className="hero-trust-item"><Icon id="user" /><span>वैयक्तिक मार्गदर्शन</span></div>
          <div className="hero-trust-item"><Icon id="book" /><span>सखोल अभ्यासक्रम</span></div>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-burst" aria-hidden="true">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}>
            <Sunburst size={520} rays={36} opacity={0.18} />
          </motion.div>
        </div>

        <div className="hero-card">
          <div className="hero-card-frame">
            <div className="hero-photo">
              <div className="photo-stage">
                <Icon id="atom" className="photo-bg ic-1" />
                <Icon id="dna" className="photo-bg ic-2" />
                <Icon id="flask" className="photo-bg ic-3" />
                <div className="photo-center">
                  <img src={logo} alt="Shikari Coaching Classes" />
                </div>
              </div>
              <div className="photo-tag">
                <span className="photo-tag-line">— वसमतनगर —</span>
                <strong>{SITE.name}</strong>
                <span className="photo-tag-sub">विज्ञान • जीवशास्त्र • स्पर्धा परीक्षा</span>
              </div>
            </div>
          </div>

          <div className="hero-side-cards">
            <FloatItem className="hero-side hero-side-1" delay={0}>
              <Icon id="leaf" />
              <div>
                <small>अनुभवी</small>
                <b>मार्गदर्शक</b>
              </div>
            </FloatItem>
            <FloatItem className="hero-side hero-side-2" delay={1.2}>
              <Icon id="target" />
              <div>
                <small>NEET • CET</small>
                <b>विशेष तयारी</b>
              </div>
            </FloatItem>
          </div>
        </div>
      </div>
    </div>
  </section>
);

function Sunburst({ size = 220, color = 'var(--gold)', rays = 28, opacity = 0.5 }) {
  const arr = Array.from({ length: rays });
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity, color }} aria-hidden="true">
      <g fill="currentColor">
        {arr.map((_, i) => {
          const a = (i / rays) * 360;
          return (
            <polygon
              key={i}
              points="49.2,18 50,4 50.8,18"
              transform={`rotate(${a} 50 50)`}
            />
          );
        })}
      </g>
    </svg>
  );
}

export const TrustStrip = () => (
  <section className="tight trust-strip">
    <div className="wrap">
      <div className="trust-grid">
        {[
          { ic: 'shield', t: 'वर्षानुवर्षांचा\nअध्यापन अनुभव', s: 'स्थिर, सिद्ध पद्धत' },
          { ic: 'user', t: 'विद्यार्थीकेंद्रित\nवैयक्तिक लक्ष', s: 'प्रत्येकाची प्रगती' },
          { ic: 'book', t: 'सखोल विज्ञान\nव जीवशास्त्र', s: 'संकल्पनेपासून सराव' },
          { ic: 'target', t: 'स्पर्धा परीक्षांची\nनेमकी तयारी', s: 'MHT-CET, NEET' },
        ].map((x, i) => (
          <div key={i} className="trust-item reveal">
            <span className="trust-ic"><Icon id={x.ic} /></span>
            <div>
              <strong>{x.t.split('\n').map((l, j) => <span key={j}>{l}<br/></span>)}</strong>
              <span className="muted tiny">{x.s}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Courses = ({ courses = HOME_COPY.courses }) => (
  <section id="courses" className="courses-sec">
    <div className="wrap">
      <header className="sec-head">
        <span className="eyebrow">अभ्यासक्रम</span>
        <h2 className="h-section">वर्गानुसार आणि स्वप्नानुसार<br/><em style={{fontStyle:'italic', color:'var(--saffron-deep)'}}>नेमकी तयारी</em></h2>
        <p className="lead muted">
          ८वी पासून १२वीपर्यंत आणि त्यापुढे MHT‑CET, NEET — प्रत्येक टप्प्यासाठी स्पष्ट अभ्यासक्रम, मोजकी batch‑संख्या आणि वैयक्तिक मार्गदर्शन.
        </p>
      </header>

      <div className="courses-grid">
        {courses.map((c, i) => (
          <motion.article
            key={i}
            className={`course-card reveal ${c.featured ? 'is-featured' : ''}`}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <div className="course-top">
              <span className="course-ic" style={{ color: c.accent }}>
                <Icon id={c.icon} />
              </span>
              <span className="course-tag">{c.tag}</span>
            </div>
            <h3 className="course-title">{c.title}</h3>
            <p className="course-desc">{c.desc}</p>
            <ul className="course-bullets">
              {c.bullets.map((b, j) => (
                <li key={j}><Icon id="check" /> {b}</li>
              ))}
            </ul>
            <a href={wpLink(`${c.title} बद्दल माहिती हवी आहे.`)} className="course-link" target="_blank" rel="noreferrer">
              माहिती मिळवा <Icon id="arrow" />
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export const WhyChoose = ({ items = HOME_COPY.why }) => (
  <section id="why" className="why-sec">
    <div className="why-bg" aria-hidden="true">
      <div className="why-burst">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}>
          <Sunburst size={620} rays={42} color="var(--gold)" opacity={0.12} />
        </motion.div>
      </div>
    </div>
    <div className="wrap">
      <header className="sec-head sec-head-light">
        <span className="eyebrow" style={{ color: 'var(--gold-soft)' }}>का निवडावे आम्हाला</span>
        <h2 className="h-section" style={{ color: 'var(--ivory)' }}>
          फक्त शिकवणी नाही —<br/>
          <em style={{ fontStyle: 'italic', color: 'var(--gold-soft)' }}>विद्यार्थ्याची घडण</em>
        </h2>
        <p className="lead" style={{ color: 'rgba(255,248,238,.78)' }}>
          Shikari चं नाव वसमतनगरात विश्वासाने घेतलं जातं, कारण इथे प्रत्येक मूल हे केवळ एक नाव नसून — एक जबाबदारी आहे.
        </p>
      </header>

      <div className="why-grid">
        {items.map((x, i) => (
          <motion.div
            key={i}
            className="why-item reveal"
            whileHover={{ y: -2 }}
          >
            <span className="why-ic"><Icon id={x.icon} /></span>
            <div>
              <h4>{x.title}</h4>
              <p>{x.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const AboutSnippet = () => (
  <section id="about" className="about-sec">
    <div className="wrap about-grid">
      <div className="about-left reveal">
        <div className="about-photo">





          {/* <div className="photo-stage alt">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}>
              <Sunburst size={360} rays={28} color="var(--saffron)" opacity={0.16} />
            </motion.div>
            <div className="photo-center alt">
              <img src="/assets/logo.png" alt="Shikari Coaching Classes" />
            </div>
          </div> */}






          <div className="photo-stage alt">
  {/* Rotating circle only */}
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
    style={{
      position: 'relative',
      width: '360px',
      height: '360px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Sunburst
      size={360}
      rays={28}
      color="var(--saffron)"
      opacity={0.16}
    />
  </motion.div>

  {/* Fixed logo */}
  <div
    className="photo-center alt"
    style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      zIndex: 2,
    }}
  >
    <img
      src={logo}
      alt="Shikari Coaching Classes"
      style={{
        width: '320px',
        height: '320px',
        objectFit: 'contain',
      }}
    />
  </div>
</div>




          <div className="about-photo-strip">
            <span><Icon id="pin" /> वसमतनगर</span>
            <span><Icon id="clock" /> सकाळ • संध्याकाळ बॅच</span>
          </div>
        </div>
      </div>

      <div className="about-right">
        <span className="eyebrow">आमच्याबद्दल</span>
        <h2 className="h-section">
          “शिकवण्यासाठी जागा अनेक —<br/>
          <em style={{ fontStyle: 'italic', color: 'var(--saffron-deep)' }}>घडवण्यासाठी एक.”</em>
        </h2>
        <p className="lead">
          Shikari Coaching Classes ही केवळ एक coaching नाही — ही एक शिस्तबद्ध तयारीची शाळा आहे.
          इथे विज्ञानाचा अभ्यास संकल्पनेपासून सुरू होतो आणि स्पर्धा परीक्षेच्या सरावात पोहोचतो.
        </p>
        <p>
          प्रत्येक विद्यार्थ्याची क्षमता वेगळी आहे — म्हणूनच आमचा approach <strong>mass नाही, personal आहे.</strong>
          छोटी बॅच, नियमित feedback आणि पालकांशी मोकळा संवाद — हीच आमची पद्धत.
        </p>

        <div className="about-stats">
          <div><strong>विज्ञान</strong><span>व जीवशास्त्र विशेषज्ञता</span></div>
          <div><strong>लहान</strong><span>बॅच‑साईझ</span></div>
          <div><strong>पारदर्शक</strong><span>parent संवाद</span></div>
        </div>

        <a href={wpLink('मला Shikari Coaching बद्दल अधिक जाणून घ्यायचं आहे.')} className="btn btn-ghost" target="_blank" rel="noreferrer">
          आमच्याशी बोला <Icon id="arrow" />
        </a>
      </div>
    </div>
  </section>
);

export const Faculty = ({ faculty = HOME_COPY.faculty }) => (
  <section id="faculty" className="faculty-sec">
    <div className="wrap">
      <header className="sec-head center">
        <span className="eyebrow" style={{ justifyContent: 'center' }}>अनुभवी मार्गदर्शक</span>
        <h2 className="h-section">
          विद्यार्थीकेंद्रित अध्यापन —<br/>
          <em style={{ fontStyle: 'italic', color: 'var(--saffron-deep)' }}>सोप्या पद्धतीने स्पष्टता</em>
        </h2>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}>
          <GoldDivider />
        </div>
      </header>

      <div className="faculty-grid">
        {faculty.map((f, i) => (
          <motion.article key={i} className="faculty-card reveal" whileHover={{ y: -4 }}>
            <div className="faculty-photo" style={{ background: `radial-gradient(circle at 30% 30%, ${f.color}22, transparent 60%)` }}>
              <div className="faculty-circle" style={{ borderColor: f.color }}>
                <span style={{ color: f.color }}>{f.initials}</span>
              </div>
              <span className="faculty-exp"><Icon id="shield" /> {f.exp}</span>
            </div>
            <h3 className="faculty-name">{f.name}</h3>
            <p className="faculty-role">{f.role}</p>
            <div className="faculty-tags">
              {f.subjects.map((s) => <span key={s}>{s}</span>)}
            </div>
            <blockquote className="faculty-quote">{f.quote}</blockquote>
          </motion.article>
        ))}
      </div>

      <p className="center tiny muted" style={{marginTop: 20}}>
        * Faculty नावे प्रदर्शनासाठी placeholder आहेत — actual नाव व छायाचित्र Admin पॅनेलमधून भरता येतील.
      </p>
    </div>
  </section>
);

export const StudentProcess = ({ items = HOME_COPY.process }) => (
  <section className="process-sec">
    <div className="wrap">
      <header className="sec-head center">
        <span className="eyebrow">अभ्यास प्रवास</span>
        <h2 className="h-section">प्रवेशापासून progress report पर्यंतची<br/><em style={{ fontStyle:'italic', color:'var(--maroon)' }}>स्पष्ट प्रक्रिया</em></h2>
      </header>
      <div className="grid g-3">
        {items.map((item, index) => (
          <div key={item} className="card p-5 reveal">
            <div className="flex items-center gap-3">
              <span className="faculty-exp !static !transform-none !left-auto !bottom-auto !translate-x-0">{index + 1}</span>
              <div>
                <div className="font-medium text-[var(--maroon)]">{item}</div>
                <div className="tiny">पुढचा टप्पा अधिक स्पष्ट आणि शांत</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const ParentTrust = () => (
  <section className="parent-trust-sec">
    <div className="wrap">
      <div className="card p-6 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr] items-center">
          <div>
            <span className="eyebrow">पालकांचा विश्वास</span>
            <h2 className="h-section">अभ्यास फक्त marks साठी नाही —<br/><em style={{ fontStyle:'italic', color:'var(--saffron-deep)' }}>स्वभाव घडवण्यासाठी.</em></h2>
            <p className="lead mt-4">
              येथे नियमित feedback, छोट्या test series, आणि शांत संवाद यामुळे पालकांना मुलाची खरी स्थिती वेळोवेळी समजते.
              तयारीमध्ये confidence, consistency आणि शिस्त — हीच आमची खरी ओळख.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              ['वेळेवर update', 'मासिक progress note आणि call support'],
              ['सुरक्षित वातावरण', 'शिस्तबद्ध classroom and calm tone'],
              ['स्पष्ट दिशा', 'बॅच आणि विषयानुसार मार्गदर्शन'],
              ['सतत संपर्क', 'WhatsApp + प्रत्यक्ष भेटीचे पर्याय'],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-2xl bg-[var(--ivory-deep)] p-4">
                <div className="font-medium text-[var(--maroon)]">{title}</div>
                <div className="tiny mt-2">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const Stories = ({ stories = HOME_COPY.stories }) => (
  <section id="stories" className="stories-sec">
    <div className="wrap">
      <header className="sec-head">
        <span className="eyebrow">यशोगाथा</span>
        <h2 className="h-section">अंक नव्हेत —<br/><em style={{ fontStyle: 'italic', color: 'var(--maroon)' }}>अनुभवांची साक्ष.</em></h2>
        <p className="lead muted">
          आम्ही टक्केवारी मोजत नाही — प्रत्येक मुलाची तयारी, त्याची प्रगती, आणि पालकांचा विश्वास — हीच आमची खरी मोजपट्टी.
        </p>
      </header>

      <div className="stories-grid">
        {stories.map((s, i) => (
          <motion.figure key={i} className={`story-card reveal ${i % 2 ? 'alt' : ''}`} whileHover={{ y: -2 }}>
            <span className="quote-mark">“</span>
            <h4>{s.title}</h4>
            <p>{s.body}</p>
            <figcaption>
              <span className="story-avatar"><Icon id="user" /></span>
              <span>{s.by}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  </section>
);

export const Gallery = ({ tiles = HOME_COPY.gallery }) => (
  <section id="gallery" className="gallery-sec">
    <div className="wrap">
      <header className="sec-head row">
        <div>
          <span className="eyebrow">गॅलरी</span>
          <h2 className="h-section">शिक्षणाचे क्षण</h2>
        </div>
        <Link to="/gallery" className="btn btn-ghost btn-sm">सर्व पहा <Icon id="arrow" /></Link>
      </header>

      <div className="gallery-grid">
        {tiles.map((t, i) => (
          <motion.div key={i} className={`gal-tile reveal ${t.span || ''}`} whileHover={{ scale: 1.02 }}>
            <div className="gal-tile-inner" style={{ background: `linear-gradient(135deg, ${t.color}25, ${t.color}05)` }}>
              <Icon id={t.icon} className="gal-ic" style={{ color: t.color }} />
              <div className="gal-tile-overlay">
                <span>{t.label}</span>
                <Icon id="plus" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const FAQ = ({ faqs = HOME_COPY.faqs }) => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="faq-sec">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <span className="eyebrow">शंकासमाधान</span>
          <h2 className="h-section">पालकांचे प्रश्न,<br/><em style={{fontStyle:'italic',color:'var(--saffron-deep)'}}>स्पष्ट उत्तरे.</em></h2>
          <p className="muted">
            उत्तर दिसत नाही? सरळ WhatsApp करा — आम्ही लगेच मार्गदर्शन करू.
          </p>
          <a href={wpLink()} className="btn btn-wp mt-2" target="_blank" rel="noreferrer">
            <Icon id="wp" /> WhatsApp करा
          </a>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={i} open={open === i} onToggle={(e) => e.target.open && setOpen(i)}>
              <summary>
                <span>{f.q}</span>
                <span className="faq-plus"><Icon id="plus" /></span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Enquiry = () => {
  const [form, setForm] = useState({ name: '', phone: '', std: '११वी विज्ञान', msg: '' });
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const text = `नमस्कार,
नाव: ${form.name}
फोन: ${form.phone}
इयत्ता/कोर्स: ${form.std}
संदेश: ${form.msg || '—'}`;
    window.open(wpLink(text), '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <section id="enquiry" className="enq-sec">
      <div className="wrap enq-grid">
        <div className="enq-left">
          <span className="eyebrow" style={{ color: 'var(--ivory-deep)' }}>प्रवेश सुरू</span>
          <h2 className="h-section" style={{ color: 'var(--ivory)' }}>
            एक भेट — एक निर्णय.<br/>
            <em style={{ fontStyle: 'italic', color: 'var(--gold-soft)' }}>आजच बोलूया.</em>
          </h2>
          <p style={{ color: 'rgba(255,248,238,.82)' }} className="lead">
            फॉर्म भरा — हीच माहिती WhatsApp वर थेट आम्हाला मिळेल आणि आम्ही २४ तासांत संपर्क करू.
          </p>

          <ul className="enq-list">
            <li><Icon id="check" /> मोफत career counselling</li>
            <li><Icon id="check" /> Demo lecture ची संधी</li>
            <li><Icon id="check" /> Personal study plan</li>
          </ul>

          <div className="enq-contact">
            <a href={`tel:${DEFAULT_CTA.phone}`}><Icon id="phone" /> {DEFAULT_CTA.phone}</a>
            <a href={DEFAULT_CTA.instagram} target="_blank" rel="noreferrer"><Icon id="instagram" /> @shikaricoachingclasses</a>
          </div>
        </div>

        <form className="enq-form" onSubmit={submit}>
          <div className="enq-form-head">
            <strong>प्रवेश चौकशी</strong>
            <span className="enq-badge"><span className="ann-dot" />admission open</span>
          </div>

          <label>
            <span>पूर्ण नाव</span>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="उदा. राहुल पाटील" />
          </label>
          <label>
            <span>मोबाईल नंबर</span>
            <input required type="tel" pattern="[0-9]{10}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="१० अंकी" />
          </label>
          <label>
            <span>इयत्ता / कोर्स</span>
            <select value={form.std} onChange={(e) => setForm({ ...form, std: e.target.value })}>
              <option>८वी – १०वी</option>
              <option>११वी विज्ञान</option>
              <option>१२वी विज्ञान</option>
              <option>MHT‑CET</option>
              <option>NEET</option>
              <option>Foundation</option>
            </select>
          </label>
          <label>
            <span>विशेष काही सांगायचे? (पर्यायी)</span>
            <textarea rows="3" value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} placeholder="उदा. कोणत्या विषयात विशेष लक्ष हवे?" />
          </label>
          <button className="btn btn-primary enq-submit" type="submit">
            <Icon id="wp" /> WhatsApp वर पाठवा
          </button>
          {sent && <div className="enq-sent"><Icon id="check" /> धन्यवाद — आम्ही लवकरच संपर्क करू.</div>}
          <p className="tiny muted center" style={{margin:"6px 0 0"}}>
            तुमची माहिती सुरक्षित — फक्त प्रवेश संपर्कासाठीच वापरली जाईल.
          </p>
        </form>
      </div>
    </section>
  );
};

export const Footer = ({ onAdminLogin, onStudentLogin }) => (
  <footer className="footer">
    <div className="wrap footer-grid">
      <div className="footer-brand">
        <div className="footer-brand-row">
          <span className="brand-mark"><img src={logo} alt="" /></span>
          <span>
            <strong style={{ fontFamily: 'var(--f-serif)', color: 'var(--ivory)', fontSize: 22 }}>
              {SITE.name}
            </strong>
            <span className="muted" style={{ display: 'block', color: 'var(--ivory-deep)', opacity: .75 }}>Key to Success • वसमतनगर</span>
          </span>
        </div>
        <p style={{ color: 'rgba(255,248,238,.7)', maxWidth: 360, marginTop: 14 }}>
          ८वी ते १२वी विज्ञान, जीवशास्त्र व स्पर्धा परीक्षांसाठी विश्वासार्ह मार्गदर्शन — वसमतनगरकरांची पसंती.
        </p>
      </div>

      <div className="footer-col">
        <h5>संपर्क</h5>
        <a href={`tel:${DEFAULT_CTA.phone}`}><Icon id="phone" /> {DEFAULT_CTA.phone}</a>
        <a href={wpLink()} target="_blank" rel="noreferrer"><Icon id="wp" /> WhatsApp</a>
        <a href={DEFAULT_CTA.instagram} target="_blank" rel="noreferrer"><Icon id="instagram" /> Instagram</a>
        <p style={{display:'flex', gap:8, alignItems:'flex-start', marginTop:10}}>
          <Icon id="pin" />
          <span>{DEFAULT_CTA.addressLine1}<br/>{DEFAULT_CTA.addressLine2}</span>
        </p>
      </div>

      <div className="footer-col">
        <h5>अभ्यासक्रम</h5>
        <a href="/courses">८वी – १०वी</a>
        <a href="/courses">११वी – १२वी विज्ञान</a>
        <a href="/courses">MHT‑CET</a>
        <a href="/courses">NEET</a>
        <a href="/courses">Foundation</a>
      </div>

      <div className="footer-col">
        <h5>संस्था</h5>
        <a href="/about">आमच्याबद्दल</a>
        <a href="/faculty">मार्गदर्शक</a>
        <a href="/stories">यशोगाथा</a>
        <a href="/gallery">गॅलरी</a>
        <a href="/contact">संपर्क</a>
      </div>

      <div className="footer-col">
        <h5>लॉगिन</h5>
        <button className="footer-login-btn" onClick={() => onStudentLogin?.('student')}>
          <Icon id="user" /> विद्यार्थी लॉगिन
        </button>
        <button className="footer-login-btn alt" onClick={() => onAdminLogin?.('admin')}>
          <Icon id="lock" /> प्रशासन लॉगिन
        </button>
      </div>
    </div>

    <div className="wrap footer-bottom">
      <span>© <span className="num">2026</span> {SITE.name}. सर्व हक्क राखीव.</span>
      <span className="muted">Crafted with respect — for Vasmatnagar.</span>
    </div>
  </footer>
);

export const FloatingActions = () => (
  <div className="float-actions" aria-hidden="false">
    <a href={wpLink()} className="fab fab-wp fab-pulse" target="_blank" rel="noreferrer" aria-label="WhatsApp">
      <Icon id="wp" />
    </a>
    <a href={`tel:${DEFAULT_CTA.phone}`} className="fab fab-call" aria-label="Call">
      <Icon id="phone" />
    </a>
  </div>
);

export const BottomBar = () => (
  <nav className="bottom-bar" aria-label="Quick actions">
    <a className="bb-btn bb-call" href={`tel:${DEFAULT_CTA.phone}`}>
      <Icon id="phone" /> Call
    </a>
    <a className="bb-btn bb-wp" href={wpLink()} target="_blank" rel="noreferrer">
      <Icon id="wp" /> WhatsApp चॅट
    </a>
    <a className="bb-btn" href="/enquiry">
      <Icon id="edit" /> प्रवेश
    </a>
  </nav>
);

export const LoginModal = ({ mode, onClose, onAdminEnter }) => {
  if (!mode) return null;
  const isAdmin = mode === 'admin';
  return (
    <div className="login-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="login-card" onClick={(e) => e.stopPropagation()}>
        <button className="login-x" onClick={onClose} aria-label="बंद करा"><Icon id="close" /></button>


        {/* <div className="login-art">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}>
            <Sunburst size={320} rays={32} opacity={0.16} />
          </motion.div>
          <div className="login-art-inner">
            <span className="brand-mark" style="" ><img src="/assets/logo.png" alt="" /></span>
            
            <strong>{isAdmin ? 'प्रशासन पॅनेल' : 'विद्यार्थी पोर्टल'}</strong>
            <span className="tiny muted">{isAdmin ? 'Admin access only' : 'नोट्स, फी, चाचण्या, profile'}</span>
          </div>
        </div> */}


{/* 
        <div className="login-art">
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
    style={{
      position: 'relative',
      width: '320px',
      height: '320px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Sunburst size={320} rays={32} opacity={0.16} />

    <img
      src="/assets/logo.png"
      alt=""
      style={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        objectFit: 'contain',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    />
  </motion.div>

  <div className="login-art-inner">
    <strong>{isAdmin ? 'प्रशासन पॅनेल' : 'विद्यार्थी पोर्टल'}</strong>

    <span className="tiny muted">
      {isAdmin
        ? 'Admin access only'
        : 'नोट्स, फी, चाचण्या, profile'}
    </span>
  </div>
</div> */}






<div className="login-art">
  {/* Rotating circle only */}
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
    style={{
      position: 'relative',
      width: '320px',
      height: '320px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Sunburst size={320} rays={32} opacity={0.16} />
  </motion.div>

  {/* Fixed logo in center */}
  <img
    src={logo}
    alt=""
    style={{
      position: 'absolute',
      width: '340px',
      height: '340px',
      objectFit: 'contain',
      top: '42%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      zIndex: 2,
    }}
  />

  <div className="login-art-inner">
    <strong>{isAdmin ? 'प्रशासन पॅनेल' : 'विद्यार्थी पोर्टल'}</strong>

    <span className="tiny muted">
      {isAdmin
        ? 'Admin access only'
        : 'नोट्स, फी, चाचण्या, profile'}
    </span>
  </div>
</div>








        <div className="login-body">
          <span className="eyebrow">{isAdmin ? 'Shikari • Admin' : 'Shikari • Student'}</span>
          <h3 className="h-section" style={{ fontSize: 28, marginTop: 6 }}>
            {isAdmin ? 'व्यवस्थापनासाठी लॉगिन' : 'अभ्यासाची दारे उघडा'}
          </h3>
          <p className="muted">{isAdmin ? 'Theme, announcements, gallery, batches — सर्व काही नियंत्रित करा.' : 'वर्गाची notes, मासिक चाचणी, फी status, profile — सर्व एका ठिकाणी.'}</p>

          <label className="login-field">
            <span>{isAdmin ? 'Admin ID' : 'विद्यार्थी ID / मोबाईल'}</span>
            <input type="text" placeholder={isAdmin ? 'admin@shikari' : 'उदा. SCC2026 किंवा १० अंकी मोबाईल'} />
          </label>
          <label className="login-field">
            <span>पासवर्ड</span>
            <input type="password" placeholder="••••••••" />
          </label>
          <div className="login-row">
            <label className="login-check"><input type="checkbox" defaultChecked /> मला लक्षात ठेवा</label>
            <a href="#forgot" className="login-link">पासवर्ड विसरलात?</a>
          </div>
          <button
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => { if (isAdmin && onAdminEnter) onAdminEnter(); else onClose(); }}
          >
            {isAdmin ? <><Icon id="dashboard" /> Dashboard उघडा</> : <><Icon id="arrow" /> लॉगिन करा</>}
          </button>
          {!isAdmin && (
            <p className="tiny muted center" style={{ marginTop: 10 }}>
              नवीन विद्यार्थी? <a href="/enquiry" onClick={onClose}>प्रवेश चौकशी</a> करा
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export {
  SITE,
  DEFAULT_CTA,
};