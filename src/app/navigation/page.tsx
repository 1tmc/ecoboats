'use client';

import React, { useState } from 'react';
import { 
  Navigation, 
  MapPin, 
  Battery, 
  Clock, 
  AlertTriangle, 
  PhoneCall, 
  Ship, 
  Compass, 
  Layers,
  Radio
} from 'lucide-react';
import { MOCK_BOOKINGS } from '@/lib/mockData';

export default function NavigationPage() {
  const [selectedBoat, setSelectedBoat] = useState<string | null>(null);

  // Filter boats that are currently sailing on the canals
  const activeSailingBoats = MOCK_BOOKINGS.filter(b => b.status === 'active' || b.boatNumber);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-[#0B3B24] text-white rounded-3xl p-5 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-[#8FC73E]/20 text-[#8FC73E] text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
              Live GPS Feed
            </span>
            <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
              <Radio className="w-3 h-3 animate-pulse" /> Live Tracking Active
            </span>
          </div>
          <h1 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Navigation className="w-6 h-6 text-[#8FC73E]" />
            Amsterdam Canal Navigation & Live Boats
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Real-time tracking for departed vessels, route restrictions, and dock comms.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 text-xs flex items-center gap-3">
          <PhoneCall className="w-4 h-4 text-[#8FC73E]" />
          <div>
            <p className="text-[10px] text-slate-300 font-bold uppercase">Dock Master Dispatch</p>
            <p className="font-bold text-white">+31 (0)20 523 4567</p>
          </div>
        </div>
      </div>

      {/* Main Map + Active Boats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Google Map Container */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#0B3B24]" />
              <h2 className="text-sm font-black text-slate-900">Amsterdam Canal Map View</h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Layers className="w-4 h-4 text-[#8FC73E]" /> Center: Prinsengracht / Keizersgracht
            </div>
          </div>

          {/* Embedded Google Map Focused on Amsterdam Canals */}
          <div className="relative w-full h-[450px] bg-slate-100">
            <iframe
              title="Amsterdam Canal Navigation Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2436.0358872242176!2d4.8852!3d52.3702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c609c1220a02b3%3A0x6a2c26217435f1f0!2sAmsterdam%20Canals!5e0!3m2!1sen!2snl!4v1710000000000!5m2!1sen!2snl"
              className="w-full h-full"
            />

            {/* Floating Live Fleet Overlay Card */}
            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md border border-slate-200 p-3 rounded-2xl shadow-lg max-w-xs text-xs space-y-1.5 hidden sm:block">
              <p className="font-extrabold text-[#0B3B24] flex items-center gap-1.5">
                <Ship className="w-4 h-4 text-[#8FC73E]" /> Active Fleet Status
              </p>
              <div className="flex justify-between text-[11px] text-slate-600 font-semibold pt-1 border-t border-slate-100">
                <span>Boats on Water:</span>
                <span className="font-black text-[#0B3B24]">{activeSailingBoats.length} Vessels</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-600 font-semibold">
                <span>Speed Limit Zone:</span>
                <span className="font-black text-amber-600">6 km/h Max</span>
              </div>
            </div>
          </div>
        </div>

        {/* Departed Boats Panel */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-black text-[#0B3B24]">Departed Vessels</h2>
                <p className="text-xs text-slate-500 font-semibold">Live tracking and trip telemetry</p>
              </div>
              <span className="bg-[#EBF4DD] text-[#0B3B24] text-xs font-black px-2.5 py-1 rounded-xl">
                {activeSailingBoats.length} Active
              </span>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {activeSailingBoats.map((boat) => {
                const isSelected = selectedBoat === boat.id;
                return (
                  <div
                    key={boat.id}
                    onClick={() => setSelectedBoat(isSelected ? null : boat.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected 
                        ? 'border-[#8FC73E] bg-[#EBF4DD]/40 shadow-md' 
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="bg-[#0B3B24] text-white text-[10px] font-black px-2 py-0.5 rounded-md">
                          {boat.boatNumber || 'Boat #1'}
                        </span>
                        <h3 className="font-extrabold text-slate-900 text-sm mt-1.5">{boat.customerName}</h3>
                      </div>
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                        Sailing
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-slate-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-semibold text-slate-800 truncate">{boat.location}</span>
                      </div>
                      <div className="flex items-center gap-1 justify-end">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-semibold text-slate-800">{boat.startTime} - {boat.endTime}</span>
                      </div>
                    </div>

                    {/* Telemetry info */}
                    <div className="mt-3 pt-2.5 border-t border-slate-100/80 flex items-center justify-between text-[11px] font-bold">
                      <span className="flex items-center gap-1 text-emerald-700">
                        <Battery className="w-3.5 h-3.5 text-emerald-600" /> Battery 92%
                      </span>
                      <span className="text-slate-500">{boat.peopleCount} Guests</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Canal Advisory Warning */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 space-y-1">
              <p className="font-bold">Herengracht Congestion Warning</p>
              <p className="text-amber-800 leading-relaxed">
                Tour boat maintenance ongoing at Canal Intersection #4. Direct outgoing boats toward Keizersgracht loop.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}