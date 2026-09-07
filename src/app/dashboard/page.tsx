'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRole } from '@/context/RoleContext';
import { MOCK_BOOKINGS, UserRole } from '@/lib/mockData';
import { 
  CheckCircle2, 
  Clock, 
  Megaphone, 
  ChevronRight, 
  ClipboardList, 
  ShieldCheck, 
  Euro, 
  Ship, 
  Users, 
  ArrowUpRight, 
  Calendar,
  UserCheck,
  BatteryCharging,
  LifeBuoy,
  FileCheck2,
  TrendingUp,
  Activity
} from 'lucide-react';

export default function RoleAdaptiveDashboard() {
  const roleContext = useRole();
  const [activeRole, setActiveRole] = useState<UserRole>(roleContext?.role || 'crew');

  const activeBookingsCount = MOCK_BOOKINGS.length;
  const totalRevenue = MOCK_BOOKINGS.reduce((acc, curr) => acc + curr.amount, 0);

  const handleRoleSwitch = (newRole: UserRole) => {
    setActiveRole(newRole);
    if (roleContext?.setRole) {
      roleContext.setRole(newRole);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* ------------------------------------------------------------------- */}
      {/* 1. DOCK CREW DASHBOARD VIEW                                         */}
      {/* ------------------------------------------------------------------- */}
      {activeRole === 'crew' && (
        <div className="space-y-6">
          {/* Urgent Announcement Alert Strip */}
          <Link 
            href="/announcements" 
            className="bg-amber-50 border border-amber-200 hover:border-amber-300 p-3.5 rounded-2xl flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500 text-white rounded-xl shrink-0">
                <Megaphone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-800">Latest Briefing</span>
                <p className="text-xs font-bold text-slate-900 group-hover:text-amber-900">
                  High Tide & Speed Control Alert on Herengracht • <span className="underline font-semibold">Tap to view & react</span>
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-amber-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </Link>

          {/* Quick Turnaround Readiness Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl">
                <BatteryCharging className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Fleet Batteries</p>
                <p className="text-base font-black text-slate-900">100% Charged</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-blue-100 text-blue-800 rounded-2xl">
                <LifeBuoy className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Safety Vests</p>
                <p className="text-base font-black text-slate-900">Restocked at Dock</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-amber-100 text-amber-800 rounded-2xl">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Digital Waivers</p>
                <p className="text-base font-black text-slate-900">4 Signed Today</p>
              </div>
            </div>
          </div>

          {/* Client Arrival Timeline */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-black text-[#0B3B24] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#8FC73E]" /> Today&apos;s Client Arrival Schedule
                </h2>
                <p className="text-xs font-medium text-slate-500">Live departure timeline for dock turnarounds</p>
              </div>
              <Link 
                href="/manifest" 
                className="bg-[#0B3B24] hover:bg-[#082D1B] text-white font-extrabold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all"
              >
                <ClipboardList className="w-3.5 h-3.5 text-[#8FC73E]" /> Full Manifest
              </Link>
            </div>

            <div className="space-y-3">
              {MOCK_BOOKINGS.map((booking) => (
                <div 
                  key={booking.id} 
                  className="p-4 bg-slate-50 hover:bg-[#EBF4DD]/40 rounded-2xl border border-slate-200/80 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <div className="bg-[#0B3B24] text-white rounded-xl p-2.5 text-center shrink-0 min-w-[70px]">
                      <span className="block text-[10px] font-bold text-[#8FC73E] uppercase">Time</span>
                      <span className="text-xs font-black">{booking.startTime}</span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                          {booking.location}
                        </span>
                        <span className="text-xs font-bold text-slate-500">Boat #{booking.boatNumber || 'TBD'}</span>
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-sm mt-0.5">{booking.customerName}</h3>
                      <p className="text-[11px] text-slate-500 font-medium">{booking.peopleCount} Guests • Return: {booking.endTime}</p>
                    </div>
                  </div>

                  <button className="bg-[#8FC73E] hover:bg-[#7CB331] text-[#0B3B24] font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all self-end sm:self-center">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Quick Handover
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions for Dock Crew */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Link 
              href="/announcements" 
              className="p-4 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 shadow-sm transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Megaphone className="w-4 h-4 text-[#0B3B24]" />
                <span className="font-extrabold text-xs text-slate-900 group-hover:text-[#0B3B24]">Announcements</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B3B24]" />
            </Link>

            <Link 
              href="/clock-in" 
              className="p-4 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 shadow-sm transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#0B3B24]" />
                <span className="font-extrabold text-xs text-slate-900 group-hover:text-[#0B3B24]">Shift Log</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B3B24]" />
            </Link>

            <Link 
              href="/manifest" 
              className="p-4 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 shadow-sm transition-all flex items-center justify-between group col-span-2 sm:col-span-1"
            >
              <div className="flex items-center gap-2.5">
                <ClipboardList className="w-4 h-4 text-[#0B3B24]" />
                <span className="font-extrabold text-xs text-slate-900 group-hover:text-[#0B3B24]">Waivers & Checks</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B3B24]" />
            </Link>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* 2. OPERATIONS DISPATCH DASHBOARD VIEW                               */}
      {/* ------------------------------------------------------------------- */}
      {activeRole === 'operations' && (
        <div className="space-y-6">
          <div className="bg-[#0B3B24] text-white rounded-3xl p-6 shadow-md flex justify-between items-center">
            <div>
              <span className="bg-[#8FC73E] text-[#0B3B24] text-[10px] font-black px-3 py-1 rounded-full uppercase">Operations Dispatch</span>
              <h1 className="text-2xl font-black text-white mt-1">Fleet Control & Navigation Hub</h1>
              <p className="text-xs text-slate-300 mt-0.5">Live oversight of dock schedules, shift allocations, and canal boat assignments.</p>
            </div>
            <Link href="/calendar" className="bg-[#8FC73E] text-[#0B3B24] font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Visual Time Map
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase">Active Fleet Deployments</p>
              <p className="text-2xl font-black text-[#0B3B24] mt-1">{activeBookingsCount} Boats Active</p>
              <p className="text-xs text-emerald-600 font-semibold mt-1">100% On-time dispatch rate</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase">On-Duty Dock Staff</p>
              <p className="text-2xl font-black text-slate-900 mt-1">4 Active Members</p>
              <p className="text-xs text-slate-500 font-semibold mt-1">Spread across 3 canal hubs</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase">Canal Navigation Alert</p>
              <p className="text-2xl font-black text-emerald-600 mt-1 flex items-center gap-1.5">
                <Activity className="w-5 h-5" /> Optimal
              </p>
              <p className="text-xs text-slate-500 font-semibold mt-1">No traffic bottlenecks reported</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h2 className="text-base font-black text-[#0B3B24]">Live Departures Monitor</h2>
                <Link href="/calendar" className="text-xs font-bold text-[#8FC73E] hover:underline">Full Time Map</Link>
              </div>

              <div className="space-y-2.5">
                {MOCK_BOOKINGS.map((b) => (
                  <div key={b.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="font-extrabold text-slate-900 text-xs">{b.customerName}</p>
                      <p className="text-[11px] text-slate-500 font-medium">{b.location} • {b.startTime} - {b.endTime}</p>
                    </div>
                    <span className="bg-[#EBF4DD] text-[#0B3B24] font-black text-[10px] px-2.5 py-1 rounded-lg">
                      Boat #{b.boatNumber || 'Unassigned'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-3">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-black text-[#0B3B24]">Dispatch Management</h2>
                <p className="text-xs text-slate-500 font-semibold">Quick access tools for dock supervisors</p>
              </div>

              <div className="space-y-2.5">
                <Link href="/staff" className="p-3.5 bg-slate-50 hover:bg-[#EBF4DD] rounded-2xl border border-slate-100 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-[#0B3B24]" />
                    <div>
                      <p className="font-extrabold text-slate-900 text-xs group-hover:text-[#0B3B24]">Manage Staff Rosters</p>
                      <p className="text-[11px] text-slate-500 font-medium">Reassign staff across dock locations</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B3B24]" />
                </Link>

                <Link href="/announcements" className="p-3.5 bg-slate-50 hover:bg-[#EBF4DD] rounded-2xl border border-slate-100 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <Megaphone className="w-4 h-4 text-[#0B3B24]" />
                    <div>
                      <p className="font-extrabold text-slate-900 text-xs group-hover:text-[#0B3B24]">Broadcast Dispatch Update</p>
                      <p className="text-[11px] text-slate-500 font-medium">Send alerts to all active dock crew</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B3B24]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* 3. MANAGEMENT DASHBOARD VIEW                                        */}
      {/* ------------------------------------------------------------------- */}
      {activeRole === 'management' && (
        <div className="space-y-6">
          <div className="bg-[#0B3B24] text-white rounded-3xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="bg-[#8FC73E]/20 text-[#8FC73E] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Executive Suite
              </span>
              <h1 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-[#8FC73E]" /> Executive Overview & Financial Audit
              </h1>
              <p className="text-xs text-slate-300 mt-1">High-level financial throughput, overall fleet utilization, and operational yield.</p>
            </div>

            <Link 
              href="/management"
              className="bg-[#8FC73E] text-[#0B3B24] font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-sm shrink-0"
            >
              <ArrowUpRight className="w-4 h-4" /> Full Executive Audit
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-1">
              <span className="text-[10px] font-black uppercase text-slate-400">Total Today Revenue</span>
              <p className="text-2xl font-black text-[#0B3B24]">€{totalRevenue.toFixed(2)}</p>
              <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+18.4% vs last week</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-1">
              <span className="text-[10px] font-black uppercase text-slate-400">Scheduled Rentals</span>
              <p className="text-2xl font-black text-slate-900">{activeBookingsCount} Bookings</p>
              <p className="text-xs text-slate-500 font-semibold">Across all dock locations</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-1">
              <span className="text-[10px] font-black uppercase text-slate-400">Fleet Utilization</span>
              <p className="text-2xl font-black text-slate-900">82.5%</p>
              <p className="text-xs text-slate-500 font-semibold">12 of 15 boats active</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-1">
              <span className="text-[10px] font-black uppercase text-slate-400">Average Ticket Size</span>
              <p className="text-2xl font-black text-slate-900">€{(totalRevenue / (activeBookingsCount || 1)).toFixed(2)}</p>
              <p className="text-xs text-slate-500 font-semibold">Per completed rental</p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h2 className="text-base font-black text-[#0B3B24]">Executive Direct Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Link href="/management" className="p-4 bg-slate-50 hover:bg-[#EBF4DD] rounded-2xl border border-slate-200 transition-all flex flex-col justify-between space-y-2 group">
                <ShieldCheck className="w-5 h-5 text-[#0B3B24]" />
                <div>
                  <p className="font-extrabold text-slate-900 text-xs group-hover:text-[#0B3B24]">Dock Revenue Breakdown</p>
                  <p className="text-[11px] text-slate-500 font-medium">Audit income by dock location</p>
                </div>
              </Link>

              <Link href="/announcements" className="p-4 bg-slate-50 hover:bg-[#EBF4DD] rounded-2xl border border-slate-200 transition-all flex flex-col justify-between space-y-2 group">
                <Megaphone className="w-5 h-5 text-[#0B3B24]" />
                <div>
                  <p className="font-extrabold text-slate-900 text-xs group-hover:text-[#0B3B24]">Post Executive Briefing</p>
                  <p className="text-[11px] text-slate-500 font-medium">Broadcast updates to all crew</p>
                </div>
              </Link>

              <Link href="/staff" className="p-4 bg-slate-50 hover:bg-[#EBF4DD] rounded-2xl border border-slate-200 transition-all flex flex-col justify-between space-y-2 group">
                <Users className="w-5 h-5 text-[#0B3B24]" />
                <div>
                  <p className="font-extrabold text-slate-900 text-xs group-hover:text-[#0B3B24]">Manage Shift Roster</p>
                  <p className="text-[11px] text-slate-500 font-medium">Inspect workforce deployments</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* WORKING ROLE SWITCHER CONTROLLER BAR                                */}
      {/* ------------------------------------------------------------------- */}
      <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#8FC73E] text-[#0B3B24] rounded-2xl font-black">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-[#8FC73E]">Active Role Switcher</p>
            <p className="text-sm font-bold text-slate-200">Current View: <span className="text-white uppercase font-black">{activeRole}</span></p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-800 p-1.5 rounded-2xl border border-slate-700">
          {(['crew', 'operations', 'management'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => handleRoleSwitch(r)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeRole === r
                  ? 'bg-[#8FC73E] text-[#0B3B24] shadow-md scale-105'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}