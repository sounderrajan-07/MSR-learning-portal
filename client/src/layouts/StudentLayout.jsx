import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Code2,
  ClipboardCheck,
  Trophy,
  User,
  LogOut,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Zap,
  Search,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { api } from '../services/api';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { PomodoroWidget } from '../components/student/PomodoroWidget';
import { AiAssistantWidget } from '../components/student/AiAssistantWidget';
import { CommandPalette } from '../components/ui/CommandPalette';

const NAV_ITEMS = [
  { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/student/courses', label: 'My Courses', icon: BookOpen },
  { to: '/student/playground', label: 'Coding Playground', icon: Code2 },
  { to: '/student/assignments', label: 'Assignments', icon: ClipboardCheck },
  { to: '/student/achievements', label: 'Achievements', icon: Trophy },
  { to: '/student/profile', label: 'Profile', icon: User },
];

export default function StudentLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [globalQuery, setGlobalQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);

  const handleGlobalSearch = async (q) => {
    setGlobalQuery(q);
    if (q.trim().length < 2) {
      setSearchResults(null);
      return;
    }
    const res = await api.get('/search', { params: { q } });
    setSearchResults(res.data.data);
  };

  useEffect(() => {
    api
      .get('/student/notifications')
      .then((res) => {
        setNotifications(res.data.data.notifications || []);
        setUnreadCount(res.data.data.unreadCount || 0);
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const markAllRead = async () => {
    await api.patch('/student/notifications/read-all');
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800">
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          {(!collapsed || isMobile) && (
            <span className="font-bold text-sm text-slate-900 dark:text-white truncate">MSR Portal</span>
          )}
        </div>
        {isMobile ? (
          <button onClick={() => setMobileOpen(false)} aria-label="Close sidebar" className="p-1.5 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle sidebar"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        )}
      </div>

      <nav className="flex-1 p-3 space-y-1.5">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`
            }
          >
            <item.icon className="w-4 h-4 shrink-0" />
            {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-100 dark:border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {(!collapsed || isMobile) && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0B1120] text-slate-800 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 76 : 248 }}
        transition={{ duration: 0.2 }}
        className="hidden lg:block shrink-0 sticky top-0 h-screen"
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-slate-900/50" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              className="relative w-64 h-full z-10"
            >
              <SidebarContent isMobile />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5" />
              Level {user?.level || 1} · {user?.xp || 0} XP
            </div>
            <div className="relative hidden md:block">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={globalQuery}
                onChange={(e) => handleGlobalSearch(e.target.value)}
                placeholder="Search lessons & problems..."
                className="pl-8 pr-3 py-1.5 w-56 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {searchResults && (
                <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-3 z-50 text-xs space-y-2">
                  {searchResults.lessons.map((l) => (
                    <NavLink
                      key={l._id}
                      to={`/student/courses/${l.course}/lessons/${l._id}`}
                      onClick={() => setSearchResults(null)}
                      className="block p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-800"
                    >
                      Lesson Day {l.dayNumber}: {l.title}
                    </NavLink>
                  ))}
                  {searchResults.problems.map((p) => (
                    <NavLink
                      key={p._id}
                      to={`/student/courses/${p.course}/problems`}
                      onClick={() => setSearchResults(null)}
                      className="block p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-800"
                    >
                      Problem: {p.title}
                    </NavLink>
                  ))}
                  {searchResults.lessons.length === 0 && searchResults.problems.length === 0 && (
                    <p className="text-slate-400 text-center py-2">No matches</p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Search lessons and problems"
              className="md:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              <Search className="w-4 h-4" />
            </button>
            <PomodoroWidget />
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((v) => !v)}
                aria-label="Notifications"
                className="relative min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-slate-800"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="fixed sm:absolute left-4 right-4 sm:left-auto sm:right-0 mt-2 sm:w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-3 z-50">
                  <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-semibold">Notifications</span>
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-xs text-blue-600 hover:underline">
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-500 py-6 text-center">No notifications yet</p>
                    ) : (
                      notifications.map((n) => (
                        <div key={n._id} className={`p-2.5 text-xs ${!n.read ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''}`}>
                          <p className="font-semibold text-slate-800 dark:text-slate-100">{n.title}</p>
                          <p className="text-slate-500 dark:text-slate-400 mt-0.5">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <ThemeToggle />

            <NavLink
              to="/student/profile"
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <div className="w-7 h-7 rounded-full bg-blue-700 text-white text-xs font-bold flex items-center justify-center">
                {user?.name?.[0]?.toUpperCase() || 'S'}
              </div>
              <span className="hidden sm:inline text-xs font-medium">{user?.name}</span>
            </NavLink>
          </div>
        </header>

        {/* Mobile Expandable Global Search Bar */}
        {mobileSearchOpen && (
          <div className="md:hidden px-4 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 relative z-30">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                autoFocus
                value={globalQuery}
                onChange={(e) => handleGlobalSearch(e.target.value)}
                placeholder="Search lessons & problems..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
            </div>
            {searchResults && (
              <div className="mt-2 rounded-xl bg-slate-50 dark:bg-slate-800 p-2 space-y-1 text-xs max-h-52 overflow-y-auto">
                {searchResults.lessons.map((l) => (
                  <NavLink
                    key={l._id}
                    to={`/student/courses/${l.course}/lessons/${l._id}`}
                    onClick={() => {
                      setSearchResults(null);
                      setMobileSearchOpen(false);
                    }}
                    className="block p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-700"
                  >
                    Day {l.dayNumber}: {l.title}
                  </NavLink>
                ))}
                {searchResults.problems.map((p) => (
                  <NavLink
                    key={p._id}
                    to={`/student/courses/${p.course}/problems`}
                    onClick={() => {
                      setSearchResults(null);
                      setMobileSearchOpen(false);
                    }}
                    className="block p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-700"
                  >
                    Problem: {p.title}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
        <AiAssistantWidget />
        <CommandPalette role="student" />

        {/* Mobile Bottom Navigation Bar */}
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 px-1"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          {NAV_ITEMS.slice(0, 5).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[10px] font-semibold transition-colors ${
                  isActive ? 'text-blue-700 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="truncate max-w-[60px]">{item.label.split(' ')[0]}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
