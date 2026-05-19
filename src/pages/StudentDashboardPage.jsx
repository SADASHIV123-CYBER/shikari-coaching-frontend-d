import React, { useEffect, useState } from 'react';
import { DashboardLayout, Card, SkeletonCard, EmptyState } from '@components/layout.jsx';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { Icon } from '../lib/icons.jsx';
import { Link } from 'react-router-dom';

const sidebar = [
  { to: '/student', label: 'Dashboard', icon: 'dashboard' },
  { to: '/student/profile', label: 'Profile', icon: 'user' },
  { to: '/student/notes', label: 'Notes', icon: 'book' },
  { to: '/student/fees', label: 'Fee Status', icon: 'lock' },
  { to: '/student/announcements', label: 'Announcements', icon: 'bell' },
];

export default function StudentDashboardPage() {
  const { user, logout } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/student/dashboard');
        setData(data.data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <DashboardLayout
      title="Student Portal"
      subtitle="नोट्स • फी • profile"
      user={user}
      onLogout={logout}
      sidebarItems={sidebar}
      actions={<Link to="/" className="btn btn-ghost btn-sm"><Icon id="arrow" /> Public site</Link>}
    >
      <div className="space-y-6">
        <div className="card p-6">
          <span className="eyebrow">विद्यार्थी</span>
          <h2 className="h-section mt-2">अभ्यासाची दारे उघडा</h2>
          <p className="lead mt-3">तुमचा profile, fee status, notes आणि announcements एकाच सुरक्षित ठिकाणी.</p>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} lines={2} />)}
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <div className="card p-5">
                <div className="tiny">फी status</div>
                <strong className="block mt-2 font-serif text-3xl text-[var(--maroon)]">{data?.feeStatus || '—'}</strong>
              </div>
              <div className="card p-5">
                <div className="tiny">बॅच</div>
                <strong className="block mt-2 font-serif text-3xl text-[var(--maroon)]">{data?.batch || '—'}</strong>
              </div>
              <div className="card p-5">
                <div className="tiny">कोर्स</div>
                <strong className="block mt-2 font-serif text-2xl text-[var(--maroon)]">{data?.course || '—'}</strong>
              </div>
              <div className="card p-5">
                <div className="tiny">Notes</div>
                <strong className="block mt-2 font-serif text-3xl text-[var(--maroon)]">{data?.lockedNotes ? 'Locked' : 'Open'}</strong>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_.8fr]">
              <Card className="p-5">
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                  <strong className="font-serif text-xl text-[var(--maroon)]">नवीन announcements</strong>
                  <Link to="/student/announcements" className="tiny">पहा सर्व</Link>
                </div>
                <div className="mt-4 space-y-3">
                  {data?.announcements?.length ? data.announcements.map((a) => (
                    <div key={a._id} className="rounded-2xl border border-[var(--line)] bg-white p-4">
                      <div className="font-medium text-[var(--maroon)]">{a.title}</div>
                      <div className="tiny mt-1">{a.message}</div>
                    </div>
                  )) : <EmptyState icon="bell" title="Announcement नाही" description="नवीन सूचना येथे दाखवल्या जातील." />}
                </div>
              </Card>

              <Card className="p-5">
                <strong className="font-serif text-xl text-[var(--maroon)]">Quick actions</strong>
                <div className="mt-4 grid gap-3">
                  <Link to="/student/notes" className="btn btn-primary btn-sm justify-start"><Icon id="book" /> Notes</Link>
                  <Link to="/student/profile" className="btn btn-ghost btn-sm justify-start"><Icon id="user" /> Profile</Link>
                  <Link to="/student/fees" className="btn btn-ghost btn-sm justify-start"><Icon id="lock" /> Fee status</Link>
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}