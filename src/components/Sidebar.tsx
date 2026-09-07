'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Calendar, 
  ClipboardList, 
  Navigation, 
  X, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Megaphone,
  Users,
  Clock
} from 'lucide-react';
import { UserRole } from '@/lib/mockData';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onCloseMobile: () => void;
  onToggleCollapse: () => void;
  currentRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  isCollapsed,
  onCloseMobile,
  onToggleCollapse,
  currentRole,
}) => {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Staff Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['crew', 'operations', 'management'] },
    { name: 'Announcements', href: '/announcements', icon: Megaphone, roles: ['crew', 'operations', 'management'] },
    { name: 'Clock In / Out', href: '/clock-in', icon: Clock, roles: ['crew', 'operations', 'management'] },
    { name: 'Staff Directory', href: '/staff', icon: Users, roles: ['operations', 'management'] },
    { name: 'Calendar', href: '/calendar', icon: Calendar, roles: ['operations', 'management'] },
    { name: 'Manifest', href: '/manifest', icon: ClipboardList, roles: ['crew', 'operations', 'management'] },
    { name: 'Canal Navigation', href: '/navigation', icon: Navigation, roles: ['crew', 'operations'] },
    { name: 'Executive Audit', href: '/management', icon: ShieldCheck, roles: ['management'] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(currentRole));

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-sm"
          onClick={onCloseMobile}
        />
      )}

      {/* Fixed Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen bg-[#0B3B24] text-white transition-all duration-300 ease-in-out flex flex-col justify-between shadow-2xl border-r border-white/10
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
          w-64
        `}
      >
        <div className="flex-1 overflow-y-auto">
          
          {/* Header & Local Brand Logo */}
          <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/10">
            <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
              <div className="w-16 h-9 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                <Image 
                  src="/dashboardlogo.png" 
                  alt="EcoBoats Amsterdam Logo" 
                  width={56} 
                  height={32} 
                  className="object-contain"
                  priority
                />
              </div>
              {!isCollapsed && (
                <div className="flex flex-col">
                  <span className="font-extrabold text-base tracking-tight text-white leading-none">EcoBoats</span>
                  <span className="text-[10px] text-[#8FC73E] font-bold tracking-widest uppercase mt-0.5">Amsterdam</span>
                </div>
              )}
            </Link>

            {/* Mobile Close Button */}
            <button 
              onClick={onCloseMobile}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Desktop Collapse Toggle */}
            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1.5">
            {!isCollapsed && (
              <div className="px-3 pt-2 pb-1 text-[10px] font-bold text-[#8FC73E] uppercase tracking-widest">
                Main Menu
              </div>
            )}
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onCloseMobile}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold transition-all ${
                    isActive 
                      ? 'bg-[#8FC73E] text-[#0B3B24] shadow-lg font-black' 
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                  title={isCollapsed ? item.name : undefined}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#0B3B24]' : 'text-[#8FC73E]'}`} />
                  {!isCollapsed && <span className="truncate">{item.name}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-white/10 bg-black/20 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#8FC73E] text-[#0B3B24] flex items-center justify-center font-black text-sm shrink-0 shadow-sm">
              A
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate leading-tight">aningrichmond1@gmail.com</p>
                <p className="text-[10px] text-[#8FC73E] font-extrabold uppercase tracking-wider mt-0.5">Role: {currentRole}</p>
              </div>
            )}
          </div>
        </div>

      </aside>
    </>
  );
};