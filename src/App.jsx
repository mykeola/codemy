import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import { GoogleOAuthProvider } from '@react-oauth/google';

// Import Pages
import Home from './pages/public/Home';
import MentorsPage from './pages/public/Mentor';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import Courses from './pages/public/Courses';
import CourseDetail from './pages/public/CourseDetail';
import LiveSchedule from './pages/student/LiveSchedule';
import CreateWebinar from './pages/admin/CreateWebinar';
import PlantScanner from './pages/public/PlantScanner';
import Contact from './pages/public/Contact';
import BecomeInstructor from './pages/public/BecomeInstructor';

// Student Imports
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/student/Dashboard';
import MyCourses from './pages/student/MyCourses';
import LessonPlayer from './pages/student/LessonPlayer';
import Profile from './pages/student/Profile';
import PaymentSuccess from './pages/student/PaymentSuccess';
import PaymentFailed from './pages/student/PaymentFailed';
import Subscribe from './pages/student/Subscribe';
import Messages from './pages/student/Messages';

// Admin Imports
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLecturers from './pages/admin/AdminLecturers';
import AdminCourseManager from './pages/admin/AdminCourseManager';
import AdminProductManager from './pages/admin/ProductManager';

// Lecturer Imports
// import LecturerLogin from './pages/lecturer/LecturerLogin';
import LecturerLayout from './components/layout/LecturerLayout';
import LecturerDashboard from './pages/lecturer/LecturerDashboard';
import LecturerCourses from './pages/lecturer/LecturerCourses';
import CreateQuiz from './pages/lecturer/CreateQuiz';          
import LecturerProfile from './pages/lecturer/LecturerProfile';
import CreateCourse from './pages/lecturer/CreateCourse';
import EditCourse from './pages/lecturer/EditCourse';
import EditLesson from './pages/lecturer/EditLesson';
import LecturerQuizList from './pages/lecturer/LecturerQuizList';
import QuizResults from './pages/lecturer/QuizResults';
import QuizResultDetail from './pages/lecturer/QuizResultDetail';
import LecturerProducts from './pages/lecturer/LecturerProducts';
import CreateProduct from './pages/lecturer/CreateProduct';
import EditProduct from './pages/lecturer/EditProduct';
import LecturerEarnings from './pages/lecturer/LecturerEarnings';
import WebinarManager from './pages/admin/WebinarManager';
import UserManager from './pages/admin/UserManager';
import Reports from './pages/admin/Reports';
import Settings from './pages/admin/Settings';
import LecturerPublicProfile from './pages/public/LecturerPublicProfile';
import LecturerCommunityManager from './pages/lecturer/LecturerCommunityManager';

import ProtectedRoute from './components/ProtectedRoute';

// Marketplace Imports

import { CartProvider } from './context/CartContext';
import CartDrawer from './components/marketplace/CartDrawer';
import Marketplace from './pages/public/Marketplace';
import MyLibrary from './pages/student/MyLibrary';   
import ProductDetail from './pages/public/ProductDetail';


function AppRoutes() {
    return (
        <Routes>
            {/* --- PUBLIC ROUTES --- */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/lecturer/login" element={<Login />} />
            <Route path="/admin/login" element={<Login />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/webinars" element={<LiveSchedule />} />
            <Route path="/plant-scanner" element={<PlantScanner />} />
            <Route path="/marketplace" element={<Marketplace />} /> 
            <Route path="/marketplace/:id" element={<ProductDetail />} />
            <Route path="/instructor/:slug" element={<LecturerPublicProfile />} />
            <Route path="/become-instructor" element={<BecomeInstructor />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/mentors" element={<MentorsPage />} />

            {/* --- PROTECTED STUDENT ROUTES --- */}
            {/* Only 'student' role allowed */}
            <Route element={
                <ProtectedRoute allowedRoles={['student']}>
                    <DashboardLayout />
                </ProtectedRoute>
            }>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="my-courses" element={<MyCourses />} />
                <Route path="payment/success" element={<PaymentSuccess />} />
                <Route path="payment/failed" element={<PaymentFailed />} />
                <Route path="profile" element={<Profile />} />
                <Route path="subscribe" element={<Subscribe />} />
                <Route path="library" element={<MyLibrary />} />
                <Route path="messages" element={<Messages />} />
            </Route>

            {/* --- CLASSROOM (Full Screen - No Dashboard Layout) --- */}
            <Route path="/classroom/:courseId" element={
                <ProtectedRoute allowedRoles={['student']}>
                    <LessonPlayer />
                </ProtectedRoute>
            } />

            {/* --- PROTECTED ADMIN ROUTES --- */}
            <Route path="/admin" element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                    <AdminLayout />
                </ProtectedRoute>
            }>
                <Route index element={<AdminDashboard />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="courses" element={<AdminCourseManager />} />
                <Route path="webinars/create" element={<CreateWebinar />} />
                <Route path="lecturers" element={<AdminLecturers />} />
                <Route path="products" element={<AdminProductManager />} />
                <Route path="webinars" element={<WebinarManager />} />
                <Route path="users" element={<UserManager />} />
                <Route path="reports" element={<Reports />} />
                <Route path="settings" element={<Settings />} />
            </Route>

            {/* --- PROTECTED LECTURER ROUTES --- */}
            <Route element={<ProtectedRoute allowedRoles={['lecturer']} />}>
                <Route path="/lecturer" element={<LecturerLayout />}>
                    <Route path="dashboard" element={<LecturerDashboard />} />
                    <Route path="courses" element={<LecturerCourses />} />
                    <Route path="courses/create" element={<CreateCourse />} />
                    <Route path="courses/:id/edit" element={<EditCourse />} />
                    <Route path="/lecturer/courses/:courseId/lessons/:lessonId/edit" element={<EditLesson />} />                 <Route path="courses/:id/edit" element={<div className="p-8">Edit Course Page (Coming Soon)</div>} />   Placeholder
                    <Route path="quiz/create" element={<CreateQuiz />} />
                    <Route path="profile" element={<LecturerProfile />} />
                    <Route path="/lecturer/quizzes" element={<LecturerQuizList />} />
                    <Route path="/lecturer/quizzes/:id/results" element={<QuizResults />} />
                    <Route path="/lecturer/attempts/:attemptId" element={<QuizResultDetail />} />
                    <Route path="products" element={<LecturerProducts />} />
                    <Route path="products/create" element={<CreateProduct />} />
                    <Route path="products/edit/:id" element={<EditProduct />} />
                    <Route path="earnings" element={<LecturerEarnings />} />
                    <Route path="messages" element={<LecturerCommunityManager />} />

                </Route>
            </Route>

            {/* Fallback for 404s */}
            <Route path="*" element={<div className="text-center p-10">404 - Page Not Found</div>} />

        </Routes>
    );
}


function App() {
    return (
        <GoogleOAuthProvider clientId="132451900208-lqcsckbr2epjr33s64j8hpc0vd1ijqta.apps.googleusercontent.com">
            <BrowserRouter>
                <AuthProvider>
                    <SettingsProvider>
                        <CartProvider>
                            <AppRoutes />
                            <CartDrawer />
                        </CartProvider>
                    </SettingsProvider>
                </AuthProvider>
            </BrowserRouter>
        </GoogleOAuthProvider>
    );
}

export default App;