import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '../contexts/AuthContext';

const NAV_LINKS = [
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Features', to: '/features' },
  { label: 'Responsible Disposal', to: '/responsible-disposal' },
  { label: 'About', to: '/about' },
];

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F3] dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9]">
      <header className="sticky top-0 z-30 bg-[#F8F8F3]/95 dark:bg-[#151B18]/95 backdrop-blur-sm border-b border-[#DCE7DE] dark:border-[#354239]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <Link to="/" onClick={() => setMobileOpen(false)} className="shrink-0">
            <BrandLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#214E3D] dark:text-[#7BAE8D] underline underline-offset-4'
                      : 'text-[#252A27]/75 dark:text-[#A6B2A8] hover:text-[#214E3D] dark:hover:text-[#7BAE8D] hover:underline hover:underline-offset-4'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <ThemeToggle />
            {user ? (
              <Link
                to="/dashboard"
                className="px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] transition-colors whitespace-nowrap shrink-0"
              >
                Open Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/sign-in"
                  className="px-3.5 py-2 text-sm font-medium rounded-md text-[#252A27] dark:text-[#E8EEE9] hover:bg-[#DCE7DE]/50 dark:hover:bg-[#202923] transition-colors whitespace-nowrap shrink-0"
                >
                  Sign In
                </Link>
                <Link
                  to="/sign-up"
                  className="px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] transition-colors whitespace-nowrap shrink-0"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] text-[#252A27] dark:text-[#E8EEE9]"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#151B18] px-4 py-4 space-y-3">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block py-1.5 text-sm font-medium ${
                    isActive
                      ? 'text-[#214E3D] dark:text-[#7BAE8D]'
                      : 'text-[#252A27]/80 dark:text-[#A6B2A8]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-[#DCE7DE] dark:border-[#354239] flex flex-col gap-2">
              {user ? (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] dark:bg-[#7BAE8D] dark:text-[#151B18]"
                >
                  Open Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/sign-in"
                    onClick={() => setMobileOpen(false)}
                    className="w-full text-center px-4 py-2 text-sm font-medium rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] text-[#252A27] dark:text-[#E8EEE9]"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/sign-up"
                    onClick={() => setMobileOpen(false)}
                    className="w-full text-center px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] dark:bg-[#7BAE8D] dark:text-[#151B18]"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-3">
              <BrandLogo />
              <p className="text-sm text-[#252A27]/75 dark:text-[#A6B2A8] max-w-md leading-relaxed">
                MediCycle helps households organise home medicine inventories, stay aware of upcoming expiry dates, and track responsible disposal routes.
              </p>
              <p className="text-xs text-[#252A27]/60 dark:text-[#A6B2A8]/80 max-w-md leading-relaxed">
                MediCycle is an inventory and expiry management tool, not a medical advice service. Always consult a qualified healthcare professional or pharmacist regarding medication use and local disposal options.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#252A27]/60 dark:text-[#A6B2A8] mb-3">
                Platform
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/how-it-works" className="hover:text-[#214E3D] dark:hover:text-[#7BAE8D]">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link to="/features" className="hover:text-[#214E3D] dark:hover:text-[#7BAE8D]">
                    Features
                  </Link>
                </li>
                <li>
                  <Link to="/responsible-disposal" className="hover:text-[#214E3D] dark:hover:text-[#7BAE8D]">
                    Responsible Disposal
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#214E3D] dark:hover:text-[#7BAE8D]">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#252A27]/60 dark:text-[#A6B2A8] mb-3">
                Trust &amp; Legal
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/privacy-policy" className="hover:text-[#214E3D] dark:hover:text-[#7BAE8D]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-[#214E3D] dark:hover:text-[#7BAE8D]">
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/sign-in" className="hover:text-[#214E3D] dark:hover:text-[#7BAE8D]">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/sign-up" className="hover:text-[#214E3D] dark:hover:text-[#7BAE8D]">
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#DCE7DE] dark:border-[#354239] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#252A27]/60 dark:text-[#A6B2A8]/80">
            <span>&copy; {new Date().getFullYear()} MediCycle. All rights reserved.</span>
            <span>Built for clear medicine inventory and responsible disposal awareness.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
