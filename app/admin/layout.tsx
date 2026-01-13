"use client";

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isAdmin, usuario, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push('/login');
    }
  }, [isAuthenticated, isAdmin, router]);

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  const menuItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/admin/usuarios', label: 'Usuarios', icon: '👥' },
    { href: '/admin/productos', label: 'Productos', icon: '👕' },
    { href: '/admin/contactos', label: 'Mensajes', icon: '✉️' },
  ];

  return (
    <div className="flex min-h-screen bg-secondary">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-primary border-b border-white/5 px-4 py-4 flex items-center justify-between z-50">
        <div className="flex items-center gap-3">
          <Image
            src="/Toxxic/images/logoxx.png"
            alt="Toxxic Admin"
            width={32}
            height={32}
            className="h-8 w-auto"
          />
          <span className="text-lg font-black text-accent tracking-tight uppercase">
            ADMIN
          </span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-10 h-10 flex items-center justify-center"
        >
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {sidebarOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:sticky top-0 left-0 h-screen w-72 bg-primary flex flex-col border-r border-white/5 transition-transform duration-300 z-50`}>
        {/* Logo (Desktop) */}
        <div className="hidden lg:block p-8 border-b border-white/5">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <Image
              src="/Toxxic/images/logoxx.png"
              alt="Toxxic Admin"
              width={40}
              height={40}
              className="h-10 w-auto"
            />
            <span className="text-xl font-black text-accent tracking-tight uppercase">
              ADMIN
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 mt-20 lg:mt-0">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${pathname === item.href
                  ? 'bg-accent text-primary shadow-lg shadow-accent/20'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-bold text-sm uppercase tracking-wider">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* User Info & Logout */}
        <div className="p-6 border-t border-white/5">
          <div className="mb-4 p-4 bg-white/5 rounded-2xl">
            <p className="text-white font-bold text-sm mb-1 truncate">
              {usuario?.nombres} {usuario?.apellidos}
            </p>
            <p className="text-accent text-xs uppercase tracking-wider font-bold">
              {usuario?.rolDescripcion}
            </p>
          </div>
          <button
            onClick={() => {
              setSidebarOpen(false);
              logout();
            }}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all duration-300 font-bold text-sm uppercase tracking-wider"
          >
            <span>🚪</span>
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 lg:p-8 mt-16 lg:mt-0 overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}
