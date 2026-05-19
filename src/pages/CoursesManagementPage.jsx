import React from 'react';
import { DashboardLayout } from '@components/layout.jsx';
import { useAuth } from '../context/AuthContext';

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

export default function CoursesManagementPage() {
  const { user, logout } = useAuth();
  return (
    <DashboardLayout title="CoursesManagement" subtitle="management" user={user} onLogout={logout} sidebarItems={sidebar}>
      <div className="card p-8">
        <span className="eyebrow">Coming soon</span>
        <h2 className="h-section mt-2">CoursesManagement</h2>
        <p className="lead mt-3">या विभागात CRUD forms, uploads आणि live content management जोडले जाईल.</p>
      </div>
    </DashboardLayout>
  );
}