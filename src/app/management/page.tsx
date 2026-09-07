'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  TrendingUp, 
  Ship, 
  Euro, 
  Users, 
  MapPin, 
  Calendar as CalendarIcon,
  ChevronDown,
  Download
} from 'lucide-react';
import { MOCK_BOOKINGS } from '@/lib/mockData';

// Mock staff dock assignments
const MOCK_STAFF_ASSIGNMENTS = [
  { id: '1', name: 'Lars van Dijk', role: 'Dock Crew Lead', dock: 'Zandhoek', shift: '08:00 - 16:00', status: 'On Duty' },
  { id: '2', name: 'Sanne de Jong', role: 'Operations Specialist', dock: 'Borneosteiger', shift: '09:00 - 17:00', status: 'On Duty' },
  { id: '3', name: 'Anouk Bakker', role: 'Dock Crew', dock: 'Westerpark', shift: '10:00 - 18:00', status: 'On Duty' },
  { id: '4', name: 'Richmond Aning', role: 'Dock Master', dock: 'Zandhoek', shift: '12:00 - 20:00', status: 'Scheduled' },
];

export default function ExecutiveAuditPage() {
  const [selectedDate, setSelectedDate] = useState('2026-09-07');
  const [dockFilter, setDockFilter] = useState('All Docks');

  // Executive Metric Calculations
  const totalSailedBoats = MOCK_BOOKINGS.filter(b => b.status === 'active' || b.boatNumber).length;
  const totalRevenue = MOCK_BOOKINGS.reduce((acc, curr) => acc + curr.amount, 0);
  const averageTicketValue = totalRevenue / (MOCK_BOOKINGS.length || 1);

  // Filter staff by dock
  const filteredStaff = MOCK_STAFF_ASSIGNMENTS.filter(
    staff => dockFilter === 'All Docks' || staff.dock === dockFilter
  );

  return (
    <div className="space-y-6">
      
      {/* Executive Header */}
      <div className="bg-[#0B3B24] text-white rounded-3xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="bg-[#8FC73E]/20 text-[#8FC73E] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
            Executive Audit & Oversight
          </span>
          <h1 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#8FC73E]" />
            Business Performance Dashboard
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Financial auditing, boat sail volume metrics, and dock workforce management.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/20 text-xs text-white">
            <CalendarIcon className="w-4 h-4 text-[#8FC73E]" />
            <input 
              type="date" 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent text-white font-bold outline-none cursor-pointer"
            />
          </div>

          <button className="bg-[#8FC73E] hover:bg-[#7CB331] text-[#0B3B24] font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all">
            <Download className="w-4 h-4" />
            Export Audit
          </button>
        </div>
      </div>

      {/* Top Level Financial & Fleet Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Daily Revenue</span>
            <div className="p-2 bg-[#EBF4DD] text-[#0B3B24] rounded-xl font-black">
              <Euro className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-[#0B3B24]">€{totalRevenue.toFixed(2)}</p>
          <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+14.2% vs last week</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Boats Sailed Today</span>
            <div className="p-2 bg-blue-50 text-blue-800 rounded-xl font-black">
              <Ship className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{totalSailedBoats} Vessels</p>
          <p className="text-xs text-slate-500 font-semibold">Across 3 canal locations</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Average Ticket</span>
            <div className="p-2 bg-purple-50 text-purple-800 rounded-xl font-black">
              <Euro className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">€{averageTicketValue.toFixed(2)}</p>
          <p className="text-xs text-slate-500 font-semibold">Per rental booking</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">On-Duty Staff</span>
            <div className="p-2 bg-amber-50 text-amber-800 rounded-xl font-black">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{MOCK_STAFF_ASSIGNMENTS.length} Active</p>
          <p className="text-xs text-emerald-600 font-semibold">3 Docks operational</p>
        </div>

      </div>

      {/* Staff Dock Roster & Location Audit */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Employee Dock Roster */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-black text-[#0B3B24]">Staff Dock Roster</h2>
              <p className="text-xs text-slate-500 font-semibold">Employee deployment by dock location</p>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <MapPin className="w-3.5 h-3.5 text-slate-500 ml-2" />
              <select 
                value={dockFilter} 
                onChange={(e) => setDockFilter(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-700 outline-none pr-2 cursor-pointer"
              >
                <option value="All Docks">All Docks</option>
                <option value="Zandhoek">Zandhoek</option>
                <option value="Borneosteiger">Borneosteiger</option>
                <option value="Westerpark">Westerpark</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-3">Employee</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Assigned Dock</th>
                  <th className="p-3">Shift Time</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStaff.map((staff) => (
                  <tr key={staff.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-slate-900">{staff.name}</td>
                    <td className="p-3 text-slate-600 font-medium">{staff.role}</td>
                    <td className="p-3">
                      <span className="bg-[#EBF4DD] text-[#0B3B24] px-2.5 py-1 rounded-lg text-[11px] font-extrabold">
                        {staff.dock}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-slate-700">{staff.shift}</td>
                    <td className="p-3 text-right">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                        staff.status === 'On Duty' 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {staff.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Location Performance Summary */}
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-black text-[#0B3B24]">Location Revenue</h2>
            <p className="text-xs text-slate-500 font-semibold">Daily totals by dock hub</p>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-slate-900 text-xs">Zandhoek Hub</span>
                <span className="font-black text-[#0B3B24] text-xs">€221.60</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-[#8FC73E] h-full w-[60%]" />
              </div>
              <p className="text-[11px] text-slate-500 font-semibold">2 Boats Sailed Today</p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-slate-900 text-xs">Borneosteiger Hub</span>
                <span className="font-black text-[#0B3B24] text-xs">€155.40</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-[#8FC73E] h-full w-[40%]" />
              </div>
              <p className="text-[11px] text-slate-500 font-semibold">1 Boat Sailed Today</p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-slate-900 text-xs">Westerpark Hub</span>
                <span className="font-black text-slate-400 text-xs">€0.00</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-slate-300 h-full w-0" />
              </div>
              <p className="text-[11px] text-slate-500 font-semibold">0 Boats Sailed Today</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}