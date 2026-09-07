'use client';

import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, LogOut, Star, X, MessageSquare } from 'lucide-react';
import { MOCK_BOOKINGS, Booking } from '@/lib/mockData';

export default function InteractiveCalendarPage() {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [actionType, setActionType] = useState<'checkin' | 'checkout' | null>(null);
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);

  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

  const handleOpenAction = (booking: Booking, type: 'checkin' | 'checkout') => {
    setSelectedBooking(booking);
    setActionType(type);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm flex justify-between items-center">
        <div>
          <h1 className="text-xl font-black text-[#0B3B24] flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-[#8FC73E]" /> Interactive Fleet Timeline Graph
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Click any booking bar to process check-in/out and log reviews.</p>
        </div>
      </div>

      {/* Visual Time Graph */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Time Header Bar */}
          <div className="grid grid-cols-10 border-b border-slate-200 pb-3 text-xs font-extrabold text-slate-500">
            <div className="col-span-1">Dock Location</div>
            {timeSlots.map(time => (
              <div key={time} className="text-center">{time}</div>
            ))}
          </div>

          {/* Location Timeline Tracks */}
          {['Zandhoek', 'Borneosteiger', 'Westerpark'].map(dock => (
            <div key={dock} className="grid grid-cols-10 py-4 border-b border-slate-100 items-center">
              <div className="col-span-1 font-bold text-xs text-[#0B3B24]">{dock}</div>
              
              <div className="col-span-9 relative h-12 bg-slate-50 rounded-xl border border-slate-100 flex items-center px-2">
                {MOCK_BOOKINGS.filter(b => b.location === dock).map((booking) => (
                  <div
                    key={booking.id}
                    className="bg-[#0B3B24] text-white p-2 rounded-xl text-xs shadow-md cursor-pointer hover:bg-[#082D1B] transition-all flex items-center justify-between mx-1 w-full max-w-[280px]"
                  >
                    <div>
                      <p className="font-extrabold leading-tight text-white">{booking.customerName}</p>
                      <p className="text-[10px] text-[#8FC73E] font-bold">{booking.startTime} - {booking.endTime}</p>
                    </div>

                    <div className="flex gap-1">
                      <button
                        onClick={() => handleOpenAction(booking, 'checkin')}
                        className="p-1 bg-[#8FC73E] text-[#0B3B24] rounded-lg font-black hover:scale-105 transition-transform"
                        title="Check In"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleOpenAction(booking, 'checkout')}
                        className="p-1 bg-amber-400 text-slate-900 rounded-lg font-black hover:scale-105 transition-transform"
                        title="Check Out & Review"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Action Modal */}
      {selectedBooking && actionType && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                {actionType === 'checkin' ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <LogOut className="w-5 h-5 text-amber-600" />}
                {actionType === 'checkin' ? 'Boat Departure Check-In' : 'Boat Return Check-Out'}
              </h3>
              <button onClick={() => setSelectedBooking(null)} className="p-1 rounded-lg hover:bg-slate-100 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1 text-xs">
              <p className="font-bold text-slate-800">Customer: {selectedBooking.customerName}</p>
              <p className="text-slate-500">Dock Hub: {selectedBooking.location}</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5 text-[#0B3B24]" /> Dock Staff Return Notes & Rating
              </label>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Log battery levels, minor hull scuffs, or guest feedback..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-medium text-slate-800 outline-none focus:border-[#8FC73E] h-20"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">Condition Rating:</span>
              <div className="flex gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 cursor-pointer ${s <= rating ? 'fill-amber-400' : 'text-slate-300'}`}
                    onClick={() => setRating(s)}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                alert(`Action recorded for ${selectedBooking.customerName}`);
                setSelectedBooking(null);
              }}
              className="w-full bg-[#0B3B24] hover:bg-[#082D1B] text-white font-extrabold text-xs py-3 rounded-xl transition-all"
            >
              Complete {actionType === 'checkin' ? 'Check-In' : 'Check-Out'} Log
            </button>
          </div>
        </div>
      )}
    </div>
  );
}