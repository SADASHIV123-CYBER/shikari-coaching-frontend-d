import React, { useEffect, useState } from 'react';
import { DashboardLayout, Card, EmptyState, SkeletonCard } from '@components/layout.jsx';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { Icon } from '../lib/icons.jsx';
import { Link } from 'react-router-dom';

const sidebar = [
  { to: '/admin', label: 'Dashboard', icon: 'dashboard' },
  { to: '/admin/students', label: 'Students', icon: 'users' },
  { to: '/admin/fees', label: 'Fees', icon: 'lock' },
  { to: '/admin/notes', label: 'Notes', icon: 'book' },
  { to: '/admin/enquiries', label: 'Enquiries', icon: 'mail' },
  { to: '/admin/announcements', label: 'Announcements', icon: 'bell' },
  { to: '/admin/gallery', label: 'Gallery', icon: 'gallery' },
  { to: '/admin/faculty', label: 'Faculty', icon: 'user' },
  { to: '/admin/courses', label: 'Courses', icon: 'cap' },
  { to: '/admin/content', label: 'Home Content', icon: 'edit' },
];

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/admin/dashboard');
        setStats(data.data.stats);
        setActivity(data.data.activity || []);
      } catch (e) {
        setStats(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <DashboardLayout
      title="Shikari Admin"
      subtitle="नियंत्रण पॅनेल • premium preview"
      user={user}
      onLogout={logout}
      sidebarItems={sidebar}
      actions={<Link to="/" className="btn btn-ghost btn-sm"><Icon id="arrow" /> Public site</Link>}
    >
      <div className="space-y-6">
        <div className="card p-6">
          <span className="eyebrow">Admin</span>
          <h2 className="h-section mt-2">आज एक नजर</h2>
          <p className="lead mt-3">इथे तुमच्या संस्थेची सर्व माहिती, management actions आणि live updates एकत्र येतील.</p>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} lines={2} />)}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['Active students', stats?.students || '—', 'Total registered', 'users'],
              ['New enquiries', stats?.enquiries || '—', 'Last 7 days', 'mail'],
              ['Notes uploaded', stats?.notes || '—', 'Monthly', 'book'],
              ['Paid students', stats?.paid || '—', 'Fee active', 'lock'],
            ].map(([label, value, sub, icon]) => (
              <div key={label} className="card p-5 flex gap-3 items-center">
                <div className="admin-stat-ic">
                  <Icon id={icon} />
                </div>
                <div>
                  <strong className="block font-serif text-3xl text-[var(--maroon)] leading-none">{value}</strong>
                  <span className="block text-[var(--ink-2)]">{label}</span>
                  <small className="block tiny">{sub}</small>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid gap-4 xl:grid-cols-[1.2fr_.8fr]">
          <Card className="p-5">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <strong className="font-serif text-xl text-[var(--maroon)]">अलीकडची क्रिया</strong>
              <Link to="/admin/enquiries" className="tiny">पहा सर्व</Link>
            </div>
            <div className="mt-4 space-y-3">
              {activity.length ? activity.map((a, i) => (
                <div key={i} className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white p-3">
                  <span className="ann-dot" />
                  <span className="text-sm text-[var(--ink-2)]">{a}</span>
                </div>
              )) : <EmptyState icon="info" title="अद्याप activity नाही" description="नवीन विद्यार्थी, enquiry किंवा नोट्स activity येथे दिसेल." />}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <strong className="font-serif text-xl text-[var(--maroon)]">शीघ्र कृती</strong>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                ['नवीन Announcement', '/admin/announcements', 'bell'],
                ['Notes Upload', '/admin/notes', 'book'],
                ['विद्यार्थी जोडा', '/admin/students', 'user'],
                ['Hero अपडेट', '/admin/content', 'edit'],
              ].map(([label, to, icon]) => (
                <Link key={label} to={to} className="btn btn-ghost btn-sm justify-start rounded-2xl">
                  <Icon id={icon} /> {label}
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}