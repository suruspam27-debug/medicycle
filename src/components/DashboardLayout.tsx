import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Bell,
  Calendar,
  CheckCheck,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Pill,
  Recycle,
  Settings,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAuth } from '../contexts/AuthContext';
import { AppNotification } from '../types/database';
import { formatReadableDate } from '../lib/expiry';

const SIDEBAR_LINKS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Medicines', to: '/dashboard/medicines', icon: Pill, end: false },
  { label: 'Expiry Calendar', to: '/dashboard/calendar', icon: Calendar, end: false },
  { label: 'Disposal Tracker', to: '/dashboard/disposal', icon: Recycle, end: false },
  { label: 'Collection Points', to: '/dashboard/collection-points', icon: MapPin, end: false },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings, end: false },
];

interface DashboardLayoutProps {
  notifications: AppNotification[];
  unreadCount: number;
  onMarkRead: (id: string) => Promise<void>;
  onMarkAllRead: () => Promise<void>;
}

export function DashboardLayout({
  notifications,
  unreadCount,
  onMarkRead,
  onMarkAllRead,
}: DashboardLayoutProps) {
  const { profile, user, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F8F8F3] text-[#252A27] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 border-r border-[#DCE7DE] bg-white shrink-0">
        <div className="h-16 px-6 flex items-center border-b border-[#DCE7DE]">
          <Link to="/dashboard">
            <BrandLogo />
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#214E3D] text-[#F8F8F3]'
                      : 'text-[#252A27]/80 hover:bg-[#DCE7DE]/50 hover:text-[#214E3D]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#DCE7DE] space-y-3">
          <div className="px-3 py-2 rounded-md bg-[#F8F8F3] border border-[#DCE7DE]">
            <p className="text-xs font-medium text-[#252A27] truncate">
              {profile?.full_name || 'MediCycle Member'}
            </p>
            <p className="text-xs text-[#252A27]/60 truncate">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-md text-[#252A27]/80 hover:bg-[#DCE7DE]/50 hover:text-[#C65B55] transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#252A27]/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-50 w-64 bg-white h-full flex flex-col border-r border-[#DCE7DE]">
            <div className="h-16 px-5 flex items-center justify-between border-b border-[#DCE7DE]">
              <BrandLogo />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 rounded-md text-[#252A27]/70"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1">
              {SIDEBAR_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md ${
                        isActive
                          ? 'bg-[#214E3D] text-[#F8F8F3]'
                          : 'text-[#252A27]/80 hover:bg-[#DCE7DE]/50'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
            <div className="p-4 border-t border-[#DCE7DE]">
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-md text-[#C65B55] hover:bg-[#C65B55]/10"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#DCE7DE] px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-md border border-[#DCE7DE]"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-xs sm:text-sm text-[#252A27]/65">
              Personal Medicine Inventory Workspace
            </span>
          </div>

          {/* In-App Notification Centre */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative p-2 rounded-md border border-[#DCE7DE] hover:bg-[#F8F8F3] transition-colors"
              aria-label="In-app expiry notifications"
            >
              <Bell className="w-4 h-4 text-[#252A27]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-semibold tabular-nums bg-[#C65B55] text-white rounded">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#DCE7DE] rounded-md shadow-sm z-40">
                <div className="px-4 py-3 border-b border-[#DCE7DE] flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold">Expiry Reminders</h3>
                    <p className="text-[11px] text-[#252A27]/60">
                      In-app alerts (30d, 7d, 1d, expiry day)
                    </p>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#214E3D] hover:underline"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-[#DCE7DE]">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#252A27]/65">
                      No expiry reminders right now. Alerts appear here when medicines enter 30-day, 7-day, 1-day, or same-day expiry windows.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3.5 text-xs space-y-1 ${
                          n.is_read ? 'bg-white' : 'bg-[#DCE7DE]/25'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold text-[#252A27]">{n.title}</p>
                          {!n.is_read && (
                            <button
                              type="button"
                              onClick={() => onMarkRead(n.id)}
                              className="text-[11px] text-[#214E3D] hover:underline shrink-0"
                            >
                              Mark read
                            </button>
                          )}
                        </div>
                        <p className="text-[#252A27]/75 leading-relaxed">{n.message}</p>
                        <p className="text-[11px] text-[#252A27]/50 tabular-nums">
                          {formatReadableDate(n.created_at)}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="bg-[#DCE7DE]/45 border-b border-[#DCE7DE] px-4 sm:px-6 py-2 text-xs text-[#214E3D]">
          MediCycle helps track medicine inventory and expiry dates. It does not provide medical advice—never consume expired medicines.
        </div>

        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
