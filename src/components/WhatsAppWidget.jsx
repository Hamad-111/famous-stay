import React, { useState } from 'react';
import { X, ExternalLink, ShieldCheck, Check } from 'lucide-react';

const AGENTS = [
  {
    id: 'usman',
    name: 'Usman',
    role: 'Lead Reservation Host',
    phone: '0348 0964370',
    whatsappNumber: '923480964370',
    avatar: '/agent-usman.jpg',
    greeting: 'Assalam-o-Alaikum! I am Usman, your VIP reservation host. Chat with me on WhatsApp for luxury penthouses, 5-star suites, and Chak Shahzad pool farmhouses.'
  },
  {
    id: 'arsalan',
    name: 'Arsalan Jutt',
    role: 'VIP Booking Specialist',
    phone: '+92 318 0985887',
    whatsappNumber: '923180985887',
    avatar: '/agent-arsalan.jpg',
    greeting: 'Assalam-o-Alaikum! I am Arsalan Jutt at Famous Stay Islamabad. Message me for instant suite reservations, group rates, and VIP airport transfers.'
  },
  {
    id: 'jawad',
    name: 'Jawad',
    role: 'AWAN Rental Cars Manager',
    phone: '0334 2443388',
    whatsappNumber: '923342443388',
    avatar: '/agent-jawad.jpg',
    greeting: 'Assalam-o-Alaikum! I am Jawad from AWAN RENTAL CARS Islamabad. Book Alto, City, Civic X, Civic 11th Gen, or MG HS self-drive or with driver.'
  }
];

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAgentId, setSelectedAgentId] = useState('usman');

  const activeAgent = AGENTS.find((a) => a.id === selectedAgentId) || AGENTS[0];
  const defaultMessage = encodeURIComponent(
    activeAgent.id === 'jawad'
      ? 'Assalam-o-Alaikum Jawad, I want to book a rental car from AWAN RENTAL CARS Islamabad.'
      : `Assalam-o-Alaikum ${activeAgent.name}, I am inquiring about booking a luxury stay on Famous Stay Islamabad.`
  );
  const whatsappUrl = `https://wa.me/${activeAgent.whatsappNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end">
      {/* Expandable Chat Popup */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-3xl border border-[#D4AF37]/45 bg-white text-slate-800 shadow-2xl shadow-slate-900/15 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#075E54] to-[#128C7E] p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={activeAgent.avatar}
                    alt={activeAgent.name}
                    className="h-12 w-12 rounded-full object-cover object-[center_20%] border-2 border-[#D4AF37] shadow-md"
                  />
                  <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-[#25D366] border-2 border-[#075E54]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-serif font-extrabold text-base text-white">{activeAgent.name}</h3>
                    <ShieldCheck className="h-4 w-4 text-[#FFF5D0]" />
                  </div>
                  <div className="text-[11px] text-emerald-100 font-semibold">{activeAgent.role}</div>
                  <div className="text-[11px] text-emerald-200 font-mono font-bold">{activeAgent.phone}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1.5 text-white/80 hover:bg-black/20 hover:text-white transition-colors"
                aria-label="Close WhatsApp concierge popup"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 3-Desk Switcher (Usman, Arsalan, Jawad) */}
            <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-2xl bg-black/20 p-1 border border-white/15">
              {AGENTS.map((agent) => {
                const isSelected = agent.id === activeAgent.id;
                return (
                  <button
                    key={agent.id}
                    type="button"
                    onClick={() => setSelectedAgentId(agent.id)}
                    className={`flex items-center justify-center gap-1 rounded-xl py-1.5 px-1.5 text-[11px] font-bold transition-all ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="truncate">{agent.id === 'arsalan' ? 'Arsalan' : agent.name}</span>
                    {isSelected && <Check className="h-3 w-3 text-emerald-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chat Body */}
          <div className="p-4 space-y-3 bg-[#FAF9F5]">
            <div className="rounded-2xl rounded-tl-sm bg-white border border-[#D4AF37]/30 p-3.5 text-xs text-slate-800 shadow-xs leading-relaxed">
              {activeAgent.greeting}
            </div>

            <div className="text-[10px] text-slate-500 text-center">
              Direct line: <span className="font-mono text-[#8C6207] font-bold">{activeAgent.phone}</span> • 24/7 VIP Desk
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold text-xs py-3 px-4 shadow-md transition-all"
            >
              <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.79 14.28c-.24.67-1.39 1.28-1.92 1.36-.51.08-1.16.12-3.37-.8-2.69-1.12-4.4-3.86-4.53-4.04-.13-.18-1.07-1.42-1.07-2.71 0-1.29.68-1.92.92-2.18.24-.26.53-.33.71-.33.18 0 .35.01.5.01.16 0 .38-.06.59.45.22.53.76 1.86.83 2 .07.14.12.31.02.5-.1.19-.15.31-.3.49-.15.18-.32.4-.46.54-.15.15-.31.31-.13.62.18.31.8 1.31 1.71 2.12 1.17 1.04 2.16 1.36 2.47 1.51.31.15.49.13.67-.08.18-.21.78-.91.99-1.22.21-.31.42-.26.71-.15.29.11 1.86.88 2.18 1.04.32.16.53.24.61.37.08.13.08.76-.16 1.43z" />
              </svg>
              <span>WhatsApp {activeAgent.name}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Sleek Compact Floating Trigger */}
      <div className="flex items-center gap-2.5">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="hidden md:flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-900 shadow-lg backdrop-blur-md transition-all hover:border-[#D4AF37]"
          >
            <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
            <span>VIP Desk &amp; Cars</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open WhatsApp Concierge Desk for Usman, Arsalan, and Jawad"
          className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#061026] shadow-xl shadow-[#25D366]/35 transition-all hover:scale-105 hover:bg-[#1ebe5d] focus:outline-none"
        >
          {isOpen ? (
            <X className="h-6 w-6 text-[#061026]" />
          ) : (
            <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.79 14.28c-.24.67-1.39 1.28-1.92 1.36-.51.08-1.16.12-3.37-.8-2.69-1.12-4.4-3.86-4.53-4.04-.13-.18-1.07-1.42-1.07-2.71 0-1.29.68-1.92.92-2.18.24-.26.53-.33.71-.33.18 0 .35.01.5.01.16 0 .38-.06.59.45.22.53.76 1.86.83 2 .07.14.12.31.02.5-.1.19-.15.31-.3.49-.15.18-.32.4-.46.54-.15.15-.31.31-.13.62.18.31.8 1.31 1.71 2.12 1.17 1.04 2.16 1.36 2.47 1.51.31.15.49.13.67-.08.18-.21.78-.91.99-1.22.21-.31.42-.26.71-.15.29.11 1.86.88 2.18 1.04.32.16.53.24.61.37.08.13.08.76-.16 1.43z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
