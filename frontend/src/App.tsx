import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'sonner';

// Layout
import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import AboutPage from './pages/public/AboutPage';
import SDGPage from './pages/public/SDGPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// User Pages
import Dashboard from './pages/user/Dashboard';
import Profile from './pages/user/Profile';
import Settings from './pages/user/Settings';
import Notifications from './pages/user/Notifications';

// Social Pages
import Forum from './pages/social/Forum';
import PostView from './pages/social/PostView';
import NewPost from './pages/social/NewPost';
import GroupsList from './pages/social/GroupsList';
import GroupDetails from './pages/social/GroupDetails';
import Chat from './pages/social/Chat';
import SpecialistDirectory from './pages/social/SpecialistDirectory';
import SpecialistProfile from './pages/social/SpecialistProfile';

// Marketplace Pages
import ProductsListing from './pages/marketplace/ProductsListing';
import ProductDetails from './pages/marketplace/ProductDetails';
import ShoppingCart from './pages/marketplace/ShoppingCart';
import Checkout from './pages/marketplace/Checkout';
import SellerDashboard from './pages/marketplace/SellerDashboard';
import AddProduct from './pages/marketplace/AddProduct';
import OrdersList from './pages/marketplace/OrdersList';

// Environmental Pages
import InitiativesList from './pages/environmental/InitiativesList';
import InitiativeDetails from './pages/environmental/InitiativeDetails';
import CreateInitiative from './pages/environmental/CreateInitiative';
import MyInitiatives from './pages/environmental/MyInitiatives';
import EventsCalendar from './pages/environmental/EventsCalendar';
import EventDetails from './pages/environmental/EventDetails';

// Content Pages
import ArticlesList from './pages/content/ArticlesList';
import ArticleDetails from './pages/content/ArticleDetails';
import GuidesList from './pages/content/GuidesList';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UsersManagement from './pages/admin/UsersManagement';
import ProductApprovals from './pages/admin/ProductApprovals';
import InitiativesManagement from './pages/admin/InitiativesManagement';
import Reports from './pages/admin/Reports';
import KPIsPage from './pages/admin/KPIsPage';

// Protected Route Component
import ProtectedRoute from './components/auth/ProtectedRoute';
import ChatBot from './components/ChatBot/ChatBot';

export default function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <Router>
          <Toaster position="top-right" richColors />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/sdg" element={<SDGPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* User Routes */}
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/profile/:userId?" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />

              {/* Social Routes */}
              <Route path="/forum" element={<Forum />} />
              <Route path="/forum/:category" element={<Forum />} />
              <Route path="/forum/new-post" element={<ProtectedRoute><NewPost /></ProtectedRoute>} />
              <Route path="/post/:postId" element={<PostView />} />
              <Route path="/groups" element={<ProtectedRoute><GroupsList /></ProtectedRoute>} />
              <Route path="/groups/:groupId" element={<ProtectedRoute><GroupDetails /></ProtectedRoute>} />
              <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
              <Route path="/specialists" element={<SpecialistDirectory />} />
              <Route path="/specialists/:specialistId" element={<SpecialistProfile />} />

              {/* Marketplace Routes */}
              <Route path="/marketplace" element={<ProductsListing />} />
              <Route path="/marketplace/product/:productId" element={<ProductDetails />} />
              <Route path="/cart" element={<ProtectedRoute><ShoppingCart /></ProtectedRoute>} />
              <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
              <Route path="/seller/dashboard" element={<ProtectedRoute roles={['SELLER', 'ADMIN']}><SellerDashboard /></ProtectedRoute>} />
              <Route path="/seller/add-product" element={<ProtectedRoute roles={['SELLER', 'ADMIN']}><AddProduct /></ProtectedRoute>} />
              <Route path="/seller/orders" element={<ProtectedRoute roles={['SELLER', 'ADMIN']}><OrdersList /></ProtectedRoute>} />

              {/* Environmental Routes */}
              <Route path="/initiatives" element={<InitiativesList />} />
              <Route path="/initiatives/:initiativeId" element={<InitiativeDetails />} />
              <Route path="/initiatives/create" element={<ProtectedRoute><CreateInitiative /></ProtectedRoute>} />
              <Route path="/my-initiatives" element={<ProtectedRoute><MyInitiatives /></ProtectedRoute>} />
              <Route path="/events" element={<EventsCalendar />} />
              <Route path="/events/:eventId" element={<EventDetails />} />

              {/* Content Routes */}
              <Route path="/articles" element={<ArticlesList />} />
              <Route path="/articles/:articleId" element={<ArticleDetails />} />
              <Route path="/guides" element={<GuidesList />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/users" element={<ProtectedRoute roles={['ADMIN']}><UsersManagement /></ProtectedRoute>} />
              <Route path="/admin/products" element={<ProtectedRoute roles={['ADMIN']}><ProductApprovals /></ProtectedRoute>} />
              <Route path="/admin/initiatives" element={<ProtectedRoute roles={['ADMIN']}><InitiativesManagement /></ProtectedRoute>} />
              <Route path="/admin/reports" element={<ProtectedRoute roles={['ADMIN']}><Reports /></ProtectedRoute>} />
              <Route path="/admin/kpis" element={<ProtectedRoute roles={['ADMIN']}><KPIsPage /></ProtectedRoute>} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ChatBot />
        </Router>
      </AuthProvider>
    </Provider>
  );
}
