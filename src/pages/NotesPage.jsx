import React, { useEffect, useState } from 'react';
import { DashboardLayout, EmptyState, SkeletonCard } from '@components/layout.jsx';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { Icon } from '../lib/icons.jsx';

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

export default function NotesPage() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [notes, setNotes] = useState([]);
  const [locked, setLocked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const endpoint = isAdmin ? '/admin/notes' : '/student/notes';
        const { data } = await api.get(endpoint);
        setNotes(data.data.notes || data.data.items || []);
        setLocked(!!data.data.locked);
      } finally {
        setLoading(false);
      }
    })();
  }, [isAdmin]);

  return (
    <DashboardLayout
      title={isAdmin ? 'Notes Management' : 'Notes'}
      subtitle={isAdmin ? 'अपलोड व access control' : 'फक्त active fee students साठी'}
      user={user}
      onLogout={logout}
      sidebarItems={isAdmin ? adminSidebar : studentSidebar}
    >
      <div className="space-y-6">
        <div className="card p-6">
          <span className="eyebrow">{isAdmin ? 'Admin notes' : 'Notes access'}</span>
          <h2 className="h-section mt-2">{isAdmin ? 'नोट्स व्यवस्थापन' : 'अभ्यास साहित्य'}</h2>
          <p className="lead mt-3">
            {isAdmin
              ? 'इथे नोट्स upload, review आणि visibility control केले जाईल.'
              : 'Paid student असल्यास notes लगेच downloadable दिसतील. अन्यथा premium locked-state दाखवला जाईल.'}
          </p>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 2 }).map((_, i) => <SkeletonCard key={i} lines={4} />)}
          </div>
        ) : isAdmin ? (
          notes.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {notes.map((note) => (
                <div key={note._id} className="card p-5">
                  <div className="flex items-center gap-3">
                    <div className="admin-stat-ic"><Icon id="book" /></div>
                    <div>
                      <div className="font-medium text-[var(--maroon)]">{note.title}</div>
                      <div className="tiny">{note.subject} • {note.className}</div>
                    </div>
                  </div>
                  <div className="mt-4 tiny">{note.description}</div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon="book" title="Notes नाहीत" description="Admin ने नोट्स तयार केल्यावर त्या येथे दिसतील." />
          )
        ) : locked ? (
          <EmptyState icon="lock" title="Notes locked आहेत" description="Fee status active केल्यावर notes खुल्या होतील." />
        ) : notes.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {notes.map((note) => (
              <a key={note._id} href={note.fileUrl} target="_blank" rel="noreferrer" className="card p-5 hover:-translate-y-1 transition">
                <div className="flex items-center gap-3">
                  <div className="admin-stat-ic"><Icon id="book" /></div>
                  <div>
                    <div className="font-medium text-[var(--maroon)]">{note.title}</div>
                    <div className="tiny">{note.subject} • {note.className}</div>
                  </div>
                </div>
                <div className="mt-4 tiny">{note.description}</div>
              </a>
            ))}
          </div>
        ) : (
          <EmptyState icon="book" title="Notes नाहीत" description="Admin ने अपलोड केलेली notes येथे दिसतील." />
        )}
      </div>
    </DashboardLayout>
  );
}