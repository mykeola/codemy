import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';

// Import Pages
import Home from './pages/public/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Courses from './pages/public/Courses'; 
import CourseDetail from './pages/public/CourseDetail'; 
import LiveSchedule from './pages/student/LiveSchedule';
import CreateWebinar from './pages/admin/CreateWebinar';
import PlantScanner from './pages/public/PlantScanner';
import Contact from './pages/public/Contact';

// Student Imports
import DashboardLayout from './components/layout/DashboardLayout'; 
import Dashboard from './pages/student/Dashboard'; 
import MyCourses from './pages/student/MyCourses';
import LessonPlayer from './pages/student/LessonPlayer';
import Profile from './pages/student/Profile';
import PaymentSuccess from './pages/student/PaymentSuccess';
import PaymentFailed from './pages/student/PaymentFailed';
import Subscribe from './pages/student/Subscribe';

// Admin Imports
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLecturers from './pages/admin/AdminLecturers';
import AdminCourseManager from './pages/admin/AdminCourseManager';
import AdminProductManager from './pages/admin/ProductManager'; // The code from previous chat

// Lecturer Imports
// import LecturerLogin from './pages/lecturer/LecturerLogin';
import LecturerLayout from './components/layout/LecturerLayout';
import LecturerDashboard from './pages/lecturer/LecturerDashboard';
import LecturerCourses from './pages/lecturer/LecturerCourses'; // <--- NEW
import CreateQuiz from './pages/lecturer/CreateQuiz';           // <--- NEW
import LecturerProfile from './pages/lecturer/LecturerProfile'; // <--- NEW
import CreateCourse from './pages/lecturer/CreateCourse';
import EditCourse from './pages/lecturer/EditCourse';
import EditLesson from './pages/lecturer/EditLesson'; // Adjust path as needed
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

import ProtectedRoute from './components/ProtectedRoute';

// Marketplace Imports

import { CartProvider } from './context/CartContext'; // <--- IMPORT
import Marketplace from './pages/public/Marketplace'; // <--- IMPORT
import MyLibrary from './pages/student/MyLibrary';    // <--- IMPORT
import ProductDetail from './pages/public/ProductDetail'; // <--- Import this


function AppRoutes() {
    return (
        <Routes>
            {/* --- PUBLIC ROUTES --- */}
            <Route path="/" element={<Home />} />
             <Route path="/login" element={<Login />} />
             <Route path="/register" element={<Register />} />
             <Route path="/lecturer/login" element={<Login />} />
             <Route path="/admin/login" element={<Login />} />
             <Route path="/courses" element={<Courses />} />
             <Route path="/courses/:id" element={<CourseDetail />} />
             <Route path="/webinars" element={<LiveSchedule />} />
             <Route path="/plant-scanner" element={<PlantScanner />} />
             <Route path="/marketplace" element={<Marketplace />} /> {/* <--- NEW PUBLIC ROUTE */}
             <Route path="/marketplace/:id" element={<ProductDetail />} />
             <Route path="/instructor/:slug" element={<LecturerPublicProfile />} />
             <Route path="/contact" element={<Contact />} />
             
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
                <Route path="webinars/create" element={<CreateWebinar/>} />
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
                    {/* <Route path="create-course" element={<CreateCourse />} /> */}
                    {/* New Routes */}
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

                </Route>
            </Route>

            {/* Fallback for 404s */}
            <Route path="*" element={<div className="text-center p-10">404 - Page Not Found</div>} />

        </Routes>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <SettingsProvider>
                    <CartProvider>
                        <AppRoutes />
                    </CartProvider>
                </SettingsProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;