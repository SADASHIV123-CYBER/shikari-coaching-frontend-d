import React, { useEffect, useState } from 'react';
import { DashboardLayout, SkeletonCard } from '@components/layout.jsx';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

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

export default function EnquiriesPage() {
  const { user, logout } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => {
    try {
      const { data } = await api.get('/admin/enquiries');
      setRows(data.data.items || []);
    } finally { setLoading(false); }
  })(); }, []);

  return (
    <DashboardLayout title="Enquiries" subtitle="प्रवेश चौकशी व्यवस्थापन" user={user} onLogout={logout} sidebarItems={sidebar}>
      <div className="space-y-6">
        <div className="card p-6">
          <span className="eyebrow">Enquiries</span>
          <h2 className="h-section mt-2">संपर्क आलेल्या चौकशी</h2>
        </div>
        {loading ? <SkeletonCard lines={4} /> : (
          <div className="grid gap-4">
            {rows.map((row) => (
              <div key={row._id} className="card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-medium text-[var(--maroon)]">{row.name}</div>
                    <div className="tiny">{row.phone} • {row.className}</div>
                  </div>
                  <div className="tiny">{new Date(row.createdAt).toLocaleString('mr-IN')}</div>
                </div>
                <div className="mt-3 text-sm text-[var(--ink-2)]">{row.message}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}