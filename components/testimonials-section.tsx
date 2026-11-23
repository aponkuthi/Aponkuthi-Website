"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  CheckCircle2,
  Quote,
  Heart,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShoppingBag,
} from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  productBought: string;
  favoriteUse: string;
  rating: number;
  review: string;
  language: "bn" | "en";
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Nusrat Jahan",
    location: "Gulshan-2, Dhaka",
    productBought: "Khejurer Jhola Gur (1kg Jar)",
    favoriteUse: "Dudh Chitoi & Winter Pitha",
    rating: 5,
    language: "en",
    review:
      "The authentic, smoky aroma of Aponkuthi's Jhola Gur took me right back to my childhood winter mornings in Jashore! Pure date palm nectar with zero sugar adulteration.",
  },
  {
    id: 2,
    name: "তানভীর আহমেদ",
    location: "ধানমন্ডি, ঢাকা",
    productBought: "খাঁটি দানাদার পাটালি গুড় (২ কেজি)",
    favoriteUse: "সকালের লাল চা ও প্রতিদিনের মিষ্টি",
    rating: 5,
    language: "bn",
    review:
      "সুপারশপের শক্ত পাটালি গুড়ের সাথে এটার কোনো তুলনাই হয় না। হাত দিয়ে আলতো চাপ দিলেই নরম হয়ে ভেঙে যায় আর মুখে দিলেই মিলিয়ে যায়। একদম খাঁটি দানাদার পাটালি!",
  },
  {
    id: 3,
    name: "Syeda Farhana Rahman",
    location: "Nasirabad, Chattogram",
    productBought: "Jhola Gur + Patali Gur Combo",
    favoriteUse: "Payesh & Rice Flour Pancakes",
    rating: 5,
    language: "en",
    review:
      "Impressed with the hygienic food-grade glass packaging. Received in Chattogram within 48 hours without a single drop leaked. The thickness and smoky aroma are truly unmatched.",
  },
  {
    id: 4,
    name: "মাহমুদুল হাসান রনি",
    location: "উত্তরা সেক্টর-৩, ঢাকা",
    productBought: "গাওয়া নলেন ঝোলা গুড় (১ কেজি জার)",
    favoriteUse: "দুধ চিতই ও পুলি পিঠা",
    rating: 5,
    language: "bn",
    review:
      "ঝোলার ঘ্রাণটা পুরো ঘর ভরে ফেলেছিল! মা চিতই পিঠা আর পায়েশ বানিয়েছিল, সবাই একবাক্যে বলেছে বহু বছর পর আসল নলেন গুড়ের স্বাদ পাওয়া গেল। কোনো রকম চিনির দানা বা কৃত্রিম স্বাদ নেই।",
  },
  {
    id: 5,
    name: "Engr. Rezwanul Karim",
    location: "Banani DOHS, Dhaka",
    productBought: "Sundarban Raw Wild Honey (500g)",
    favoriteUse: "Morning Warm Water & Immunity",
    rating: 5,
    language: "en",
    review:
      "The Sundarban Raw Wild Honey has that distinct mangrove floral pungency and raw enzyme froth on top that proves it was never heated or ultra-filtered. Truly pristine harvest.",
  },
  {
    id: 6,
    name: "নাজমা বেগম",
    location: "উপশহর, সিলেট",
    productBought: "খাঁটি বরই ফুলের মধু (১ কেজি)",
    favoriteUse: "বাচ্চাদের প্রতিদিনের দুধ ও চা",
    rating: 5,
    language: "bn",
    review:
      "বরই ফুলের মধুটা অসাধারণ সুস্বাদু ও ঘন। চিনির বিকল্প হিসেবে পুরো পরিবার খাচ্ছি। কাঁচের জারে সুরক্ষিত অবস্থায় খুব দ্রুত ডেলিভারি পেয়েছি। ধন্যবাদ আপনকুঠি!",
  },
  {
    id: 7,
    name: "Ashiqur Rahman",
    location: "Mirpur DOHS, Dhaka",
    productBought: "Khejurer Patali Gur (1kg Block)",
    favoriteUse: "Family Pitha Making",
    rating: 5,
    language: "en",
    review:
      "Most Patali Gur in the market is hardened with alum (fitkiri) and artificial sugar syrup. Aponkuthi's block melts smoothly on the tongue with rich caramel notes. 10/10 purity!",
  },
  {
    id: 8,
    name: "কাজী আশরাফুল আলম",
    location: "খালিশপুর, খুলনা",
    productBought: "গাওয়া নলেন ঝোলা গুড় (২ কেজি)",
    favoriteUse: "শীতকালীন ভাপা ও চিতই পিঠা",
    rating: 5,
    language: "bn",
    review:
      "আমার দাদাবাড়ির যশোরের গুড়ের স্মৃতির কথা মনে করিয়ে দিল। খাঁটি মাটির হাঁড়ির গন্ধে আর মধুর মতো ঘনত্বে পিঠার স্বাদ দশগুণ বেড়ে গেছে। পরের সপ্তাহে আরও ২ কেজি নিচ্ছি।",
  },
  {
    id: 9,
    name: "Farzana Chowdhury",
    location: "Bashundhara R/A, Dhaka",
    productBought: "Sundarban Honey + Patali Gur Combo",
    favoriteUse: "Daily Healthy Sweetener",
    rating: 5,
    language: "en",
    review:
      "Made Dudh-Chitoi with their liquid Nolen Gur yesterday. The caramel sweetness and silky consistency blended like a dream. Cash on delivery made the experience completely hassle-free.",
  },
  {
    id: 10,
    name: "ইমতিয়াজ জামান",
    location: "ঝিলটুলি, ফরিদপুর",
    productBought: "খাঁটি দানাদার পাটালি গুড় (১ কেজি)",
    favoriteUse: "চা ও প্রতিদিনের মিষ্টিমুখ",
    rating: 5,
    language: "bn",
    review:
      "ফরিদপুরের মানুষ হিসেবে আসল গুড় চিনি। আপনকুঠির পাটালিটা সত্যিই এক নম্বর কাঁচা রস থেকে তৈরি। মুখে দিলে বোঝাই যায় কোনো ক্ষতিকর হাইড্রোজ বা ফিটকিরি ব্যবহার করা হয়নি।",
  },
  {
    id: 11,
    name: "Dr. Shamim Ahmed",
    location: "Kandirpar, Cumilla",
    productBought: "Khejurer Jhola Gur (1kg Jar)",
    favoriteUse: "Winter Payesh & Breakfast Roti",
    rating: 5,
    language: "en",
    review:
      "Ordered the 1kg Jhola Gur jar. Natural amber texture, rich smoky caramel smell, and absolute zero chemical aftertaste. This is now our household's permanent winter staple.",
  },
  {
    id: 12,
    name: "রুমানা আফরোজ",
    location: "বগুড়া সদর, বগুড়া",
    productBought: "সুন্দরবনের প্রাকৃতিক চাকের মধু (১ কেজি)",
    favoriteUse: "ঔষধি ব্যবহার ও সর্দি-কাশির পথ্য",
    rating: 5,
    language: "bn",
    review:
      "খাঁটি সুন্দরবনের মধুর ঝাঁঝ আর প্রাকৃতিক স্বাদ একদম স্পষ্ট। সর্দি-কাশিতে ঘরে দারুণ উপকার পেয়েছি। আসল পণ্যের জন্য এখন থেকে আপনকুঠিই আমার প্রথম ভরসা।",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalReviews = TESTIMONIALS.length;

  // Responsive items per view helper
  const getVisibleCards = useCallback(() => {
    // Return 3 items wrapped circularly
    const items = [];
    for (let i = 0; i < 3; i++) {
      items.push(TESTIMONIALS[(currentIndex + i) % totalReviews]);
    }
    return items;
  }, [currentIndex, totalReviews]);

  // Automatic Swipe Effect (Every 3.8s, pauses on user hover)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalReviews);
    }, 3800);

    return () => clearInterval(interval);
  }, [isPaused, totalReviews]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalReviews) % totalReviews);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalReviews);
  };

  const visibleCards = getVisibleCards();

  return (
    <section id="reviews" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden bg-[#FAF8F5]">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#B45309]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#135D18]/10 border border-[#135D18]/20 text-[#135D18]">
            <Heart className="size-3.5 fill-[#135D18] text-[#135D18]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide">
              Real Stories from Bengal Kitchens • গ্রাহকদের সত্যি মতামত
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917] tracking-tight">
            Loved for Our <span className="text-[#B45309]">Aroma &amp; Purity</span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#57534E] leading-relaxed">
            ঢাকা, চট্টগ্রাম ও সারাদেশের ১,২০০+ পরিবারের আস্থা ও ভালোবাসায় ধন্য আপনকুঠির খাঁটি গুড় ও মধু।
          </p>
        </div>

        {/* Carousel Container (Auto-Swiping with Pause on Hover) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative px-2 sm:px-4"
        >
          {/* Navigation Controls on Desktop (Floating Side Arrows) */}
          <button
            type="button"
            onClick={handlePrev}
            className="hidden md:flex absolute -left-2 lg:-left-5 top-1/2 -translate-y-1/2 z-20 size-11 rounded-full bg-white hover:bg-stone-50 text-[#1C1917] border-2 border-[#E6DCCD] shadow-md items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Previous review"
          >
            <ChevronLeft className="size-5 text-[#135D18]" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="hidden md:flex absolute -right-2 lg:-right-5 top-1/2 -translate-y-1/2 z-20 size-11 rounded-full bg-white hover:bg-stone-50 text-[#1C1917] border-2 border-[#E6DCCD] shadow-md items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Next review"
          >
            <ChevronRight className="size-5 text-[#135D18]" />
          </button>

          {/* Review Cards Grid with Smooth Transition */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleCards.map((item, idx) => (
                <motion.div
                  key={`${item.id}-${idx}`}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={`bg-white rounded-3xl border-2 border-[#E6DCCD] p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-[#135D18]/30 transition-all duration-300 flex flex-col justify-between relative group ${
                    idx === 2 ? "hidden lg:flex" : idx === 1 ? "hidden md:flex" : "flex"
                  }`}
                >
                  <div className="space-y-4">
                    {/* 5-Star Rating & Quote Icon */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#B45309]">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="size-4 fill-current" />
                        ))}
                        <span className="text-xs font-bold text-[#1C1917] ml-1.5">
                          5.0
                        </span>
                      </div>
                      <Quote className="size-6 text-[#B45309]/20 group-hover:text-[#B45309]/40 transition-colors" />
                    </div>

                    {/* Review Text */}
                    <p className="text-xs sm:text-sm text-[#1C1917] leading-relaxed italic line-clamp-4">
                      &ldquo;{item.review}&rdquo;
                    </p>

                    {/* Favorite Use Tag */}
                    <div className="pt-1">
                      <span className="inline-block text-[11px] font-semibold text-[#135D18] bg-[#135D18]/10 px-2.5 py-0.5 rounded-full">
                        ব্যবহার: {item.favoriteUse}
                      </span>
                    </div>
                  </div>

                  {/* Customer Information (Clean typography, NO images) */}
                  <div className="pt-4 mt-4 border-t border-[#E6DCCD]/80 space-y-1.5">
                    {/* Name + Verified Badge */}
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-sm sm:text-base text-[#1C1917] leading-tight">
                        {item.name}
                      </h4>
                      <CheckCircle2 className="size-3.5 text-[#135D18] shrink-0" />
                      <span className="text-[10px] font-semibold text-[#135D18] bg-[#135D18]/10 px-1.5 py-0.2 rounded-full">
                        Verified Buyer
                      </span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-1 text-[11px] text-[#57534E]">
                      <MapPin className="size-3 text-[#B45309] shrink-0" />
                      <span>{item.location}</span>
                    </div>

                    {/* Product Bought ("Konta niche sheita") */}
                    <div className="flex items-center gap-1 text-[11px] font-medium text-[#135D18]">
                      <ShoppingBag className="size-3 text-[#135D18] shrink-0" />
                      <span className="truncate">অর্ডার করেছেন: {item.productBought}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Mobile Navigation Arrows & Dot Indicators */}
          <div className="flex items-center justify-between mt-6 pt-2">
            <button
              type="button"
              onClick={handlePrev}
              className="flex md:hidden size-9 rounded-full bg-white text-[#1C1917] border border-[#E6DCCD] shadow-xs items-center justify-center active:scale-95 cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft className="size-4 text-[#135D18]" />
            </button>

            {/* Pagination Dots (Representing 12 reviews) */}
            <div className="flex items-center justify-center gap-1.5 mx-auto">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === currentIndex
                      ? "w-6 bg-[#135D18]"
                      : "w-2 bg-stone-300 hover:bg-stone-400"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="flex md:hidden size-9 rounded-full bg-white text-[#1C1917] border border-[#E6DCCD] shadow-xs items-center justify-center active:scale-95 cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight className="size-4 text-[#135D18]" />
            </button>
          </div>
        </div>

        {/* Aggregate Review Stats Bar */}
        <div className="mt-10 sm:mt-12 max-w-2xl mx-auto rounded-2xl bg-white border border-[#E6DCCD] p-4 sm:p-5 shadow-xs flex items-center justify-around text-center">
          <div>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#135D18] block">
              4.9 / 5.0
            </span>
            <span className="text-[11px] text-[#57534E] font-medium">Average Customer Rating</span>
          </div>
          <div className="h-8 w-px bg-stone-200" />
          <div>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#B45309] block">
              98.7%
            </span>
            <span className="text-[11px] text-[#57534E] font-medium">Repeat Winter Orders</span>
          </div>
          <div className="h-8 w-px bg-stone-200 hidden sm:block" />
          <div className="hidden sm:block">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] block">
              1,200+
            </span>
            <span className="text-[11px] text-[#57534E] font-medium">Jars Delivered This Season</span>
          </div>
        </div>
      </div>
    </section>
  );
}
