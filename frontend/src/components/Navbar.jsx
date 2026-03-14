import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();
  const location = useLocation();

  // Helper function to highlight the active tab
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full bg-[#030014]/60 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between transition-all duration-300 z-50">
      
      {/* Brand & Logo */}
      <Link to="/home" className="group flex items-center gap-3">
        {/* Glowing Shield Icon */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-all duration-300">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
          Plagiarism Portal
        </h1>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center space-x-2 md:space-x-4">
        <Link 
          to="/home" 
          className={`text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 ${
            isActive('/home') 
              ? 'bg-white/10 text-white shadow-inner border border-white/5' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Dashboard
        </Link>
        
        <Link 
          to="/create-test" 
          className={`text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 ${
            isActive('/create-test') 
              ? 'bg-white/10 text-white shadow-inner border border-white/5' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Initialize Test
        </Link>
        
        <Link 
          to="/test-similarity" 
          className={`text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 ${
            isActive('/test-similarity') 
              ? 'bg-white/10 text-white shadow-inner border border-white/5' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Network Analysis
        </Link>

        {/* Vertical Divider */}
        <div className="w-px h-6 bg-white/10 mx-2 hidden md:block"></div>

        {/* Disconnect / Logout Button */}
        <button 
          onClick={logout} 
          className="group flex items-center gap-2 text-sm font-medium text-rose-400/90 hover:text-rose-300 px-4 py-2 rounded-lg hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all duration-300"
        >
          <span>Disconnect</span>
          <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </nav>
  );
}