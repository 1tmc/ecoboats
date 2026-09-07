'use client';

import React, { useState } from 'react';
import { ClipboardList, CheckCircle2, AlertCircle, Anchor, Search, Filter } from 'lucide-react';
import { MOCK_BOOKINGS, Booking } from '@/lib/mockData';

export default function ManifestPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredBookings = MOCK_BOOKINGS.filter((b) => {
    const matchesSearch = b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || b.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Title & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl font-black text-[#0B3B24] flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-[#8FC73E]" />
            Daily Dock Manifest
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">
            Real-time check-in, safety sign-offs, and boat turnarounds
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search manifest..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-100 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-[#8FC73E] w-48 sm:w-64"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <Filter className="w-3.5 h-3.5 text-slate-500 ml-2" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-700 outline-none pr-2 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="ready">Ready</option>
              <option value="active">Active</option>
            </select>
          </div>
        </div>
      </div>

      {/* Manifest Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBookings.map((booking: Booking) => (
          <div key={booking.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <span className="bg-[#EBF4DD] text-[#0B3B24] text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  {booking.location}
                </span>
                <span className="text-xs font-bold text-[#0B3B24]">€{booking.amount.toFixed(2)}</span>
              </div>

              <h3 className="text-base font-black text-slate-900">{booking.customerName}</h3>
              <p className="text-xs text-slate-500 font-semibold">
                Time: {booking.startTime} - {booking.endTime} ({booking.duration})
              </p>
              <p className="text-xs text-slate-500 font-semibold">
                Guests: {booking.peopleCount} Adults
              </p>

              {booking.lateNotice && (
                <div className="flex items-center gap-1.5 text-amber-700 bg-amber-50 p-2 rounded-xl text-xs font-bold border border-amber-200">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{booking.lateNotice}</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Waiver Signed</span>
              </div>

              <button className="bg-[#0B3B24] hover:bg-[#082D1B] text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all">
                <Anchor className="w-3.5 h-3.5 text-[#8FC73E]" />
                Check In
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}