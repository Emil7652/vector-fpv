import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Plane,
  FileText,
  Camera,
  Calendar,
  Handshake,
  Map,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';

const navItems = [
  { path: '/admin', label: 'Обзор', icon: LayoutDashboard, exact: true },
  { path: '/admin/team', label: 'Команда', icon: Users },
  { path: '/admin/fleet', label: 'Флот', icon: Plane },
  { path: '/admin/news', label: 'Новости', icon: FileText },
  { path: '/admin/media', label: 'Медиа', icon: Camera },
  { path: '/admin/events', label: 'События', icon: Calendar },
  { path: '/admin/partners', label: 'Партнёры', icon: Handshake },
  { path: '/admin/roadmap', label: 'Дорожная карта', icon: Map },
];

const bottomNavItems = [
  { path: '/admin/settings', label: 'Настройки', icon: Settings },
];

export function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-surface border-b border-border-subtle z-40 md:hidden flex items-center justify-between px-4">
        <span className="font-display font-bold text-lg text-white">ATLANT CONTROL</span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-muted hover:text-white"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

            {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 w-64 bg-surface border-r border-border-subtle z-40
          transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full pt-20 md:pt-0">
          {/* Header */}
          <div className="p-6 border-b border-border-subtle hidden md:block">
            <h1 className="font-display font-bold text-lg text-white">ATLANT CONTROL</h1>
            <p className="font-mono text-xs text-muted mt-1">Панель управления</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.exact}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) => `
                      flex items-center gap-3 px-4 py-3 rounded-md
                      text-sm font-mono tracking-wide
                      transition-colors duration-200
                      ${isActive 
                        ? 'bg-accent/10 text-accent' 
                        : 'text-muted hover:text-white hover:bg-surface-hover'
                      }
                    `}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="border-t border-border-subtle my-4" />

            <ul className="space-y-1">
              {bottomNavItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) => `
                      flex items-center gap-3 px-4 py-3 rounded-md
                      text-sm font-mono tracking-wide
                      transition-colors duration-200
                      ${isActive 
                        ? 'bg-accent/10 text-accent' 
                        : 'text-muted hover:text-white hover:bg-surface-hover'
                      }
                    `}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-border-subtle">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-md text-sm font-mono tracking-wide text-muted hover:text-white hover:bg-surface-hover transition-colors"
            >
              <LogOut className="w-5 h-5" />
              ВЫЙТИ
            </button>
          </div>
                </div>
      </aside>
    </>
  );
}