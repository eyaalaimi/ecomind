import { Link } from 'react-router-dom';
import { Leaf, Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-500" />
              <span className="text-green-500">ECOMIND</span>
            </div>
            <p className="text-gray-400">
              Supporting mental well-being, social connection, and environmental action.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><Link to="/forum" className="text-gray-400 hover:text-white transition">Forum</Link></li>
              <li><Link to="/marketplace" className="text-gray-400 hover:text-white transition">Marketplace</Link></li>
              <li><Link to="/initiatives" className="text-gray-400 hover:text-white transition">Initiatives</Link></li>
              <li><Link to="/specialists" className="text-gray-400 hover:text-white transition">Specialists</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/articles" className="text-gray-400 hover:text-white transition">Articles</Link></li>
              <li><Link to="/guides" className="text-gray-400 hover:text-white transition">Guides</Link></li>
              <li><Link to="/events" className="text-gray-400 hover:text-white transition">Events</Link></li>
              <li><Link to="/sdg" className="text-gray-400 hover:text-white transition">SDG Alignment</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white mb-4">About</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition">About Us</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Ecomind. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
