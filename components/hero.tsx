"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  Flame,
  TreePine,
  X,
} from "lucide-react";
import { useCart } from "@/components/cart-context";
import { Button } from "@/components/ui/button";

export function Hero() {
  const { openCart } = useCart();
  const [showCraftModal, setShowCraftModal] = useState(false);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="relative overflow-hidden pt-6 pb-6 sm:pb-8 lg:pt-10 lg:pb-10">
      {/* Ambient background glow and warmth */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-br from-[#B45309]/10 via-[#135D18]/8 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#135D18]/8 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start space-y-6 sm:space-y-7 z-10"
          >
            {/* Small Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B45309]/10 border border-[#B45309]/25 text-[#B45309] shadow-xs">
                <Sparkles className="size-3.5 text-[#B45309] animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold tracking-wide">
                  100% Pure & Chemical-Free • Winter Harvest
                </span>
              </div>
            </motion.div>

            {/* Bold Serif Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-bold text-[#1C1917] tracking-tight leading-[1.12]"
            >
              Pure, Traditional{" "}
              <span className="text-[#135D18]">
                Date Palm Jaggery
              </span>{" "}
              Straight From{" "}
              <span className="relative whitespace-nowrap text-[#B45309]">
                Nature&apos;s Home
              </span>
            </motion.h1>

            {/* Subheadline highlighting village craftsmanship */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl font-normal"
            >
              Harvested at dawn by generational Gachis in Bengal&apos;s remote villages,
              slow-boiled in woodfired copper and earthen pans without artificial sugar,
              molasses, or chemicals. Experience the authentic, melt-in-mouth aroma of true
              winter liquid gold.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1 w-full sm:w-auto"
            >
              {/* Primary CTA */}
              <Button
                onClick={() => {
                  const el = document.getElementById("products");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  } else {
                    openCart();
                  }
                }}
                size="lg"
                className="bg-[#135D18] hover:bg-[#0e4913] text-white rounded-full px-7 py-6 text-base font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 active:scale-95 flex items-center gap-2.5 cursor-pointer w-full sm:w-auto justify-center"
              >
                <span>Shop Pure Gur</span>
                <ArrowRight className="size-4.5" />
              </Button>

              {/* Secondary CTA */}
              <Button
                onClick={() => setShowCraftModal(true)}
                variant="outline"
                size="lg"
                className="border-[#E6DCCD] bg-white/80 hover:bg-white text-[#1C1917] hover:text-[#135D18] rounded-full px-6 py-6 text-base font-medium shadow-xs hover:shadow transition-all duration-200 active:scale-95 flex items-center gap-2.5 cursor-pointer w-full sm:w-auto justify-center"
              >
                <div className="size-6 rounded-full bg-[#B45309]/15 text-[#B45309] flex items-center justify-center">
                  <Play className="size-3 fill-current ml-0.5" />
                </div>
                <span>How We Make It</span>
              </Button>
            </motion.div>

            {/* Social Proof & Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="pt-4 border-t border-[#E6DCCD]/80 flex flex-wrap items-center gap-6 sm:gap-8 w-full text-xs font-semibold text-[#57534E]"
            >
              <div className="flex items-center gap-2 text-[#135D18]">
                <CheckCircle2 className="size-4.5" />
                <span>100% Lab Certified Raw</span>
              </div>
              <div className="flex items-center gap-2 text-[#B45309]">
                <TreePine className="size-4.5" />
                <span>Faridpur &amp; Jashore Harvest</span>
              </div>
              <div className="flex items-center gap-2 text-[#1C1917]">
                <Sparkles className="size-4 text-amber-500" />
                <span>Chemical-Free Organic Gur &amp; Honey</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: High-Aesthetic Visual Showcase Card */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center items-center">
            {/* Soft background aura */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#B45309]/20 via-[#135D18]/15 to-amber-200/20 rounded-[3rem] blur-2xl -z-10" />

            {/* Main Showcase Card Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative w-full max-w-md sm:max-w-lg lg:max-w-none"
            >
              {/* Main Visual Card - Pure, Clean, Top-Notch Showcase */}
              <div className="relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl bg-stone-900 group">
                <div className="relative aspect-[4/5] sm:aspect-[4/4.8] w-full">
                  <Image
                    src="/hero-jaggery-honey.png"
                    alt="Authentic organic date palm jaggery and pure raw honey - Aponkuthi"
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle ambient gradient overlay for cinematic depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Craftsmanship Modal ("How We Make It") */}
      <AnimatePresence>
        {showCraftModal && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowCraftModal(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto overscroll-contain"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-[#FAF8F5] border border-[#E6DCCD] rounded-3xl max-w-lg w-full max-h-[88dvh] flex flex-col shadow-2xl relative text-[#1C1917] overflow-hidden my-auto"
            >
              {/* Sticky Modal Header */}
              <div className="p-5 sm:p-6 pb-3 border-b border-[#E6DCCD]/80 flex items-start justify-between gap-4 shrink-0 bg-[#FAF8F5]">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#135D18]/10 text-[#135D18] text-xs font-semibold mb-1.5">
                    <Flame className="size-3.5" />
                    <span>The Village Heritage</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917]">
                    How APONKUTHI Gur is Made
                  </h3>
                  <p className="text-xs text-[#57534E] mt-0.5">
                    Centuries-old 4-step village craftsmanship from Bengal
                  </p>
                </div>

                <button
                  onClick={() => setShowCraftModal(false)}
                  className="p-2 rounded-full hover:bg-stone-200/80 text-stone-500 transition-colors shrink-0 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Scrollable Step Content Body */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-3.5 flex-1 overscroll-contain">
                {[
                  {
                    step: "01",
                    title: "Dawn Sap Harvesting",
                    desc: "Skilled Gachis climb tall date palm trees at 4:00 AM to collect fresh, cold overnight sap before sunrise.",
                  },
                  {
                    step: "02",
                    title: "Natural Filtration",
                    desc: "The sweet sap is double-strained through pristine cotton cloths to remove natural impurities without chemicals.",
                  },
                  {
                    step: "03",
                    title: "Woodfire Slow Simmer",
                    desc: "Simmered for 4–5 hours in wide iron & copper pans over dried firewood until golden, aromatic liquid jaggery forms.",
                  },
                  {
                    step: "04",
                    title: "Clay Handi Settling",
                    desc: "Poured into earthen handis and glass jars without additives or sucrose to preserve the heavenly caramel fragrance.",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-white border border-[#E6DCCD]"
                  >
                    <span className="size-7 rounded-lg bg-[#135D18] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-[#1C1917]">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sticky Modal Footer */}
              <div className="p-4 sm:p-5 pt-3 border-t border-[#E6DCCD] bg-[#FAF8F5] flex items-center justify-between gap-3 shrink-0">
                <span className="text-[11px] text-[#57534E] font-medium hidden sm:inline">
                  100% Raw • Zero Chemical Fitkiri
                </span>
                <Button
                  onClick={() => {
                    setShowCraftModal(false);
                    openCart();
                  }}
                  className="bg-[#135D18] hover:bg-[#0e4913] text-white rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold w-full sm:w-auto cursor-pointer"
                >
                  Taste The Purity
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
