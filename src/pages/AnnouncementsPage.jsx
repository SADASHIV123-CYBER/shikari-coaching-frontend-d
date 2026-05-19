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

export default function AnnouncementsPage() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => {
    try {
      const endpoint = isAdmin ? '/admin/announcements' : '/student/announcements';
      const { data } = await api.get(endpoint);
      setItems(data.data.items || []);
    } finally { setLoading(false); }
  })(); }, [isAdmin]);

  return (
    <DashboardLayout
      title="Announcements"
      subtitle={isAdmin ? 'live updates' : 'सर्व नवीन updates'}
      user={user}
      onLogout={logout}
      sidebarItems={isAdmin ? adminSidebar : studentSidebar}
    >
      <div className="space-y-6">
        <div className="card p-6">
          <span className="eyebrow">Announcements</span>
          <h2 className="h-section mt-2">{isAdmin ? 'नवीन सूचना व्यवस्थापन' : 'नवीन सूचना'}</h2>
        </div>
        {loading ? <SkeletonCard lines={4} /> : (
          items.length ? (
            <div className="grid gap-4">
              {items.map((item) => (
                <div key={item._id} className="card p-5">
                  <div className="font-medium text-[var(--maroon)]">{item.title}</div>
                  <div className="tiny mt-2">{item.message}</div>
                </div>
              ))}
            </div>
          ) : <EmptyState icon="bell" title="Announcement नाही" description="नवीन सूचना येथे दिसतील." />
        )}
      </div>
    </DashboardLayout>
  );
}