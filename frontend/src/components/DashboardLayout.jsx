import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: 'space_dashboard', end: true },
  { to: '/dashboard/explore', label: 'Explore Careers', icon: 'explore' },
  { to: '/dashboard/roadmap', label: 'My Roadmap', icon: 'route' },
  { to: '/dashboard/quiz', label: '2-Min Quiz', icon: 'quiz' },
  { to: '/dashboard/profile', label: 'Profile & Settings', icon: 'person' },
];

export default function DashboardLayout({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const isDark =
      localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setIsDarkMode(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const firstName = user?.name?.split(' ')[0] || 'Explorer';
  const initials = (user?.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const SidebarContent = ({ onNavigate }) => (
    <div className="flex flex-col h-full justify-between py-6 px-4">
      <div>
        {/* Brand */}
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-1.5 px-3 mb-8"
        >
          <span className="font-display-lg text-title-md font-bold text-deep-indigo dark:text-surface-white tracking-tight flex items-center">
            <span className="text-coral-pulse">Un</span>Charted
            <span className="material-symbols-outlined ml-1 text-coral-pulse text-[18px]">
              arrow_forward_ios
            </span>
          </span>
        </Link>

        {/* Nav Links */}
        <nav className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-label-md transition-all duration-200 ${
                  isActive
                    ? 'sunrise-gradient text-on-primary shadow-md sunrise-shadow'
                    : 'text-on-surface-variant dark:text-surface-variant/80 hover:bg-surface-container dark:hover:bg-white/10 hover:text-deep-indigo dark:hover:text-surface-white'
                }`
              }
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom user card & logout */}
      <div className="border-t border-surface-container-highest dark:border-white/10 pt-4 mt-6 flex flex-col gap-3">
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-surface-container-low dark:bg-white/5">
          <div className="w-10 h-10 rounded-full sunrise-gradient flex items-center justify-center text-white font-bold text-sm shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="font-title-md text-label-md text-deep-indigo dark:text-surface-white font-semibold truncate">
              {user?.name || 'Student'}
            </p>
            <p className="text-label-sm text-on-surface-variant dark:text-surface-white/50 truncate">
              {user?.email}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-label-md text-error hover:bg-error-container/60 dark:hover:bg-error/15 transition-colors w-full"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background dark:bg-deep-indigo text-on-surface dark:text-surface-white flex transition-colors duration-300">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 xl:w-72 shrink-0 flex-col border-r border-surface-container-highest dark:border-white/10 bg-surface-white dark:bg-deep-indigo/95 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-deep-indigo/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-surface-white dark:bg-deep-indigo border-r border-surface-container-highest dark:border-white/10 shadow-2xl transform transition-transform duration-300 lg:hidden ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent onNavigate={() => setMobileNavOpen(false)} />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-20 glassmorphism border-b border-surface-container-highest dark:border-white/10 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden w-10 h-10 rounded-xl bg-surface-container dark:bg-white/10 flex items-center justify-center text-deep-indigo dark:text-surface-white shrink-0"
              aria-label="Open Navigation"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="min-w-0">
              <h1 className="font-headline-lg text-title-md sm:text-2xl font-bold text-deep-indigo dark:text-surface-white truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-label-sm text-on-surface-variant dark:text-surface-variant/70 truncate">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-label-md text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">home</span>
              <span>Landing</span>
            </Link>

            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl bg-surface-container dark:bg-white/10 flex items-center justify-center text-deep-indigo dark:text-surface-white hover:scale-105 active:scale-95 transition-all"
              aria-label="Toggle Theme"
            >
              <span className="material-symbols-outlined">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <Link
              to="/dashboard/profile"
              className="hidden sm:flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-surface-container-low dark:bg-white/10 border border-surface-variant/50 dark:border-white/10 hover:border-coral-pulse transition-colors"
            >
              <span className="w-7 h-7 rounded-full sunrise-gradient text-white text-xs font-bold flex items-center justify-center">
                {initials}
              </span>
              <span className="text-label-md font-semibold text-deep-indigo dark:text-surface-white">
                {firstName}
              </span>
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-container-max w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
