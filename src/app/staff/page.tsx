'use client';

import React, { useState } from 'react';
import { Users, MapPin, Clock, ShieldCheck, UserPlus, Search } from 'lucide-react';

const MOCK_STAFF = [
  { id: '1', name: 'Lars van Dijk', role: 'Dock Crew Lead', dock: 'Zandhoek', status: 'On Duty', shift: '08:00 - 16:00', phone: '+31 6 1234 5678' },
  { id: '2', name: 'Sanne de Jong', role: 'Operations Specialist', dock: 'Borneosteiger', status: 'On Duty', shift: '09:00 - 17:00', phone: '+31 6 8765 4321' },
  { id: '3', name: 'Anouk Bakker', role: 'Dock Crew', dock: 'Westerpark', status: 'Off Duty', shift: '12:00 - 20:00', phone: '+31 6 5555 4444' },
  { id: '4', name: 'Richmond Aning', role: 'Dock Master', dock: 'Zandhoek', status: 'On Duty', shift: '10:00 - 18:00', phone: '+31 6 9999 8888' },
];

export default function StaffPage() {
  const [search, setSearch] = useState('');
  const [selectedDock, setSelectedDock] = useState('All');

  const filteredStaff = MOCK_STAFF.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase());
    const matchesDock = selectedDock === 'All' || s.dock === selectedDock;
    return matchesSearch && matchesDock;
  });

  return (
    <div className="space-y-6">
      <div className="bg-[#0B3B24] text-white rounded-3xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="bg-[#8FC73E]/20 text-[#8FC73E] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
            Operations Control
          </span>
          <h1 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Users className="w-6 h-6 text-[#8FC73E]" /> Staff & Shift Roster
          </h1>
          <p className="text-xs text-slate-300 mt-1">Manage dock staff availability and active location deployments.</p>
        </div>

        <button className="bg-[#8FC73E] hover:bg-[#7CB331] text-[#0B3B24] font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all">
          <UserPlus className="w-4 h-4" /> Add Staff Member
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search staff name or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-100 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-[#8FC73E]"
          />
        </div>

        <select
          value={selectedDock}
          onChange={(e) => setSelectedDock(e.target.value)}
          className="bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#8FC73E]"
        >
          <option value="All">All Dock Locations</option>
          <option value="Zandhoek">Zandhoek</option>
          <option value="Borneosteiger">Borneosteiger</option>
          <option value="Westerpark">Westerpark</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {filteredStaff.map((member) => (
          <div key={member.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex justify-between items-start">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h3 className="font-black text-slate-900 text-base">{member.name}</h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                  member.status === 'On Duty' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                }`}>
                  {member.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-bold">{member.role}</p>

              <div className="flex items-center gap-4 text-xs text-slate-600 pt-2">
                <div className="flex items-center gap-1 font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-[#0B3B24]" /> {member.dock}
                </div>
                <div className="flex items-center gap-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-slate-400" /> {member.shift}
                </div>
              </div>
            </div>

            <button className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-xl transition-all">
              Reassign
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}