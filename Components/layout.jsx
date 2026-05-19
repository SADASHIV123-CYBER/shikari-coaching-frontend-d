import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Icon } from '../src/lib/icons.jsx';
import { SITE } from '../src/lib/constants.js';

export function PageShell({ children, className = '' }) {
  return <div className={`page-shell ${className}`}>{children}</div>;
}

export function DashboardLayout({ title, subtitle, sidebarItems, children, actions, onLogout, user }) {
  return (
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--ink)]">
      <div className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_oklab,var(--ivory)_82%,transparent)] backdrop-blur-xl">
        <div className="wrap flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3">
              <span className="brand-mark !w-12 !h-12">
                <img src="/assets/logo.png" alt="Shikari" className="!w-9 !h-9" />
              </span>
              <div className="leading-tight">
                <strong className="block font-serif text-xl text-[var(--maroon)]">{SITE.shortName} Admin</strong>
                <span className="tiny">{SITE.location}</span>
              </div>
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-3">
            {actions}
            <div className="text-right">
              <div className="font-medium text-[var(--maroon)]">{user?.name || 'Shikari User'}</div>
              <div className="tiny">{subtitle}</div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={onLogout}><Icon id="logout" /> Logout</button>
          </div>
        </div>
      </div>

      <div className="wrap py-6 md:py-8">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="card p-4 lg:sticky lg:top-24 h-fit">
            <div className="mb-4">
              <h1 className="font-serif text-2xl text-[var(--maroon)]">{title}</h1>
              <p className="tiny mt-2">{subtitle}</p>
            </div>
            <nav className="space-y-1">
              {sidebarItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[var(--maroon)] text-[var(--ivory)]'
                        : 'bg-white text-[var(--ink-2)] hover:bg-[var(--ivory-deep)] hover:text-[var(--maroon)]'
                    }`
                  }
                >
                  <Icon id={item.icon} className="ic" />
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </aside>
          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}

export function SectionHeader({ eyebrow, title, lead, align = 'left', action }) {
  return (
    <header className={`sec-head ${align === 'center' ? 'center' : ''} ${align === 'row' ? 'row' : ''}`}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h-section">{title}</h2>
      </div>
      {lead && <p className="lead muted">{lead}</p>}
      {action}
    </header>
  );
}

export function Card({ className = '', children }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export function EmptyState({ icon = 'info', title, description, action }) {
  return (
    <div className="card p-8 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--ivory-deep)] text-[var(--maroon)]">
        <Icon id={icon} className="ic-lg" />
      </div>
      <h3 className="font-serif text-2xl text-[var(--maroon)]">{title}</h3>
      <p className="mt-2 text-[var(--ink-2)]">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function SkeletonCard({ lines = 3 }) {
  return (
    <div className="card p-5 space-y-3">
      <div className="skeleton h-5 w-2/5" />
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="skeleton h-4 w-full" />
      ))}
    </div>
  );
}