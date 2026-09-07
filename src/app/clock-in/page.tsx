'use client';

import React, { useState } from 'react';
import { Clock, Play, Square, Coffee, MapPin, CheckCircle2, Calendar } from 'lucide-react';
import { useRole } from '@/context/RoleContext';

export default function ClockInPage() {
  const { role } = useRole();
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [selectedDock, setSelectedDock] = useState('Zandhoek');

  const handleClockIn = () => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setClockInTime(time);
    setIsClockedIn(true);
  };

  const handleClockOut = () => {
    setIsClockedIn(false);
    setIsOnBreak(false);
    setClockInTime(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#0B3B24] text-white rounded-3xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="bg-[#8FC73E]/20 text-[#8FC73E] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
            Shift Time Tracking
          </span>
          <h1 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Clock className="w-6 h-6 text-[#8FC73E]" /> Staff Shift Terminal
          </h1>
          <p className="text-xs text-slate-300 mt-1">Clock in for dock shifts, log breaks, and track weekly hours.</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold uppercase tracking-wider text-[#8FC73E]">
          Role: {role}
        </div>
      </div>

      {/* Main Terminal Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-black text-slate-900">Dock Shift Controller</h2>
              <p className="text-xs text-slate-500 font-semibold">Select active dock location and start shift</p>
            </div>

            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <MapPin className="w-4 h-4 text-[#0B3B24] ml-2" />
              <select
                value={selectedDock}
                onChange={(e) => setSelectedDock(e.target.value)}
                disabled={isClockedIn}
                className="bg-transparent text-xs font-bold text-slate-800 outline-none pr-2 cursor-pointer disabled:opacity-60"
              >
                <option value="Zandhoek">Zandhoek Dock</option>
                <option value="Borneosteiger">Borneosteiger Hub</option>
                <option value="Westerpark">Westerpark Dock</option>
                <option value="HQ Office">Central Office / Kantoor</option>
              </select>
            </div>
          </div>

          {/* Status Display Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-white shadow-sm border border-slate-200">
              <span className={`w-2.5 h-2.5 rounded-full ${isClockedIn ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
              {isClockedIn ? (isOnBreak ? 'On Break' : 'Active Shift') : 'Off Shift'}
            </div>

            <p className="text-3xl font-black text-slate-900">
              {isClockedIn ? (clockInTime ? `Shift Started @ ${clockInTime}` : 'Shift Active') : 'Ready to Clock In'}
            </p>
            <p className="text-xs text-slate-500 font-semibold">Location: {selectedDock}</p>

            {/* Action Control Buttons */}
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              {!isClockedIn ? (
                <button
                  onClick={handleClockIn}
                  className="bg-[#8FC73E] hover:bg-[#7CB331] text-[#0B3B24] font-black text-xs px-6 py-3 rounded-xl flex items-center gap-2 shadow-md transition-all scale-105"
                >
                  <Play className="w-4 h-4 fill-[#0B3B24]" /> Clock In Now
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setIsOnBreak(!isOnBreak)}
                    className="bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold text-xs px-5 py-3 rounded-xl flex items-center gap-2 transition-all"
                  >
                    <Coffee className="w-4 h-4" /> {isOnBreak ? 'End Break' : 'Start Break'}
                  </button>

                  <button
                    onClick={handleClockOut}
                    className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs px-5 py-3 rounded-xl flex items-center gap-2 shadow-sm transition-all"
                  >
                    <Square className="w-4 h-4 fill-white" /> Clock Out
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Weekly Shifts Log */}
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h2 className="text-base font-black text-[#0B3B24]">Recent Shift Log</h2>
            <Calendar className="w-4 h-4 text-slate-400" />
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-900">Mon, Sep 7</p>
                <p className="text-slate-500 text-[11px]">Zandhoek • 08:30 - 16:30</p>
              </div>
              <span className="font-extrabold text-[#0B3B24] bg-[#EBF4DD] px-2 py-1 rounded-lg">8.0 hrs</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-900">Sun, Sep 6</p>
                <p className="text-slate-500 text-[11px]">Borneosteiger • 09:00 - 17:00</p>
              </div>
              <span className="font-extrabold text-[#0B3B24] bg-[#EBF4DD] px-2 py-1 rounded-lg">8.0 hrs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}