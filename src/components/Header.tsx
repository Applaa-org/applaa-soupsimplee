import { Link } from '@tanstack/react-router';
import { cn } from '@/lib/utils';
import { Soup, Home, BookOpen, Info, Mail } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b border-orange-100/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Soup className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
              SoupSimple
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors font-medium group"
              activeProps={{ className: "text-orange-600" }}
            >
              <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Home</span>
            </Link>
            <Link 
              to="/recipes" 
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors font-medium group"
              activeProps={{ className: "text-orange-600" }}
            >
              <BookOpen className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Recipes</span>
            </Link>
            <Link 
              to="/about" 
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors font-medium group"
              activeProps={{ className: "text-orange-600" }}
            >
              <Info className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>About</span>
            </Link>
            <Link 
              to="/contact" 
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors font-medium group"
              activeProps={{ className: "text-orange-600" }}
            >
              <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Contact</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}