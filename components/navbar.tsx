"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useCart } from "@/components/cart-context";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  // { label: "Our Story", href: "#our-story" },
  { label: "Products", href: "#products" },
  { label: "Purity Promise", href: "#purity-promise" },
  { label: "Reviews", href: "#reviews" },
];

export function Navbar() {
  const { totalItems, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm border-b border-[#E6DCCD]"
          : "bg-[#FAF8F5]/85 backdrop-blur-xs border-b border-[#E6DCCD]/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 lg:h-22">
          {/* Left: Brand logo (Enlarged, no borders, no duplicate text) */}
          <Link
            href="/"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#135D18] rounded-xl group py-1"
            aria-label="APONKUTHI Home"
          >
            {/* Enlarged logo with proper aspect ratio and blend */}
            <div className="relative h-13 sm:h-16 md:h-18 w-26 sm:w-32 md:w-36 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="APONKUTHI"
                fill
                priority
                className="object-contain mix-blend-multiply"
              />
            </div>
          </Link>

          {/* Center: Desktop Navigation Links (Clean hover color transition) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm xl:text-base font-medium text-[#1C1917]/80 hover:text-[#135D18] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Actions (Cart, Order Now, Mobile Toggle) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Cart Button with live count badge */}
            <button
              onClick={openCart}
              className="relative p-2.5 sm:p-3 rounded-full text-[#1C1917] hover:text-[#135D18] bg-white/80 hover:bg-white border border-[#E6DCCD] shadow-2xs hover:shadow-xs transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#135D18] cursor-pointer"
              aria-label="View shopping cart"
            >
              <ShoppingBag className="size-5 sm:size-5.5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#B45309] text-white text-[10px] sm:text-[11px] font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center shadow-xs border-2 border-[#FAF8F5] animate-in zoom-in-75">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Order Now CTA Button */}
            <Button
              onClick={openCart}
              className="bg-[#135D18] hover:bg-[#0e4913] text-white font-semibold text-xs sm:text-sm md:text-base rounded-full px-3.5 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 flex items-center gap-1.5 sm:gap-2 cursor-pointer"
            >
              <span>Order Now</span>
              <ArrowRight className="size-3.5 sm:size-4" />
            </Button>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl border border-[#E6DCCD] bg-white/80 text-[#1C1917] hover:text-[#135D18] hover:bg-stone-100 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="size-5 text-[#135D18]" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Full Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="lg:hidden border-b border-[#E6DCCD] bg-[#FAF8F5] shadow-xl overflow-hidden px-4 pt-3 pb-6 space-y-4"
          >
            {/* Quick Mobile Links */}
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl text-base font-semibold text-[#1C1917] hover:bg-[#F3ECE2] hover:text-[#135D18] transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="size-4 text-stone-400" />
                </a>
              ))}
            </div>

            {/* Mobile Action Buttons */}
            <div className="pt-3 border-t border-[#E6DCCD]/80 space-y-2.5">
              {/* Primary Mobile Order CTA */}
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCart();
                }}
                className="w-full bg-[#135D18] hover:bg-[#0e4913] text-white py-3.5 rounded-2xl font-bold shadow-md flex items-center justify-center gap-2 text-sm"
              >
                <ShoppingBag className="size-4" />
                <span>View Cart &amp; Order ({totalItems} items)</span>
              </Button>

              {/* WhatsApp Quick Order button */}
              <a
                href="https://wa.me/8801352385128?text=Hi%20APONKUTHI,%20I%20would%20like%20to%20order%20pure%20date%20palm%20jaggery."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs sm:text-sm transition-colors shadow-2xs"
              >
                <MessageCircle className="size-4 fill-current" />
                <span>Order via WhatsApp (01352385128)</span>
              </a>

              {/* Helpline Phone Call */}
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#E6DCCD] text-xs text-[#57534E]">
                <a
                  href="tel:+8801352385128"
                  className="flex items-center gap-1.5 font-medium hover:text-[#135D18] transition-colors"
                >
                  <Phone className="size-3.5 text-[#135D18]" />
                  Helpline: 01352385128
                </a>
                <span className="text-[10px] text-[#B45309] font-bold">
                  9 AM - 10 PM
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
