'use client';

import React, { useState } from 'react';
import { X, Shield, CheckCircle2 } from 'lucide-react';

interface CheckInModalProps {
  booking: any;
  onClose: () => void;
}

export const CheckInModal: React.FC<CheckInModalProps> = ({ booking, onClose }) => {
  const [cleaned, setCleaned] = useState(false);
  const [batteryChecked, setBatteryChecked] = useState(false);
  const [boatNumber, setBoatNumber] = useState('Boat #1');

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl relative animate-in fade-in zoom-in-95 duration-200">
        
        <div className="flex justify-between items-center pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Check-In Guest</h3>
            <p className="text-xs text-slate-500">{booking.customerName} ({booking.peopleCount} Guests)</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Assign Boat</label>
            <select 
              value={boatNumber} 
              onChange={(e) => setBoatNumber(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="Boat #1">Boat #1 (Prinsen Sloop)</option>
              <option value="Boat #2">Boat #2 (Borneo Sloop)</option>
              <option value="Boat #3">Boat #3 (Wester Sloop)</option>
            </select>
          </div>

          <div className="space-y-2 pt-2">
            <p className="text-xs font-semibold text-slate-700">Dock Staff Pre-Handover Checklist</p>

            <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 border border-slate-200/60">
              <input 
                type="checkbox" 
                checked={cleaned} 
                onChange={(e) => setCleaned(e.target.checked)}
                className="w-4 h-4 accent-emerald-600 rounded" 
              />
              <span className="text-xs font-medium text-slate-700">Boat Cleaned & Trash Cleared</span>
            </label>

            <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 border border-slate-200/60">
              <input 
                type="checkbox" 
                checked={batteryChecked} 
                onChange={(e) => setBatteryChecked(e.target.checked)}
                className="w-4 h-4 accent-emerald-600 rounded" 
              />
              <span className="text-xs font-medium text-slate-700">Battery Charge Verified Above 80%</span>
            </label>
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-slate-100">
          <button 
            onClick={onClose}
            className="w-1/2 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            disabled={!cleaned || !batteryChecked}
            onClick={onClose}
            className="w-1/2 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Confirm Departure
          </button>
        </div>

      </div>
    </div>
  );
};