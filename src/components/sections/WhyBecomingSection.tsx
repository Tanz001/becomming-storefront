import React from 'react';
import { Lock, MessageSquareHeart, ShieldCheck, Truck } from 'lucide-react';
import { BRAND_IMAGES } from '../../data/catalog';
import { CountUpNumber } from '../ui/CountUpNumber';

export const WhyBecomingSection: React.FC = () => {
  return (
    <section
      id="why-becoming"
      className="bg-[#F3EEE2] py-[72px] lg:py-[120px] border-t border-[#E6DFCF]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-3">
            <p className="eyebrow">Why Becoming</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1F] leading-[1.08] text-balance">
              Thoughtful medicine, reimagined for real life.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#6B6872] max-w-md leading-relaxed">
            Calm clinical rigor without the sterile waiting rooms—every detail honors your privacy, schedule, and long-term well-being.
          </p>
        </div>

        {/* Bento Grid (6 balanced cards) */}
        <div data-reveal-grid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Card 1: Large Stat + Editorial Image */}
          <div className="lg:col-span-7 rounded-[24px] bg-[#0F0F12] text-[#FAF7F0] overflow-hidden relative min-h-[300px] flex flex-col justify-between p-8 sm:p-10">
            <img
              src={BRAND_IMAGES.ritualBox}
              alt="Discreet Becoming delivery box"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-[#0F0F12]/95 via-[#0F0F12]/72 to-[#0F0F12]/35"
            />
            <div className="relative z-10 flex items-center justify-between">
              <span className="eyebrow text-[#FFD27A]">Nationwide Community</span>
              <ShieldCheck className="w-5 h-5 text-[#D4A24C]" />
            </div>
            <div className="relative z-10 mt-12">
              <p className="font-display text-6xl sm:text-7xl leading-none text-gold-gradient tabular-nums">
                <CountUpNumber value={50000} suffix="+" />
              </p>
              <p className="font-display text-2xl sm:text-3xl text-[#FAF7F0] mt-2">
                Patients guided with care
              </p>
              <p className="text-sm text-[#FAF7F0]/70 mt-2 max-w-md">
                Across all 50 states and Washington, D.C., supported by licensed U.S. physicians and accredited compounding pharmacies.
              </p>
            </div>
          </div>

          {/* Card 2: Rating Stat */}
          <div className="lg:col-span-5 rounded-[24px] bg-white border border-[#E6DFCF] p-8 sm:p-10 flex flex-col justify-between">
            <span className="eyebrow">Member Satisfaction</span>
            <div className="my-6">
              <p className="font-display text-6xl sm:text-7xl text-[#1A1A1F] leading-none tabular-nums">
                <CountUpNumber value={4.9} decimals={1} suffix="/5" />
              </p>
              <p className="text-sm text-[#6B6872] mt-3 leading-relaxed">
                Average verified rating across thousands of ongoing wellness plans, dermatology routines, and longevity protocols.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#B8741A] font-medium pt-4 border-t border-[#E6DFCF]">
              <span>Licensed U.S. Providers · Zero rushed appointments</span>
            </div>
          </div>

          {/* Card 3: 48h Delivery */}
          <div className="lg:col-span-4 rounded-[24px] bg-white border border-[#E6DFCF] p-8 flex flex-col justify-between">
            <span className="h-11 w-11 rounded-2xl bg-[#F3EEE2] border border-[#E6DFCF] flex items-center justify-center text-[#B8741A]">
              <Truck className="w-5 h-5" />
            </span>
            <div className="mt-8">
              <p className="font-display text-5xl text-[#1A1A1F] leading-none tabular-nums">
                <CountUpNumber value={48} suffix="h" />
              </p>
              <h3 className="font-display text-xl text-[#1A1A1F] mt-2">
                Average discreet delivery
              </h3>
              <p className="text-sm text-[#6B6872] mt-2 leading-relaxed">
                Ships express in unmarked, temperature-protected boxes right after physician approval.
              </p>
            </div>
          </div>

          {/* Card 4: 100% Online */}
          <div className="lg:col-span-4 rounded-[24px] bg-white border border-[#E6DFCF] p-8 flex flex-col justify-between">
            <span className="h-11 w-11 rounded-2xl bg-[#F3EEE2] border border-[#E6DFCF] flex items-center justify-center text-[#B8741A]">
              <Lock className="w-5 h-5" />
            </span>
            <div className="mt-8">
              <p className="font-display text-5xl text-[#1A1A1F] leading-none tabular-nums">
                <CountUpNumber value={100} suffix="%" />
              </p>
              <h3 className="font-display text-xl text-[#1A1A1F] mt-2">
                Online &amp; confidential
              </h3>
              <p className="text-sm text-[#6B6872] mt-2 leading-relaxed">
                Complete your intake, consult your clinician, and manage refills from home on encrypted systems.
              </p>
            </div>
          </div>

          {/* Card 5: Messaging Support */}
          <div className="lg:col-span-4 rounded-[24px] bg-[#1A1A1F] text-[#FAF7F0] p-8 flex flex-col justify-between border border-[#D4A24C]/20">
            <span className="h-11 w-11 rounded-2xl bg-[#D4A24C]/15 border border-[#D4A24C]/35 flex items-center justify-center text-[#FFD27A]">
              <MessageSquareHeart className="w-5 h-5" />
            </span>
            <div className="mt-8">
              <p className="eyebrow text-[#FFD27A] mb-2">Always In Your Corner</p>
              <h3 className="font-display text-2xl text-[#FAF7F0] leading-snug">
                Ongoing messaging support
              </h3>
              <p className="text-sm text-[#FAF7F0]/70 mt-2 leading-relaxed">
                Transparent monthly pricing includes direct check-ins with your care team whenever questions arise.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
