import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages publiques
import Login    from './pages/Login';
import Register from './pages/Register';

// Pages client
import Onboarding  from './pages/Onboarding';
import Dashboard   from './pages/Dashboard';
import MuscleWiki  from './pages/MuscleWiki';
import Sport       from './pages/Sport';
import Nutrition   from './pages/Nutrition';
import Health      from './pages/Health';
import Articles    from './pages/Articles';
import Statistics  from './pages/Statistics';
import Profile     from './pages/Profile';

// Pages admin
import AdminDashboard  from './pages/admin/AdminDashboard';
import AdminExercises  from './pages/admin/AdminExercises';
import AdminFoods      from './pages/admin/AdminFoods';
import AdminClients    from './pages/admin/AdminClients';
import AdminArticles   from './pages/admin/AdminArticles';

// Layouts
import MainLayout  from './components/Layout/MainLayout';
import AdminLayout from './components/Layout/AdminLayout';

function AppRoutes() {
    const { user } = useAuth();

    const PrivateRoute = ({ children }) =>
        user ? children : <Navigate to="/login" />;

    const PublicRoute = ({ children }) =>
        !user ? children : <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} />;

    const AdminRoute = ({ children }) =>
        user?.role === 'admin' ? children : <Navigate to="/dashboard" />;

    const WithLayout = ({ component: C }) => (
        <PrivateRoute>
            <MainLayout><C /></MainLayout>
        </PrivateRoute>
    );

    const WithAdmin = ({ component: C }) => (
        <AdminRoute>
            <AdminLayout><C /></AdminLayout>
        </AdminRoute>
    );

    return (
        <>
            <Toaster position="top-right" />
            <Routes>
                {/* Publiques */}
                <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
                <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

                {/* Onboarding */}
                <Route path="/onboarding" element={<PrivateRoute><Onboarding /></PrivateRoute>} />

                {/* Client */}
                <Route path="/dashboard"  element={<WithLayout component={Dashboard} />} />
                <Route path="/musclewiki" element={<WithLayout component={MuscleWiki} />} />
                <Route path="/sport"      element={<WithLayout component={Sport} />} />
                <Route path="/nutrition"  element={<WithLayout component={Nutrition} />} />
                <Route path="/health"     element={<WithLayout component={Health} />} />
                <Route path="/articles"   element={<WithLayout component={Articles} />} />
                <Route path="/statistics" element={<WithLayout component={Statistics} />} />
                <Route path="/profile"    element={<WithLayout component={Profile} />} />

                {/* Admin */}
                <Route path="/admin"           element={<WithAdmin component={AdminDashboard} />} />
                <Route path="/admin/exercises" element={<WithAdmin component={AdminExercises} />} />
                <Route path="/admin/foods"     element={<WithAdmin component={AdminFoods} />} />
                <Route path="/admin/clients"   element={<WithAdmin component={AdminClients} />} />
                <Route path="/admin/articles"  element={<WithAdmin component={AdminArticles} />} />

                <Route path="/" element={
                    user?.role === 'admin'
                        ? <Navigate to="/admin" />
                        : <Navigate to="/dashboard" />
                } />
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
}