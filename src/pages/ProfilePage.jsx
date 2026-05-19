import React, { useEffect, useState } from 'react';
import { DashboardLayout, SkeletonCard } from '@components/layout.jsx';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const sidebar = [
  { to: '/student', label: 'Dashboard', icon: 'dashboard' },
  { to: '/student/profile', label: 'Profile', icon: 'user' },
  { to: '/student/notes', label: 'Notes', icon: 'book' },
  { to: '/student/fees', label: 'Fee Status', icon: 'lock' },
  { to: '/student/announcements', label: 'Announcements', icon: 'bell' },
];

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => {
    try {
      const { data } = await api.get('/student/profile');
      setProfile(data.data.profile);
    } finally { setLoading(false); }
  })(); }, []);

  return (
    <DashboardLayout title="Profile" subtitle="विद्यार्थी माहिती" user={user} onLogout={logout} sidebarItems={sidebar}>
      <div className="space-y-6">
        <div className="card p-6">
          <span className="eyebrow">Profile</span>
          <h2 className="h-section mt-2">विद्यार्थी तपशील</h2>
        </div>
        {loading ? <SkeletonCard lines={6} /> : (
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ['पूर्ण नाव', profile?.fullName],
              ['आईचे नाव', profile?.motherName],
              ['वडिलांचे नाव', profile?.fatherName],
              ['मोबाईल', profile?.mobileNumber],
              ['वर्ग', profile?.className],
              ['Batch', profile?.batch],
              ['पत्ता', profile?.address],
              ['Fee Status', profile?.feeStatus],
            ].map(([label, value]) => (
              <div key={label} className="card p-5">
                <div className="tiny">{label}</div>
                <div className="mt-2 font-medium text-[var(--maroon)]">{value || '—'}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}