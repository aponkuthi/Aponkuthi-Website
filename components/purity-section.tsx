"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sunrise,
  Flame,
  ShieldCheck,
  PackageCheck,
  Sparkles,
  ArrowRight,
  ArrowDown,
  TreePine,
} from "lucide-react";

interface ProcessStep {
  step: string;
  tag: string;
  title: string;
  bengali: string;
  shortDesc: string;
  icon: React.ElementType;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    tag: "04:00 AM Dawn",
    title: "Dawn Sap Collection",
    bengali: "ভোরের কাঁচা রস আহরণ",
    shortDesc: "সূর্য ওঠার আগেই গাছ থেকে তাজা, মিষ্টি কাঁচা রস সংগ্রহ।",
    icon: Sunrise,
  },
  {
    step: "02",
    tag: "Slow Woodfire",
    title: "Wood-Fire Boiling",
    bengali: "কাঠের চুলায় ধীর জ্বাল",
    shortDesc: "ঐতিহ্যবাহী চুলায় ধীর আঁচে ফুটিয়ে ঘন সোনালী সিরা তৈরি।",
    icon: Flame,
  },
  {
    step: "03",
    tag: "100% Raw",
    title: "Zero Chemicals & Fitkiri",
    bengali: "শতভাগ ফিটকিরিমুক্ত",
    shortDesc: "কোনো চিনি বা ফিটকিরি ছাড়া ঢ্যাঁড়স রসে প্রাকৃতিক পরিশোধন।",
    icon: ShieldCheck,
  },
  {
    step: "04",
    tag: "Aroma-Locked",
    title: "Hygienic Eco-Packaging",
    bengali: "সিল্ড জার ও হাঁড়ি",
    shortDesc: "সুবাস ও গুণমান অটুট রাখতে ফুড-গ্রেড সিল্ড পাত্রে প্যাকেজিং।",
    icon: PackageCheck,
  },
];

export function PuritySection() {
  return (
    <section
      id="purity-promise"
      className="py-12 sm:py-16 relative overflow-hidden bg-[#FAF8F5] border-y border-[#E6DCCD] scroll-mt-20"
    >
      <span id="our-story" className="absolute top-0 -mt-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (Compact & Crisp) */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#135D18]/10 border border-[#135D18]/20 text-[#135D18]">
            <Sparkles className="size-3 text-[#135D18]" />
            <span className="text-xs font-bold tracking-wide">
              The 4-Step Purity Journey • খাঁটিত্বের ৪ ধাপ
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1917] tracking-tight">
            How We Make It:{" "}
            <span className="text-[#135D18]">Step-by-Step Purity</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#57534E]">
            গাছ থেকে সংগ্রহ করে আপনার দোরগোড়ায় পৌঁছানো পর্যন্ত প্রতিটি ধাপের ধারাবাহিক প্রক্রিয়া:
          </p>
        </div>

        {/* 4 Connected Short Cards (Clear chronological flow with arrows) */}
        <div className="relative">
          {/* Connecting Line on Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-0.5 bg-gradient-to-r from-[#135D18]/20 via-[#B45309]/30 to-[#135D18]/20 -translate-y-4 -z-0 pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 relative z-10">
            {PROCESS_STEPS.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="relative flex flex-col">
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
                    className="h-full bg-white rounded-2xl border-2 border-[#E6DCCD] p-4 sm:p-5 shadow-2xs hover:shadow-md hover:border-[#135D18]/40 transition-all duration-200 flex flex-col justify-between space-y-3 group"
                  >
                    {/* Top Row: Step Number + Process Tag */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center size-7 rounded-lg bg-[#135D18] text-white font-serif text-xs font-bold shadow-xs">
                        {item.step}
                      </span>

                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B45309] bg-[#B45309]/10 border border-[#B45309]/20 px-2 py-0.5 rounded-full">
                        {item.tag}
                      </span>
                    </div>

                    {/* Icon + Title */}
                    <div className="flex items-start gap-3">
                      <div className="size-9 rounded-xl bg-[#135D18]/10 text-[#135D18] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#135D18] group-hover:text-white transition-colors duration-200">
                        <Icon className="size-4.5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-base sm:text-lg font-bold text-[#1C1917] leading-snug truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#B45309] truncate mt-0.5">
                          {item.bengali}
                        </p>
                      </div>
                    </div>

                    {/* Short 1-sentence description */}
                    <p className="text-xs text-[#57534E] leading-relaxed pt-1 border-t border-[#E6DCCD]/60">
                      {item.shortDesc}
                    </p>
                  </motion.div>

                  {/* Flow Arrow pointing to next step */}
                  {index < PROCESS_STEPS.length - 1 && (
                    <>
                      {/* Desktop Horizontal Arrow */}
                      <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-4 z-20 size-6 rounded-full bg-white border border-[#135D18]/30 shadow-xs items-center justify-center text-[#135D18]">
                        <ArrowRight className="size-3" />
                      </div>

                      {/* Mobile Vertical Arrow */}
                      <div className="flex sm:hidden justify-center my-1 text-[#135D18]">
                        <ArrowDown className="size-3.5 opacity-60" />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact Heritage & Purity Promise Strip */}
        <div className="mt-8 sm:mt-10 rounded-2xl bg-gradient-to-r from-[#135D18] to-[#0e4913] text-white p-4 sm:p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-white/10 text-amber-300 flex items-center justify-center shrink-0">
              <TreePine className="size-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm sm:text-base font-bold">
                ঐতিহ্যবাহী গাছিদের খাঁটি শীতকালীন উপহার
              </h4>
              <p className="text-xs text-stone-200">
                যশোর ও ফরিদপুরের ৪০+ গাছি পরিবার সরাসরি যুক্ত • কোনো চিনি বা কেমিক্যাল নেই
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-bold text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/15">
              ১০০% খাঁটি কাঁচা রস
            </span>
            <span className="text-xs font-bold text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/15">
              ০% ফিটকিরি
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
