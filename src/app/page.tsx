'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ClipboardList, UserCheck, ArrowRight, Lock } from 'lucide-react';
import { UserRole } from '@/lib/mockData';

export default function SignInPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole>('operations');
  const [email, setEmail] = useState('aningrichmond1@gmail.com');
  const [password, setPassword] = useState('••••••••••••');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'crew') setEmail('crew.zandhoek@ecoboats.amsterdam');
    if (role === 'operations') setEmail('aningrichmond1@gmail.com');
    if (role === 'management') setEmail('management@ecoboats.amsterdam');
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background Brand Accent Shapes */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-dark/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-lime/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-200/80 p-8 relative z-10">
        
        {/* Brand Header with dashboardlogo.png */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 relative mx-auto mb-3">
            <Image 
              src="/dashboardlogo.png" 
              alt="Eco Boats Logo" 
              fill 
              className="object-contain"
              priority
            />
          </div>
          <h1 className="text-2xl font-black text-brand-dark tracking-tight">Eco Boats</h1>
          <p className="text-xs font-bold text-brand-lime uppercase tracking-widest mt-0.5">Amsterdam • Staff Portal</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 text-center">
            Select Portal Access Level
          </label>
          <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            
            <button
              type="button"
              onClick={() => handleRoleSelect('crew')}
              className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl text-xs font-bold transition-all ${
                selectedRole === 'crew'
                  ? 'bg-brand-lime text-brand-dark shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <UserCheck className="w-4 h-4 mb-1" />
              Dock Crew
            </button>

            <button
              type="button"
              onClick={() => handleRoleSelect('operations')}
              className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl text-xs font-bold transition-all ${
                selectedRole === 'operations'
                  ? 'bg-brand-lime text-brand-dark shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <ClipboardList className="w-4 h-4 mb-1" />
              Operations
            </button>

            <button
              type="button"
              onClick={() => handleRoleSelect('management')}
              className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl text-xs font-bold transition-all ${
                selectedRole === 'management'
                  ? 'bg-brand-lime text-brand-dark shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <ShieldCheck className="w-4 h-4 mb-1" />
              Executive
            </button>

          </div>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSignIn} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Staff Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:bg-white focus:border-brand-lime outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Passcode</label>
            <div className="relative">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:bg-white focus:border-brand-lime outline-none transition-all"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Role Access Description Box */}
          <div className="bg-brand-light/60 border border-brand-lime/30 rounded-xl p-3 text-xs text-brand-dark">
            {selectedRole === 'crew' && (
              <p><strong>Dock Crew Mode:</strong> Stripped view hiding financial data (€). Optimized for GPS clock-in, boat preparation, and guest check-ins.</p>
            )}
            {selectedRole === 'operations' && (
              <p><strong>Operations Mode:</strong> Full operational control. Manage daily manifests, timeline matrix, walk-ins, and staff schedules across all locations.</p>
            )}
            {selectedRole === 'management' && (
              <p><strong>Executive Mode:</strong> Business overview. Access fleet revenue metrics, operational exception alerts, and verified staff attendance logs.</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-brand-dark hover:bg-brand-hoverDark text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all text-sm mt-2"
          >
            <span>Access Dashboard</span>
            <ArrowRight className="w-4 h-4 text-brand-lime" />
          </button>
        </form>

        {/* Footer info */}
        <p className="text-center text-[11px] text-slate-400 font-medium mt-6">
          Eco Boats Operations Hub • Internal Use Only
        </p>

      </div>
    </div>
  );
}