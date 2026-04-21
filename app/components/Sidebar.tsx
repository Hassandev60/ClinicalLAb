"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { 
  LayoutDashboard, Users, FileText, 
  LogOut, Stethoscope, Menu, X, AlertCircle
} from 'lucide-react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false); // Modal State
  const pathname = usePathname();
  const { data: session } = useSession();

  const menuItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Patients', href: '/patients', icon: Users },
    { name: 'Reports', href: '/reports', icon: FileText },
  ];

  const toggleSidebar = () => setIsOpen(!isOpen);

  const getInitials = (name: string) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '??';
  };

  return (
    <>
      {/* 1. LOGOUT CONFIRMATION MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl transform animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <AlertCircle size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-900 text-center mb-2">End Session?</h3>
            <p className="text-slate-500 text-center font-medium mb-8">
              Are you sure you want to log out of the clinical portal?
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={() => signOut({ callbackUrl: '/login' })}
                className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-bold hover:bg-red-600 shadow-lg shadow-red-200 transition-all"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE HAMBURGER BUTTON */}
      <button 
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-md shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* OVERLAY FOR MOBILE */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* SIDEBAR CONTAINER */}
      <aside className={`
        fixed left-0 top-0 h-screen z-40 bg-[#0f172a] text-slate-300 border-r border-slate-800 p-4 transition-transform duration-300 ease-in-out
        w-64 flex flex-col
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-3 mb-10 mt-2">
          <div className="bg-blue-600 p-2 rounded-lg shrink-0">
            <Stethoscope className="text-white" size={22} />
          </div>
          <h1 className="text-lg font-black text-white tracking-tight">ClinicPro</h1>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto">
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-[2px] mb-4">
            Main Menu
          </p>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                  isActive 
                  ? "bg-blue-600 text-white font-bold shadow-lg shadow-blue-900/20" 
                  : "hover:bg-slate-800 hover:text-white"
                }`}
              >
                <item.icon size={20} className={isActive ? "text-white" : "text-slate-400 group-hover:text-white"} />
                <span className="text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User / Logout Section */}
        <div className="pt-4 mt-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-3 py-3 mb-4 bg-slate-800/40 rounded-2xl border border-slate-700/50">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-sm font-black text-white shadow-inner">
              {getInitials(session?.user?.name || 'User')}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">
                {session?.user?.name || 'Loading...'}
              </p>
              <p className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
                {(session?.user as any)?.role || 'Staff'}
              </p>
            </div>
          </div>
          
          {/* LOGOUT BUTTON TRIGGERS MODAL */}
          <button 
            onClick={() => setShowModal(true)} 
            className="flex items-center gap-3 px-3 py-3 w-full rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all font-bold group"
          >
            <div className="p-2 rounded-lg group-hover:bg-red-500/20 transition-colors">
              <LogOut size={18} />
            </div>
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}