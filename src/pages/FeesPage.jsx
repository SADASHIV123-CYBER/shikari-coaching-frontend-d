import React, { useEffect, useState } from 'react';
import { DashboardLayout, SkeletonCard, EmptyState } from '@components/layout.jsx';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const studentSidebar = [
  { to: '/student', label: 'Dashboard', icon: 'dashboard' },
  { to: '/student/profile', label: 'Profile', icon: 'user' },
  { to: '/student/notes', label: 'Notes', icon: 'book' },
  { to: '/student/fees', label: 'Fee Status', icon: 'lock' },
  { to: '/student/announcements', label: 'Announcements', icon: 'bell' },
];

const adminSidebar = [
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

export default function FeesPage() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [fee, setFee] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { (async () => {
    try {
      const endpoint = isAdmin ? '/admin/fees' : '/student/fees';
      const { data } = await api.get(endpoint);
      if (isAdmin) setItems(data.data.items || []);
      else setFee(data.data);
    } finally { setLoading(false); }
  })(); }, [isAdmin]);

  return (
    <DashboardLayout
      title={isAdmin ? 'Fees Management' : 'Fee Status'}
      subtitle={isAdmin ? 'पारदर्शक fee tracking' : 'पारदर्शक fee tracking'}
      user={user}
      onLogout={logout}
      sidebarItems={isAdmin ? adminSidebar : studentSidebar}
    >
      <div className="space-y-6">
        <div className="card p-6">
          <span className="eyebrow">Fee management</span>
          <h2 className="h-section mt-2">{isAdmin ? 'फी व्यवस्थापन' : 'फीची स्थिती'}</h2>
        </div>
        {loading ? <SkeletonCard lines={3} /> : isAdmin ? (
          items.length ? (
            <div className="grid gap-4">
              {items.map((row) => (
                <div key={row._id} className="card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-medium text-[var(--maroon)]">{row.student?.name || 'Student'}</div>
                      <div className="tiny">{row.student?.studentCode || '—'} • {row.status}</div>
                    </div>
                    <div className="tiny">{row.receiptNumber}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : <EmptyState icon="lock" title="Fee records नाहीत" description="Fee records येथे दिसतील." />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card p-6">
              <div className="tiny">Current Status</div>
              <div className="mt-2 font-serif text-4xl text-[var(--maroon)]">{fee?.status || '—'}</div>
              <div className="mt-3 tiny">Receipt: {fee?.receiptNumber || '—'}</div>
            </div>
            <div className="card p-6">
              <div className="tiny">Batch / Course</div>
              <div className="mt-2 font-serif text-3xl text-[var(--maroon)]">{fee?.batch || '—'}</div>
              <div className="mt-3 tiny">{fee?.course || '—'}</div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}