import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { Menu, X, ShoppingCart, Bell, User, LogOut, Settings, LayoutDashboard, MessageSquare, Leaf, Store, Calendar, FileText, Shield } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const unreadNotifications = useSelector((state: RootState) => state.notifications.unreadCount);

  const handleLogout = () => {
    logout();
    navigate('/');
    setProfileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-green-600" />
            <span className="text-green-600">ECOMIND</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/forum" className="text-gray-700 hover:text-green-600 transition">Forum</Link>
            <Link to="/marketplace" className="text-gray-700 hover:text-green-600 transition">Marketplace</Link>
            <Link to="/initiatives" className="text-gray-700 hover:text-green-600 transition">Initiatives</Link>
            <Link to="/events" className="text-gray-700 hover:text-green-600 transition">Events</Link>
            <Link to="/articles" className="text-gray-700 hover:text-green-600 transition">Articles</Link>
            <Link to="/specialists" className="text-gray-700 hover:text-green-600 transition">Specialists</Link>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {/* Cart */}
                <Link to="/cart" className="relative p-2 text-gray-700 hover:text-green-600 transition">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItems.length > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                      {cartItems.length}
                    </span>
                  )}
                </Link>

                {/* Notifications */}
                <Link to="/notifications" className="relative p-2 text-gray-700 hover:text-green-600 transition">
                  <Bell className="h-5 w-5" />
                  {unreadNotifications > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                      {unreadNotifications}
                    </span>
                  )}
                </Link>

                {/* Profile Menu */}
                <div className="relative">
                  <button
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center">
                        {user?.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <span className="hidden md:block text-gray-700">{user?.name}</span>
                  </button>

                  {profileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg py-2 border border-gray-200">
                      <div className="px-4 py-3 border-b border-gray-200">
                        <p className="text-gray-900">{user?.name}</p>
                        <p className="text-gray-500 text-sm">{user?.email}</p>
                        <div className="mt-2 flex items-center space-x-2">
                          <Leaf className="h-4 w-4 text-green-600" />
                          <span className="text-green-600">{user?.greenPoints} Green Points</span>
                        </div>
                      </div>
                      <Link
                        to="/dashboard"
                        className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                        onClick={() => setProfileMenuOpen(false)}
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                      <Link
                        to={`/profile/${user?.id}`}
                        className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                        onClick={() => setProfileMenuOpen(false)}
                      >
                        <User className="h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                      <Link
                        to="/chat"
                        className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                        onClick={() => setProfileMenuOpen(false)}
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span>Messages</span>
                      </Link>
                      {(user?.role === 'SELLER' || user?.role === 'ADMIN') && (
                        <Link
                          to="/seller/dashboard"
                          className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          <Store className="h-4 w-4" />
                          <span>Seller Dashboard</span>
                        </Link>
                      )}
                      {user?.role === 'ADMIN' && (
                        <Link
                          to="/admin"
                          className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          <Shield className="h-4 w-4" />
                          <span>Admin Panel</span>
                        </Link>
                      )}
                      <Link
                        to="/settings"
                        className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                        onClick={() => setProfileMenuOpen(false)}
                      >
                        <Settings className="h-4 w-4" />
                        <span>Settings</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-gray-100 transition w-full text-left"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-green-600 transition">Login</Link>
                <Link to="/register" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link to="/forum" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">Forum</Link>
            <Link to="/marketplace" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">Marketplace</Link>
            <Link to="/initiatives" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">Initiatives</Link>
            <Link to="/events" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">Events</Link>
            <Link to="/articles" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">Articles</Link>
            <Link to="/specialists" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">Specialists</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
