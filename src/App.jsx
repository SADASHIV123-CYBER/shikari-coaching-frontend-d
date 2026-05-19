import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import FacultyPage from './pages/FacultyPage.jsx';
import StoriesPage from './pages/StoriesPage.jsx';
import StudentCornerPage from './pages/StudentCornerPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import EnquiryPage from './pages/EnquiryPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import StudentDashboardPage from './pages/StudentDashboardPage.jsx';
import NotesPage from './pages/NotesPage.jsx';
import FeesPage from './pages/FeesPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import EnquiriesPage from './pages/EnquiriesPage.jsx';
import AnnouncementsPage from './pages/AnnouncementsPage.jsx';
import StudentsPage from './pages/StudentsPage.jsx';
import GalleryManagementPage from './pages/GalleryManagementPage.jsx';
import FacultyManagementPage from './pages/FacultyManagementPage.jsx';
import CoursesManagementPage from './pages/CoursesManagementPage.jsx';
import ContentPage from './pages/ContentPage.jsx';
import ProtectedRoute from './components/routes/ProtectedRoute.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/student-corner" element={<StudentCornerPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/enquiry" element={<EnquiryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/student-login" element={<LoginPage />} />
        <Route path="/admin-login" element={<LoginPage />} />

        <Route path="/admin" element={<ProtectedRoute allow={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
        <Route path="/admin/students" element={<ProtectedRoute allow={['admin']}><StudentsPage /></ProtectedRoute>} />
        <Route path="/admin/fees" element={<ProtectedRoute allow={['admin']}><FeesPage /></ProtectedRoute>} />
        <Route path="/admin/notes" element={<ProtectedRoute allow={['admin']}><NotesPage /></ProtectedRoute>} />
        <Route path="/admin/enquiries" element={<ProtectedRoute allow={['admin']}><EnquiriesPage /></ProtectedRoute>} />
        <Route path="/admin/announcements" element={<ProtectedRoute allow={['admin']}><AnnouncementsPage /></ProtectedRoute>} />
        <Route path="/admin/gallery" element={<ProtectedRoute allow={['admin']}><GalleryManagementPage /></ProtectedRoute>} />
        <Route path="/admin/faculty" element={<ProtectedRoute allow={['admin']}><FacultyManagementPage /></ProtectedRoute>} />
        <Route path="/admin/courses" element={<ProtectedRoute allow={['admin']}><CoursesManagementPage /></ProtectedRoute>} />
        <Route path="/admin/content" element={<ProtectedRoute allow={['admin']}><ContentPage /></ProtectedRoute>} />

        <Route path="/student" element={<ProtectedRoute allow={['student']}><StudentDashboardPage /></ProtectedRoute>} />
        <Route path="/student/profile" element={<ProtectedRoute allow={['student']}><ProfilePage /></ProtectedRoute>} />
        <Route path="/student/notes" element={<ProtectedRoute allow={['student']}><NotesPage /></ProtectedRoute>} />
        <Route path="/student/fees" element={<ProtectedRoute allow={['student']}><FeesPage /></ProtectedRoute>} />
        <Route path="/student/announcements" element={<ProtectedRoute allow={['student']}><AnnouncementsPage /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}