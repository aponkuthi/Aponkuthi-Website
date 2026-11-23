"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  Heart,
  ArrowUp,
  Sparkles,
} from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1C1917] text-[#FAF8F5] pt-16 pb-12 border-t border-[#E6DCCD]/20 relative overflow-hidden">
      {/* Background warm amber subtle glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#B45309]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#135D18]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-stone-800">
          {/* Col 1: Brand Info & Values (5 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <div className="relative size-12 rounded-2xl overflow-hidden bg-white/10 p-1 border border-white/15">
                <Image
                  src="/logo.png"
                  alt="APONKUTHI"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-wider text-white">
                  APONKUTHI
                </span>
                <span className="text-[10px] uppercase font-semibold tracking-widest text-amber-400 -mt-1">
                  Pure Date Palm Jaggery &amp; Honey
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-stone-400 max-w-sm leading-relaxed">
              বাংলার ঐতিহ্যবাহী গাছিদের হাত থেকে সরাসরি সংগৃহীত খাঁটি খেজুরের পাটালি ও ঝোলা গুড় এবং সুন্দরবনের প্রাকৃতিক চাকের মধু। ১০০% চিনি, কেমিক্যাল ও ফিটকিরিমুক্ত।
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1 rounded-full bg-stone-800/80 border border-stone-700 text-stone-300 flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-[#4ade80]" />
                100% Chemical-Free
              </span>
              <span className="px-3 py-1 rounded-full bg-stone-800/80 border border-stone-700 text-stone-300 flex items-center gap-1.5">
                <Truck className="size-3.5 text-amber-400" />
                Nationwide COD
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-base font-bold text-white flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-amber-400" />
              <span>Quick Links</span>
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-400">
              <li>
                <a
                  href="#products"
                  className="hover:text-amber-400 transition-colors block py-0.5"
                >
                  Products Showcase
                </a>
              </li>
              <li>
                <a
                  href="#purity-promise"
                  className="hover:text-amber-400 transition-colors block py-0.5"
                >
                  Purity &amp; Process
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="hover:text-amber-400 transition-colors block py-0.5"
                >
                  Customer Reviews
                </a>
              </li>
              <li>
                <a
                  href="#our-story"
                  className="hover:text-amber-400 transition-colors block py-0.5"
                >
                  Our Gachi Heritage
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Contact & Location (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-bold text-white">Contact &amp; Location</h4>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-300">
              {/* Phone / WhatsApp */}
              <li>
                <a
                  href="tel:+8801352385128"
                  className="flex items-start gap-2.5 hover:text-amber-400 transition-colors group"
                >
                  <Phone className="size-4 text-amber-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="text-[11px] text-stone-400 block">Phone / WhatsApp:</span>
                    <span className="font-semibold text-white group-hover:text-amber-400">01352385128</span>
                  </div>
                </a>
              </li>

              {/* Gmail */}
              <li>
                <a
                  href="mailto:aponkuthi@gmail.com"
                  className="flex items-start gap-2.5 hover:text-amber-400 transition-colors group"
                >
                  <Mail className="size-4 text-amber-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="text-[11px] text-stone-400 block">Official Gmail:</span>
                    <span className="font-semibold text-white group-hover:text-amber-400 break-all">aponkuthi@gmail.com</span>
                  </div>
                </a>
              </li>

              {/* Location */}
              <li className="flex items-start gap-2.5 text-stone-300">
                <MapPin className="size-4 text-[#4ade80] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] text-stone-400 block">Origin &amp; Harvest:</span>
                  <span className="font-medium text-white">Jashore, Khulna, Bangladesh</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Order & Support (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-base font-bold text-white">
              Instant Ordering
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              হোয়াটসঅ্যাপে সরাসরি অর্ডার করতে বা যেকোনো প্রয়োজনে আমাদের সাথে কথা বলুন।
            </p>

            <div className="space-y-2.5">
              {/* WhatsApp Quick Order Button */}
              <a
                href="https://wa.me/8801352385128?text=Hi%20APONKUTHI,%20I%20would%20like%20to%20order%20pure%20date%20palm%20jaggery."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs sm:text-sm shadow-md transition-all active:scale-98"
              >
                <MessageCircle className="size-4.5 fill-current" />
                <span>WhatsApp Order (01352385128)</span>
              </a>

              {/* Direct Phone Support */}
              <a
                href="tel:+8801352385128"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium border border-stone-700 transition-colors"
              >
                <Phone className="size-3.5 text-amber-400" />
                <span>Call Helpline: 01352385128</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Static Copyright 2026 (Fixes Next.js new Date() prerender error) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p className="flex items-center gap-1.5 text-center sm:text-left flex-wrap">
            <span>&copy; 2026 APONKUTHI. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="inline-flex items-center gap-1">
              Handcrafted with <Heart className="size-3 text-red-500 fill-current" /> in
              Jashore, Bangladesh.
            </span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-stone-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
