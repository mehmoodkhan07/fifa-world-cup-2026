/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, CreditCard, ChevronRight, CheckCircle, Ticket, Printer, MapPin, Calendar, Clock, DollarSign, QrCode } from 'lucide-react';
import { STADIUMS } from '../data/worldCupData';
import { Stadium, Seat } from '../types';

interface TicketHubProps {
  translations: any;
  lang: string;
  userEmail: string;
}

export default function TicketHub({ translations, lang, userEmail }: TicketHubProps) {
  const [selectedStadium, setSelectedStadium] = useState<Stadium>(STADIUMS[0]);
  const [selectedSection, setSelectedSection] = useState<string>('East Grandstand (Sec A)');
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasBooked, setHasBooked] = useState(false);
  const [bookedReceipt, setBookedReceipt] = useState<any>(null);

  // Hardcode generated seating categories for simulation
  const SECTIONS = {
    'East Grandstand (Sec A)': [
      { id: 'seat-a1', row: 'A', number: 1, category: 'VIP', price: 1200, status: 'available' },
      { id: 'seat-a2', row: 'A', number: 2, category: 'VIP', price: 1200, status: 'available' },
      { id: 'seat-a3', row: 'A', number: 3, category: 'VIP', price: 1200, status: 'sold' },
      { id: 'seat-a4', row: 'A', number: 4, category: 'VIP', price: 1200, status: 'available' },
      { id: 'seat-b1', row: 'B', number: 1, category: 'Category 1', price: 450, status: 'available' },
      { id: 'seat-b2', row: 'B', number: 2, category: 'Category 1', price: 450, status: 'sold' },
      { id: 'seat-b3', row: 'B', number: 3, category: 'Category 1', price: 450, status: 'available' },
      { id: 'seat-b4', row: 'B', number: 4, category: 'Category 1', price: 450, status: 'available' },
      { id: 'seat-c1', row: 'C', number: 1, category: 'Category 2', price: 250, status: 'sold' },
      { id: 'seat-c2', row: 'C', number: 2, category: 'Category 2', price: 250, status: 'available' },
      { id: 'seat-c3', row: 'C', number: 3, category: 'Category 2', price: 250, status: 'available' },
      { id: 'seat-c4', row: 'C', number: 4, category: 'Category 2', price: 250, status: 'sold' }
    ],
    'West Loge Arena (Sec B)': [
      { id: 'seat-w1', row: 'D', number: 1, category: 'Category 1', price: 450, status: 'available' },
      { id: 'seat-w2', row: 'D', number: 2, category: 'Category 1', price: 450, status: 'sold' },
      { id: 'seat-w3', row: 'D', number: 3, category: 'Category 1', price: 450, status: 'available' },
      { id: 'seat-e1', row: 'E', number: 1, category: 'Category 2', price: 250, status: 'available' },
      { id: 'seat-e2', row: 'E', number: 2, category: 'Category 2', price: 250, status: 'available' },
      { id: 'seat-e3', row: 'E', number: 3, category: 'Category 2', price: 250, status: 'sold' },
      { id: 'seat-f1', row: 'F', number: 1, category: 'Category 3', price: 110, status: 'available' },
      { id: 'seat-f2', row: 'F', number: 2, category: 'Category 3', price: 110, status: 'available' },
      { id: 'seat-f3', row: 'F', number: 3, category: 'Category 3', price: 110, status: 'available' }
    ]
  };

  const handleSeatClick = (seat: any) => {
    if (seat.status === 'sold') return;
    setSelectedSeat(prev => (prev?.id === seat.id ? null : seat));
  };

  const handlePurchaseSimulation = () => {
    if (!selectedSeat) return;
    setIsProcessing(true);

    // Simulate standard ticket validation delay
    setTimeout(() => {
      setIsProcessing(false);
      setHasBooked(true);
      setBookedReceipt({
        id: 'TXN-' + Math.floor(100000 + Math.random() * 900000),
        stadium: selectedStadium.name,
        city: selectedStadium.city,
        section: selectedSection,
        row: selectedSeat.row,
        seatNum: selectedSeat.number,
        category: selectedSeat.category,
        pricePaid: selectedSeat.price,
        timestamp: new Date().toLocaleString(),
        gate: 'Gate ' + ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)],
        qrHash: 'FIFA26-' + Math.random().toString(36).substring(3, 11).toUpperCase()
      });
    }, 1500);
  };

  const resetSelection = () => {
    setHasBooked(false);
    setSelectedSeat(null);
    setBookedReceipt(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left">
      
      {/* Title Header */}
      <div className="border-b border-slate-800 pb-5 mb-6">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-amber-500/10 text-amber-500 text-xs font-mono font-bold rounded border border-amber-500/20 mb-2 uppercase">
          <Ticket className="w-3.5 h-3.5 animate-bounce" /> Real-time Seating Inventory
        </div>
        <h2 id="ticketing-hub-title" className="text-2xl md:text-3xl font-bold tracking-tight">
          Assisted Ticket Hub & Seating Matrix
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          Explore categories across co-hosts venues, tap custom seat maps, and secure your digital mobile pass simulation.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!hasBooked ? (
          <motion.div
            key="selector-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Column: Stadium & Seating Picker (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Card 1: Stadium Selector */}
              <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-xl">
                <label className="block text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase mb-2">
                  1. Select Venue Arena
                </label>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  {STADIUMS.map(st => (
                    <button
                      key={st.id}
                      onClick={() => {
                        setSelectedStadium(st);
                        setSelectedSeat(null);
                      }}
                      className={`p-3 rounded-lg border text-left transition duration-200 cursor-pointer ${
                        selectedStadium.id === st.id
                          ? 'bg-emerald-950/40 border-emerald-500/60'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-slate-100">{st.name}</span>
                      <span className="block text-[10px] text-slate-450 mt-0.5">{st.city}</span>
                      <span className="block text-[9px] font-mono text-emerald-400 mt-1.5 uppercase font-bold">
                        Cap: {st.capacity.toLocaleString()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Card 2: Interactive Seating Map Block */}
              <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-xl">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
                  <div>
                    <label className="block text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                      2. Locate Seat Placement Section
                    </label>
                    <p className="text-[11px] text-slate-400">Click section below to load local seating grid inventory.</p>
                  </div>

                  <div className="flex gap-2">
                    {Object.keys(SECTIONS).map(sec => (
                      <button
                        key={sec}
                        onClick={() => {
                          setSelectedSection(sec);
                          setSelectedSeat(null);
                        }}
                        className={`px-2.5 py-1 text-xs font-mono rounded cursor-pointer transition ${
                          selectedSection === sec
                            ? 'bg-emerald-600 text-white font-bold'
                            : 'bg-slate-950 border border-slate-800 text-slate-400'
                        }`}
                      >
                        {sec.split(' (')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stadium Arena Central Mimap graphic */}
                <div className="bg-slate-950/90 border border-slate-850 p-4 rounded-lg flex flex-col items-center">
                  
                  {/* Outer pitch graphic simulating stadium overview */}
                  <div className="w-full max-w-[400px] aspect-[16/9] bg-emerald-900/10 border-2 border-emerald-500/20 rounded-full flex items-center justify-center relative mb-6">
                    <div className="w-1/2 h-1/2 border border-emerald-500/20 rounded-full flex items-center justify-center">
                      <div className="bg-emerald-500/10 px-3 py-1 text-[9px] font-mono tracking-widest text-emerald-400 uppercase rounded">
                        PITCH AREA
                      </div>
                    </div>
                    {/* Floating Sectors */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded uppercase font-bold">
                      VIP Level (North)
                    </div>
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded uppercase font-bold">
                      Main Hub (South)
                    </div>
                  </div>

                  {/* Dynamic interactive seat grid matrix */}
                  <div className="w-full pt-4 border-t border-slate-800/60">
                    <span className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-3 text-center">
                      🏟️ {selectedSection.toUpperCase()} SEAT CHASSIS
                    </span>

                    {/* Color Legend explanation */}
                    <div className="flex flex-wrap justify-center gap-4 text-[10px] font-mono mb-4">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3.5 h-3.5 rounded bg-amber-500 border border-slate-900" />
                        <span>VIP ($1,200)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3.5 h-3.5 rounded bg-indigo-505 bg-sky-500 border border-slate-900" />
                        <span>Cat 1 ($450)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3.5 h-3.5 rounded bg-emerald-500 border border-slate-900" />
                        <span>Cat 2 ($250)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3.5 h-3.5 rounded bg-teal-500 border border-slate-900" />
                        <span>Cat 3 ($110)</span>
                      </div>
                      <div className="flex items-center gap-1.5 ml-2.5 pl-2.5 border-l border-slate-800">
                        <div className="w-3.5 h-3.5 rounded bg-rose-600/30 border border-rose-500/30" />
                        <span>Sold / Blocked</span>
                      </div>
                    </div>

                    {/* Infinite Seat Blocks */}
                    <div className="grid grid-cols-4 max-w-sm mx-auto gap-3.5 justify-center">
                      {(SECTIONS as any)[selectedSection].map((seat: Seat) => {
                        const isSold = seat.status === 'sold';
                        const isSelected = selectedSeat?.id === seat.id;
                        
                        // Select border colors based on tier
                        let catColor = 'bg-slate-800';
                        if (seat.category === 'VIP') catColor = 'bg-amber-500 hover:bg-amber-400';
                        if (seat.category === 'Category 1') catColor = 'bg-sky-500 hover:bg-sky-400';
                        if (seat.category === 'Category 2') catColor = 'bg-emerald-500 hover:bg-emerald-400';
                        if (seat.category === 'Category 3') catColor = 'bg-teal-500 hover:bg-teal-400';

                        return (
                          <button
                            key={seat.id}
                            onClick={() => handleSeatClick(seat)}
                            disabled={isSold}
                            className={`p-2.5 rounded-lg border text-center transition font-mono text-xs flex flex-col items-center justify-center relative cursor-pointer ${
                              isSold
                                ? 'bg-rose-950/10 border-rose-950 text-slate-600 cursor-not-allowed opacity-35'
                                : isSelected
                                ? 'bg-white border-white text-black font-black scale-105 shadow-lg'
                                : `${catColor} border-slate-900 text-slate-950`
                            }`}
                            title={`Row ${seat.row} - Seat ${seat.number} • ${seat.category}`}
                          >
                            <span className="block text-[9px] opacity-75">Row {seat.row}</span>
                            <span className="block text-xs font-bold font-sans">#{seat.number}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Right Column: Checkout Summary and Reservation Action Panel (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-xl shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[380px]">
                {/* Visual decoration overlay */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

                <div>
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase pb-2 border-b border-slate-800 mb-4">
                    Booking Summary Details
                  </h3>

                  {selectedSeat ? (
                    <div className="space-y-4">
                      {/* Arena details */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-slate-500 uppercase">Selected Stadium Venue</span>
                        <div className="text-sm font-bold text-slate-100">{selectedStadium.name}</div>
                        <div className="text-xs text-slate-400">📍 {selectedStadium.city}, {selectedStadium.country}</div>
                      </div>

                      {/* Ticket Seat coordinates */}
                      <div className="grid grid-cols-2 gap-2 bg-slate-950/60 p-3 rounded-lg border border-slate-850">
                        <div>
                          <span className="block text-[9px] font-mono text-slate-500 uppercase">Row Entry</span>
                          <span className="block text-sm font-bold font-sans text-[#f59e0b]">Row {selectedSeat.row}</span>
                        </div>
                        <div>
                          <span className="block text-[9px] font-mono text-slate-500 uppercase">Seat Assignment</span>
                          <span className="block text-sm font-bold font-sans text-[#f59e0b]">Seat #{selectedSeat.number}</span>
                        </div>
                      </div>

                      {/* Tier pricing logs */}
                      <div className="space-y-2 text-xs font-mono border-t border-slate-850 pt-3">
                        <div className="flex justify-between text-slate-400">
                          <span>Base Option ({selectedSeat.category})</span>
                          <span>${selectedSeat.price.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>FIFA Dynamic Booking Fee</span>
                          <span>$14.50</span>
                        </div>
                        <div className="flex justify-between text-slate-400 pb-2 border-b border-slate-800">
                          <span>Localized VAT State Tax</span>
                          <span>$8.20</span>
                        </div>
                        <div className="flex justify-between text-slate-100 font-bold text-sm">
                          <span className="font-semibold text-emerald-400 font-sans">Total Charge</span>
                          <span className="font-mono text-emerald-400 font-bold">${(selectedSeat.price + 14.50 + 8.20).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center text-slate-55s space-y-2">
                      <Ticket className="w-10 h-10 mx-auto text-slate-700/60 animate-pulse" />
                      <p className="text-xs font-mono font-medium">Please pick a seat coordinate on the left map mesh to compile invoice calculator.</p>
                    </div>
                  )}
                </div>

                {/* Simulated Purchase Button */}
                <div className="pt-4 border-t border-slate-850 mt-4">
                  <button
                    onClick={handlePurchaseSimulation}
                    disabled={!selectedSeat || isProcessing}
                    className={`w-full py-3 rounded-lg font-mono font-bold text-xs uppercase tracking-widest cursor-pointer transition duration-200 flex items-center justify-center gap-2 ${
                      !selectedSeat
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-850'
                        : isProcessing
                        ? 'bg-amber-600/45 text-slate-300 animate-pulse'
                        : 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white shadow-md'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    {isProcessing ? 'Verifying with payment API...' : 'Simulate Purchase pass'}
                  </button>

                  <p className="text-[10px] text-slate-500 font-mono mt-2 text-center">
                    Simulating payment gateway proxy. No real banking details required.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        ) : (
          /* Booked digital card pass visual download (STUNNING RECEIPT!) */
          <motion.div
            key="success-receipt"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="max-w-md mx-auto bg-gradient-to-b from-slate-950 to-slate-900 border border-emerald-500/30 p-6 rounded-2xl relative shadow-2xl"
          >
            {/* Visual design embellishments representing official FIFA layout */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-400 via-[#f59e0b] to-emerald-500" />
            
            <div className="text-center space-y-2.5 pb-4 border-b border-dashed border-slate-800">
              <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
              <h3 className="text-lg font-bold tracking-tight text-white">Purchase Confirmed!</h3>
              <p className="text-xs text-slate-400">
                A simulated ticket confirmation has been generated for:
                <span className="block text-emerald-400 font-mono font-bold mt-0.5">{userEmail}</span>
              </p>
            </div>

            {/* High fidelity ticket pass cutout */}
            <div className="py-5 space-y-4">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-500">FIFA TRANSACTION ID:</span>
                <span className="font-bold text-slate-300">{bookedReceipt.id}</span>
              </div>

              {/* Stadium block */}
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">Match stadium venue</span>
                <div className="text-base font-bold text-slate-200">{bookedReceipt.stadium}</div>
                <div className="text-xs text-slate-400">📍 {bookedReceipt.city}</div>
              </div>

              {/* Date Block */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-800 py-3 text-xs font-mono">
                <div>
                  <span className="block text-[10px] text-slate-500 uppercase mb-0.5">Seat & Tier</span>
                  <span className="block font-bold text-[#f59e0b]">Row {bookedReceipt.row} • Seat {bookedReceipt.seatNum}</span>
                  <span className="block text-[9px] text-slate-400">({bookedReceipt.category})</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500 uppercase mb-0.5">Access Gate</span>
                  <span className="block font-bold text-[#f59e0b]">{bookedReceipt.gate}</span>
                  <span className="block text-[9px] text-emerald-400">Open: 3 hours early</span>
                </div>
              </div>

              {/* Functional simulated QR code block */}
              <div className="bg-white p-3 rounded-xl max-w-[150px] mx-auto border border-emerald-500/10 shadow-lg flex flex-col items-center">
                <QrCode className="w-24 h-24 text-slate-950" />
                <span className="block text-[8px] font-mono text-slate-500 tracking-wider font-extrabold mt-1.5 uppercase">
                  {bookedReceipt.qrHash}
                </span>
              </div>

              <div className="text-[10px] text-slate-500 font-mono text-center leading-relaxed">
                🛡️ This serves as a functional mock pass. Digital secure hashing algorithms simulate actual ticket validation mechanisms perfectly.
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2 rounded bg-slate-900 border border-slate-705 hover:bg-slate-800 font-mono text-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print Pass
              </button>
              <button
                onClick={resetSelection}
                className="flex-1 py-2 rounded bg-emerald-600 hover:bg-emerald-500 font-mono text-xs cursor-pointer"
              >
                Book Another Seat
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
