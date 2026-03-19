import React from 'react';
import { Menu, Briefcase, PlusCircle, Users, Zap } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  onNavigate: (view: any) => void;
  currentView: string;
  isLoggedIn: boolean;
  userProfile?: UserProfile;
  onLoginClick: () => void;
  onPricingClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView, isLoggedIn, userProfile, onLoginClick, onPricingClick }) => {
  return (
    <header className="bg-brand-primary text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => onNavigate('landing')}
          >
            <span className="font-bold text-2xl tracking-tight text-white group-hover:text-slate-100 transition-colors">
              Destin<span className="text-brand-accent">o</span>va
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => onNavigate('jobs')}
              className={`${currentView === 'jobs' ? 'text-brand-accent font-semibold' : 'text-gray-300 hover:text-white'} text-sm flex items-center gap-1 transition-colors`}
            >
              <Briefcase className="w-4 h-4" /> Job Wall
            </button>
             <button 
              onClick={() => onNavigate('talent-reg')}
              className={`${currentView === 'talent-reg' ? 'text-brand-accent font-semibold' : 'text-gray-300 hover:text-white'} text-sm flex items-center gap-1 transition-colors`}
            >
              <Users className="w-4 h-4" /> Per Talenti
            </button>
             <button 
              onClick={() => onNavigate('landing-dmo')}
              className={`${currentView === 'landing-dmo' ? 'text-brand-accent font-semibold' : 'text-gray-300 hover:text-white'} text-sm flex items-center gap-1 transition-colors`}
            >
              <Users className="w-4 h-4" /> Per Aziende
            </button>
            <button 
                onClick={onPricingClick}
                className="text-amber-400 hover:text-amber-300 transition-colors text-sm font-bold flex items-center gap-1"
            >
              <Zap className="w-4 h-4" /> Pricing
            </button>
          </nav>

          {/* Action / Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onNavigate('post-job')}
              className={`hidden md:flex items-center space-x-2 px-4 py-2 rounded-full transition-all border ${
                currentView === 'post-job' 
                  ? 'bg-brand-accent text-white border-brand-accent' 
                  : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Pubblica Bando</span>
            </button>
            
            <div className="h-6 w-px bg-slate-700 hidden md:block"></div>

            {isLoggedIn && userProfile ? (
                 <button 
                    onClick={() => onNavigate(userProfile.role === 'admin' ? 'admin-dashboard' : 'dashboard')}
                    className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full transition-colors border ${currentView === 'dashboard' || currentView === 'admin-dashboard' ? 'bg-slate-800 border-brand-accent text-brand-accent' : 'bg-transparent border-transparent hover:bg-slate-800'}`}
                 >
                    <div className="w-6 h-6 rounded-full bg-brand-accent flex items-center justify-center font-bold text-white text-xs uppercase">
                        {userProfile.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium">{userProfile.role === 'admin' ? 'Admin Panel' : 'Area Personale'}</span>
                </button>
            ) : (
                <button 
                    onClick={onLoginClick}
                    className="hidden md:flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                >
                    <span className="text-sm font-medium">Login</span>
                </button>
            )}
            
            <button className="md:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-800">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;