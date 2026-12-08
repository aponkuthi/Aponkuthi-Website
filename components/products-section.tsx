"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  ShoppingBag,
  Plus,
  Minus,
  Star,
  Check,
  Flame,
  Award,
  X,
  Eye,
  Info,
  Package,
} from "lucide-react";
import { useCart } from "@/components/cart-context";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type ProductCategory =
  | "all"
  | "jaggery"
  | "honey"
  | "dates"
  | "oil-ghee"
  | "spices"
  | "rice-powder";

interface WeightVariant {
  weight: string;
  label: string;
  price: number;
  isBestValue?: boolean;
  savingsBadge?: string;
}

interface ProductData {
  id: string;
  category: Exclude<ProductCategory, "all">;
  categoryLabel: string;
  name: string;
  bengaliName: string;
  tagline: string;
  description: string;
  image?: string;
  rating: number;
  reviewCount: number;
  features: string[];
  variants: WeightVariant[];
}

const CATEGORIES: { id: ProductCategory; label: string; bengali: string }[] = [
  { id: "all", label: "All", bengali: "সব পণ্য" },
  { id: "jaggery", label: "Jaggery", bengali: "গুড়" },
  { id: "honey", label: "Honey", bengali: "মধু" },
  { id: "dates", label: "Dates", bengali: "খেজুর" },
  { id: "oil-ghee", label: "Oil & Ghee", bengali: "তেল ও ঘি" },
  { id: "spices", label: "Spices", bengali: "মসলা" },
  { id: "rice-powder", label: "Rice Powder", bengali: "চালের গুঁড়া" },
];

const PRODUCTS: ProductData[] = [
  // ৫. গুড় (Jaggery)
  {
    id: "foil-patali-gur",
    category: "jaggery",
    categoryLabel: "গুড় • Jaggery",
    name: "Khati Khejurer Foil Patali",
    bengaliName: "খাঁটি খেজুরের ফয়েল পাটালি",
    tagline: "Pure Foil Patali Jaggery",
    description:
      "যশোর ও ফরিদপুরের দক্ষ গাছিদের হাতে ভোরের তাজা কাঁচা খেজুরের রস কাঠের চুলায় ধীর আঁচে জ্বাল দিয়ে তৈরি শতভাগ খাঁটি ফয়েল পাটালি। এতে কোনো চিনি, ফিটকিরি বা ক্ষতিকর হাইড্রোজ মেশানো হয় না। হাতের হালকা চাপে ভেঙে যায় এবং মুখে দিলেই নরম হয়ে গলে যায়।",
    image: "/products/foyel-patali.jpeg",
    rating: 5.0,
    reviewCount: 47,
    features: [
      "চিনি, ফিটকিরি বা কোনো রাসায়নিক ছাড়া শতভাগ খাঁটি খেজুরের রসে তৈরি",
      "শক্ত নয়—হাতের আলতো চাপে নরম হয়ে ভেঙে যায় ও মুখে গলে যায়",
      "ফয়েল মোল্ডে স্বাস্থ্যসম্মতভাবে তৈরি হওয়ায় দীর্ঘদিন আসল সুবাস অটুট থাকে",
      "পিঠা, পায়েশ, ক্ষীর ও প্রতিদিনের স্বাস্থ্যকর মিষ্টিমুখের জন্য আদর্শ",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 225 },
      { weight: "1kg", label: "1kg", price: 450, isBestValue: true },
    ],
  },
  {
    id: "jhola-gur",
    category: "jaggery",
    categoryLabel: "গুড় • Jaggery",
    name: "Khati Khejurer Jhola Gur",
    bengaliName: "খাঁটি খেজুরের ঝোলা গুড়",
    tagline: "Pure Liquid Date Palm Jaggery",
    description:
      "শীতের ভোরের কাঁচা খেজুরের রস ঐতিহ্যবাহী কাঠের চুলায় ধীর আঁচে জ্বাল দিয়ে তৈরি ঘন, সোনালী-বাদামী খাঁটি ঝোলা গুড় (নলেন গুড়)। কোনো ধরনের চিনির শিরা বা কৃত্রিম ফ্লেভার ছাড়াই এর প্রাকৃতিক সুবাস শীতের পিঠা ও পায়েশে এনে দেয় গ্রামের আসল স্বাদ।",
    image: "/products/normal-jhola-gur.jpeg",
    rating: 5.0,
    reviewCount: 42,
    features: [
      "শতভাগ তাজা খেজুরের কাঁচা রস থেকে তৈরি, ০% চিনি বা কেমিক্যাল",
      "ঘন, মসৃণ টেক্সচার এবং প্রাকৃতিক খেজুর রসের মনমাতানো আসল ঘ্রাণ",
      "দুধ চিতই, ভাপা পিঠা, পাটিসাপটা, পায়েশ ও রুটির সাথে অসাধারণ স্বাদ",
      "লিক-প্রুফ ফুড-গ্রেড পাত্রে সুরক্ষিত ও স্বাস্থ্যসম্মত প্যাকেজিং",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 210 },
      { weight: "1kg", label: "1kg", price: 420, isBestValue: true },
    ],
  },
  {
    id: "danadar-jhola-gur",
    category: "jaggery",
    categoryLabel: "গুড় • Jaggery",
    name: "Danadar Jhola Gur",
    bengaliName: "খাঁটি খেজুরের দানাদার ঝোলা গুড়",
    tagline: "Granular Liquid Date Palm Jaggery",
    description:
      "ভোরের প্রথম কাঁচা রস ধীর আঁচে ঘন করে তৈরি প্রাকৃতিক নরম দানাদার ঝোলা গুড়। চিনি ছাড়াই রসের স্বাভাবিক ঘনত্বে তৈরি সূক্ষ্ম নরম দানাগুলো মুখে দিলে অসাধারণ স্বাদ ও ঘ্রাণ ছড়িয়ে দেয়।",
    image: "/products/danadar-jhula-gur.jpeg",
    rating: 4.9,
    reviewCount: 29,
    features: [
      "প্রাকৃতিকভাবে সৃষ্ট নরম ও সুস্বাদু দানাদার টেক্সচার (চিনির শক্ত দানা নয়)",
      "কোনো ফিটকিরি, হাইড্রোজ বা কৃত্রিম রং মেশানো হয়নি",
      "সরাসরি যশোরের অভিজ্ঞ গাছিদের তত্ত্বাবধানে প্রস্তুতকৃত",
      "গরম ভাপা পিঠা, মুড়ি-চিড়া ও সকালের নাস্তায় অনন্য স্বাদ",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 225 },
      { weight: "1kg", label: "1kg", price: 450, isBestValue: true },
    ],
  },

  // ৬. মধু (Honey)
  {
    id: "sundarban-honey",
    category: "honey",
    categoryLabel: "মধু • Honey",
    name: "Sundarban Chaker Modhu",
    bengaliName: "সুন্দরবনের চাকের মধু",
    tagline: "Pure Wild Mangrove Forest Honey",
    description:
      "সুন্দরবনের গভীর ম্যানগ্রোভ বনের খলিশা, গরান ও বাইন ফুলের প্রাকৃতিক চাক থেকে অভিজ্ঞ মৌয়ালদের মাধ্যমে সরাসরি সংগৃহীত খাঁটি 'র' মধু। কোনো তাপ প্রয়োগ বা আল্ট্রা-ফিল্টারিং না করায় এর প্রাকৃতিক এনজাইম, পোলেন ও ঔষধি গুণাগুণ শতভাগ অটুট থাকে।",
    image: "/products/shundorbon-modhu.jpeg",
    rating: 5.0,
    reviewCount: 48,
    features: [
      "সরাসরি সুন্দরবনের প্রাকৃতিক মৌচাক থেকে সংগৃহীত খাঁটি 'র' মধু",
      "হিট-প্রসেস বা কেমিক্যাল ফিল্টার ছাড়াই বোতলজাত, তাই উপরে প্রাকৃতিক ফেনা জমতে পারে",
      "হালকা পাতলা কনসিস্টেন্সি এবং বুনো ফুলের প্রাকৃতিক ঝাঁঝালো স্বাদ ও ঘ্রাণ",
      "রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি, সর্দি-কাশি ও প্রাকৃতিক এনার্জির সেরা উৎস",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 800 },
      { weight: "1kg", label: "1kg", price: 1600, isBestValue: true },
    ],
  },
  {
    id: "boroi-honey",
    category: "honey",
    categoryLabel: "মধু • Honey",
    name: "Boroi Phuler Modhu",
    bengaliName: "বরই ফুলের মধু",
    tagline: "Pure Jujube Blossom Honey",
    description:
      "শীতকালে গ্রামবাংলার বরই বাগানের ফোটা তাজা ফুল থেকে মৌমাছির সংগৃহীত শতভাগ খাঁটি মনো-ফ্লোরাল বরই ফুলের মধু। এর রং উজ্জ্বল সোনালী, ঘনত্ব চমৎকার এবং স্বাদ অত্যন্ত মোলায়েম ও হালকা মিষ্টি-ফলের আভাযুক্ত।",
    image: "/products/boroi-ful-modhu.jpeg",
    rating: 5.0,
    reviewCount: 36,
    features: [
      "একক ফুলের (বরই ফুল) বিশুদ্ধ, সুস্বাদু ও ঘন সোনালী মধু",
      "প্রাকৃতিক মিষ্টি ও মোলায়েম স্বাদ—ছোট বাচ্চা থেকে বড় সবার পছন্দের",
      "কোনো চিনি, সিরাপ বা প্রিজারভেটিভ ছাড়া শতভাগ খাঁটি",
      "চায়ের সাথে, গরম পানিতে বা সকালের নাস্তায় নিয়মিত খাওয়ার জন্য সেরা",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 450 },
      { weight: "1kg", label: "1kg", price: 900, isBestValue: true },
    ],
  },
  {
    id: "lichu-honey",
    category: "honey",
    categoryLabel: "মধু • Honey",
    name: "Lichu Phuler Modhu",
    bengaliName: "লিচু ফুলের মধু",
    tagline: "Pure Litchi Blossom Honey",
    description:
      "বসন্তে লিচু বাগানের তাজা ফুল থেকে মৌমাছির সংগৃহীত খাঁটি লিচু ফুলের মধু। হালকা সোনালী রং ও লিচু ফুলের মিষ্টি প্রাকৃতিক সুবাসের কারণে এটি অত্যন্ত জনপ্রিয়, হালকা ও সুস্বাদু।",
    image: "/products/lichu-ful-modhu.jpeg",
    rating: 4.9,
    reviewCount: 24,
    features: [
      "লিচু বাগানের তাজা ফুল থেকে সংগৃহীত শতভাগ প্রাকৃতিক মধু",
      "হালকা সোনালী রং ও মনোরম ফ্লোরাল ঘ্রাণ, কোনো তীব্র ঝাঁঝ নেই",
      "সম্পূর্ণ কাঁচা ও আন-হিটেড, প্রাকৃতিক ভিটামিন ও মিনারেল সমৃদ্ধ",
      "বাচ্চাদের দুধ, রুটি, ওটস বা শরবতের প্রাকৃতিক মিষ্টি হিসেবে দারুণ উপযোগী",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 400 },
      { weight: "1kg", label: "1kg", price: 800, isBestValue: true },
    ],
  },
  {
    id: "sorisha-honey",
    category: "honey",
    categoryLabel: "মধু • Honey",
    name: "Sorisha Phuler Modhu",
    bengaliName: "সরিষা ফুলের মধু",
    tagline: "Pure Mustard Blossom Honey",
    description:
      "শীতকালে হলুদ সরিষা ক্ষেতের তাজা ফুল থেকে মৌমাছির সংগৃহীত শতভাগ খাঁটি সরিষা ফুলের মধু। খাঁটি সরিষা ফুলের মধুর আসল বৈশিষ্ট্য হলো—শীতকালে বা ঠান্ডা আবহাওয়ায় এটি প্রাকৃতিকভাবেই সাদাটে ক্রিমি আকারে জমে যায়।",
    image: "/products/sorisha-ful-modhu.jpeg",
    rating: 4.8,
    reviewCount: 19,
    features: [
      "শীতের সরিষা ফুলের শতভাগ খাঁটি ও প্রাকৃতিক মধু",
      "ঠান্ডায় প্রাকৃতিকভাবে জমে যাওয়া (ক্রিস্টালাইজেশন) এর খাঁটিত্বের আসল প্রমাণ",
      "প্রাকৃতিক গ্লুকোজ ও অ্যান্টি-অক্সিডেন্ট সমৃদ্ধ, যা শরীরের শক্তি ও উষ্ণতা বাড়ায়",
      "সর্দি-কাশি উপশম ও প্রতিদিনের চিনির স্বাস্থ্যকর বিকল্প হিসেবে দারুণ কার্যকর",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 350 },
      { weight: "1kg", label: "1kg", price: 700, isBestValue: true },
    ],
  },
  {
    id: "kalojira-honey",
    category: "honey",
    categoryLabel: "মধু • Honey",
    name: "Kalojira Phuler Modhu",
    bengaliName: "কালো জিরা ফুলের মধু",
    tagline: "Pure Black Seed Blossom Honey",
    description:
      "কালো জিরা ক্ষেতের ফুল থেকে সংগৃহীত অত্যন্ত বিরল ও ঔষধি গুণসম্পন্ন গাঢ় বাদামী-কালচে রঙের খাঁটি মধু। এর স্বাদে রয়েছে কালো জিরার হালকা ভেষজ ঘ্রাণ ও মোলায়েম গভীর মিষ্টতা।",
    image: "/products/kalojira-ful-modhu.jpeg",
    rating: 5.0,
    reviewCount: 33,
    features: [
      "কালো জিরা ফুলের বিশুদ্ধ, গাঢ় রঙের প্রিমিয়াম ভেষজ মধু",
      "কালো জিরার প্রাকৃতিক সুবাস ও অনন্য ঔষধি গুণাগুণ সমৃদ্ধ",
      "শতভাগ আন-ফিল্টার্ড ও তাপমুক্ত, কোনো কৃত্রিম উপাদান নেই",
      "রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি, হজমশক্তি উন্নতি ও শ্বাসকষ্টে বিশেষ উপকারী",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 500 },
      { weight: "1kg", label: "1kg", price: 1000, isBestValue: true },
    ],
  },

  // ১. খেজুর (Dates)
  {
    id: "ajwa-dates",
    category: "dates",
    categoryLabel: "খেজুর • Dates",
    name: "Ajwa Dates",
    bengaliName: "আজুয়া খেজুর",
    tagline: "Premium Madinah Ajwa Dates",
    description:
      "সৌদি আরবের মদিনা থেকে সরাসরি আমদানিকৃত প্রিমিয়াম গ্রেডের আসল আজুয়া খেজুর। গাঢ় কালো রঙের নরম, মাংসল ও পরিমিত প্রাকৃতিক মিষ্টি এই খেজুর পুষ্টিগুণে ভরপুর ও হৃদস্বাস্থ্যের জন্য অত্যন্ত উপকারী।",
    image: "/products/ajwah.jpeg",
    rating: 5.0,
    reviewCount: 41,
    features: [
      "মদিনার আসল প্রিমিয়াম গ্রেড গাঢ় কালো আজুয়া খেজুর",
      "নরম, মাংসল ও অতিরিক্ত কড়া নয়—পরিমিত প্রাকৃতিক মিষ্টি স্বাদ",
      "কোনো গ্লুকোজ সিরাপ, চিনি বা কৃত্রিম তেল ব্রাশ করা হয়নি",
      "ফাইবার, আয়রন ও অ্যান্টি-অক্সিডেন্ট সমৃদ্ধ; ইফতার ও প্রতিদিনের পুষ্টির জন্য সেরা",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 600 },
      { weight: "1kg", label: "1kg", price: 1200, isBestValue: true },
    ],
  },
  {
    id: "medjool-dates",
    category: "dates",
    categoryLabel: "খেজুর • Dates",
    name: "Medjool Dates",
    bengaliName: "মেডজুল খেজুর",
    tagline: "King of Dates • Jumbo Soft",
    description:
      "'খেজুরের রাজা' হিসেবে পরিচিত বড় আকারের রসালো ও নরম প্রিমিয়াম মেডজুল খেজুর। প্রাকৃতিক ক্যারামেলের মতো গভীর মিষ্টি স্বাদ ও নরম শাঁসের কারণে এটি সব বয়সীদের অত্যন্ত প্রিয়।",
    image: "/products/medjul.jpeg",
    rating: 5.0,
    reviewCount: 27,
    features: [
      "বড় আকারের (জাম্বো সাইজ) নরম, রসালো ও মাংসল খেজুর",
      "মুখে দিলে প্রাকৃতিক ক্যারামেলের মতো সমৃদ্ধ মিষ্টি স্বাদ",
      "সম্পূর্ণ প্রাকৃতিক, কোনো কৃত্রিম প্রিজারভেটিভ বা বাড়তি চিনি নেই",
      "তাৎক্ষণিক শারীরিক শক্তি, পটাশিয়াম ও প্রাকৃতিক ফাইবারের চমৎকার উৎস",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 750 },
      { weight: "1kg", label: "1kg", price: 1500, isBestValue: true },
    ],
  },
  {
    id: "sukkari-dates",
    category: "dates",
    categoryLabel: "খেজুর • Dates",
    name: "Sukkari Dates",
    bengaliName: "সুক্কারি খেজুর",
    tagline: "Golden Sweet Sukkari Dates",
    description:
      "সোনালী-বাদামী রঙের অত্যন্ত নরম ও মধুর মতো মিষ্টি সৌদি আরবের জনপ্রিয় সুক্কারি খেজুর। মুখে দেওয়ার সাথে সাথেই গলে যাওয়ার মতো কোমল টেক্সচারের কারণে এটি বাচ্চা থেকে বয়স্ক সবার কাছেই ভীষণ প্রিয়।",
    image: "/products/sukkari.jpeg",
    rating: 4.9,
    reviewCount: 22,
    features: [
      "সোনালী-বাদামী রঙের নরম ও মুখে গলে যাওয়া (Melt-in-mouth) টেক্সচার",
      "মধুর মতো প্রাকৃতিক মিষ্টতা—কোনো কৃত্রিম শিরা ছাড়াই",
      "বাছাইকৃত তাজা ফলন ও স্বাস্থ্যসম্মত এয়ারটাইট প্যাকেজিং",
      "সকালের নাস্তা, ইফতার ও দুধের সাথে খাওয়ার জন্য দারুণ পুষ্টিকর",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 500 },
      { weight: "1kg", label: "1kg", price: 1000, isBestValue: true },
    ],
  },

  // ৪. তেল ও ঘি (Oil & Ghee)
  {
    id: "sorishar-tel",
    category: "oil-ghee",
    categoryLabel: "তেল ও ঘি • Oil & Ghee",
    name: "Khati Sorishar Tel",
    bengaliName: "সরিষার তেল",
    tagline: "100% Cold-Pressed Mustard Oil",
    description:
      "বাছাইকৃত দেশি সরিষা ভালোভাবে পরিষ্কার করে রোদে শুকিয়ে ঐতিহ্যবাহী ঘানিতে কোল্ড-প্রেস পদ্ধতিতে ভাঙানো শতভাগ খাঁটি সরিষার তেল। এর প্রাকৃতিক তীব্র ঝাঁঝ ও ঘ্রাণ রান্না ও ভর্তায় এনে দেয় খাঁটি ঘরোয়া স্বাদ।",
    image: "/products/sorishar-tel.jpeg",
    rating: 5.0,
    reviewCount: 38,
    features: [
      "বাছাইকৃত দেশি সরিষা থেকে কোল্ড-প্রেস (ঘানি ভাঙা) পদ্ধতিতে প্রস্তুত",
      "কোনো কৃত্রিম ঝাঁঝ, রং, মিনারেল অয়েল বা প্রিজারভেটিভ মেশানো হয়নি",
      "প্রাকৃতিক ওমেগা-৩ ও স্বাস্থ্যকর ফ্যাটি অ্যাসিড শতভাগ অটুট থাকে",
      "ভর্তা, ইলিশ রান্না, আচার তৈরি ও প্রতিদিনের স্বাস্থ্যসম্মত রান্নার জন্য সেরা",
    ],
    variants: [
      { weight: "1kg", label: "1kg", price: 280 },
      { weight: "2kg", label: "2kg", price: 560, isBestValue: true },
      { weight: "5kg", label: "5kg", price: 1400 },
    ],
  },
  {
    id: "deshi-ghee",
    category: "oil-ghee",
    categoryLabel: "তেল ও ঘি • Oil & Ghee",
    name: "Pure Deshi Ghee",
    bengaliName: "দেশি ঘি",
    tagline: "Traditional Granular Cow Ghee",
    description:
      "গ্রামীণ খাঁটি গরুর দুধের সর জমিয়ে সনাতন পদ্ধতিতে ধীর আঁচে জ্বাল দিয়ে তৈরি সুগন্ধি ও দানাদার খাঁটি দেশি ঘি। কোনো ডালডা, পাম অয়েল বা কৃত্রিম ফ্লেভার ছাড়াই তৈরি এই ঘিয়ের খাঁটি ঘ্রাণ প্রতিটি খাবারকে করে তোলে অতুলনীয়।",
    image: "/products/ghee.jpeg",
    rating: 5.0,
    reviewCount: 44,
    features: [
      "শতভাগ খাঁটি দেশি গরুর দুধের সর থেকে তৈরি সুগন্ধি দানাদার ঘি",
      "কোনো ডালডা, ভেজিটেবল ফ্যাট বা কৃত্রিম এসেন্স মেশানো হয়নি",
      "স্বাভাবিক তাপমাত্রায় প্রাকৃতিক সোনালী রং ও দানাদার গঠন বজায় থাকে",
      "গরম ভাত, খিচুড়ি, পোলাও, বিরিয়ানি ও বাচ্চাদের পুষ্টিকর খাবারে অনন্য",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 700 },
      { weight: "1kg", label: "1kg", price: 1400, isBestValue: true },
    ],
  },

  // ৩. মসলা (Spices)
  {
    id: "holud-gura",
    category: "spices",
    categoryLabel: "মসলা • Spices",
    name: "Pure Holud Gura",
    bengaliName: "হলুদ গুঁড়া",
    tagline: "100% Pure Turmeric Powder",
    description:
      "বাছাইকৃত দেশি কাঁচা হলুদ ভালোভাবে ধুয়ে, সেদ্ধ করে ও রোদে শুকিয়ে নিজস্ব তত্ত্বাবধানে মিহি করে ভাঙানো শতভাগ খাঁটি হলুদ গুঁড়া। এতে কোনো কৃত্রিম রং, স্টার্চ বা চালের গুঁড়া মেশানো হয় না।",
    image: "/products/holud-gura.jpeg",
    rating: 4.9,
    reviewCount: 17,
    features: [
      "বাছাইকৃত দেশি রোদে শুকানো হলুদ থেকে ভাঙানো শতভাগ খাঁটি গুঁড়া",
      "ক্ষতিকর কৃত্রিম রং, চালের গুঁড়া বা কোনো ধরনের ভেজালমুক্ত",
      "প্রাকৃতিক কারকিউমিন সমৃদ্ধ হওয়ায় অল্প পরিমাণেই রান্নায় সুন্দর রং ও ঘ্রাণ আসে",
      "পরিচ্ছন্ন ও স্বাস্থ্যসম্মতভাবে প্রক্রিয়াজাত ও এয়ারটাইট প্যাকেজিং",
    ],
    variants: [
      { weight: "250g", label: "250g", price: 140 },
      { weight: "500g", label: "500g", price: 280 },
      {
        weight: "1kg",
        label: "1kg",
        price: 550,
        isBestValue: true,
        savingsBadge: "Save ৳10",
      },
    ],
  },
  {
    id: "morich-gura",
    category: "spices",
    categoryLabel: "মসলা • Spices",
    name: "Pure Morich Gura",
    bengaliName: "মরিচ গুঁড়া",
    tagline: "100% Pure Red Chili Powder",
    description:
      "বাছাইকৃত ভালো মানের দেশি শুকনো লাল মরিচের বোঁটা পরিষ্কার করে স্বাস্থ্যসম্মত উপায়ে গুঁড়া করা শতভাগ খাঁটি মরিচ গুঁড়া। কোনো ইটের গুঁড়া বা কৃত্রিম লাল রং ছাড়াই রান্নায় আনে প্রাকৃতিক লাল রং ও সঠিক ঝাল।",
    image: "/products/morich-gura.jpeg",
    rating: 4.8,
    reviewCount: 14,
    features: [
      "বাছাইকৃত দেশি লাল মরিচ পরিষ্কার ও শুকিয়ে ভাঙানো শতভাগ খাঁটি গুঁড়া",
      "কোনো কৃত্রিম লাল রং, ভুসি বা ক্ষতিকর ভেজাল নেই",
      "রান্নায় প্রাকৃতিক সুন্দর লাল রং ও ব্যালেন্সড আসল ঝালের স্বাদ",
      "দীর্ঘদিন ঝাঁঝ ও মান অটুট রাখতে স্বাস্থ্যসম্মত সিল্ড প্যাক",
    ],
    variants: [
      { weight: "250g", label: "250g", price: 180 },
      { weight: "500g", label: "500g", price: 360 },
      { weight: "1kg", label: "1kg", price: 720, isBestValue: true },
    ],
  },

  // ২. চালের গুঁড়া (Rice Powder)
  {
    id: "chaler-gura",
    category: "rice-powder",
    categoryLabel: "চালের গুঁড়া • Rice Powder",
    name: "Pure Chaler Gura",
    bengaliName: "চালের গুঁড়া",
    tagline: "Freshly Milled Atop Rice Flour",
    description:
      "বাছাইকৃত পরিষ্কার আতপ চাল ধুয়ে রোদে ঝরঝরে করে শুকিয়ে পরিচ্ছন্ন পরিবেশে মিহি করে ভাঙানো শতভাগ খাঁটি চালের গুঁড়া। শীতের নরম ও ফুলকো যেকোনো পিঠা তৈরির জন্য এটি দারুণ উপযোগী।",
    image: "/products/chal-er-gura.jpeg",
    rating: 4.9,
    reviewCount: 12,
    features: [
      "বাছাইকৃত তাজা ও পরিষ্কার আতপ চাল থেকে তৈরি শতভাগ খাঁটি গুঁড়া",
      "মিহি ও ঝরঝরে টেক্সচার—চিতই, ভাপা ও পাটিসাপটা পিঠা হয় নরম ও সুস্বাদু",
      "কোনো আটা, ময়দা বা কৃত্রিম প্রিজারভেটিভ মেশানো হয়নি",
      "সম্পূর্ণ স্বাস্থ্যসম্মত উপায়ে প্রক্রিয়াজাত ও সিল্ড প্যাকেজিং",
    ],
    variants: [{ weight: "1kg", label: "1kg", price: 100, isBestValue: true }],
  },
];

function ProductImageArea({
  product,
  className = "",
}: {
  product: ProductData;
  className?: string;
}) {
  if (product.image) {
    return (
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-[#F4EFE6] via-[#EFE7DC] to-[#E6DCCD] flex flex-col items-center justify-center p-4 text-center">
      <div className="size-12 sm:size-14 rounded-2xl bg-white/80 border border-[#D8CEBF] shadow-xs flex items-center justify-center text-[#135D18] mb-2">
        <Package className="size-6 sm:size-7" />
      </div>
      <span className="text-[10px] sm:text-xs font-bold text-[#1C1917]/80 line-clamp-1">
        {product.bengaliName}
      </span>
      <span className="text-[9px] sm:text-[10px] font-medium text-[#57534E] mt-0.5">
        {product.categoryLabel}
      </span>
    </div>
  );
}

interface ProductCardProps {
  product: ProductData;
  onOpenDetails: (product: ProductData) => void;
}

function ProductCard({ product, onOpenDetails }: ProductCardProps) {
  const { addItem } = useCart();
  const defaultVariant =
    product.variants.find((v) => v.isBestValue) || product.variants[0];
  const [selectedWeight, setSelectedWeight] = useState<string>(
    defaultVariant.weight
  );
  const [quantity, setQuantity] = useState(1);

  const currentVariant =
    product.variants.find((v) => v.weight === selectedWeight) ||
    product.variants[0];

  const weightGridCols =
    product.variants.length === 1
      ? "grid-cols-1"
      : product.variants.length === 2
        ? "grid-cols-2"
        : "grid-cols-3";

  const handleAddToCart = () => {
    const itemKey = `${product.id}-${selectedWeight}`;
    addItem(
      {
        id: itemKey,
        productId: product.id,
        name: `${product.bengaliName} (${product.name})`,
        weight: selectedWeight,
        price: currentVariant.price,
        image: product.image || "",
        tag: currentVariant.isBestValue ? "Best Value" : "Fresh Batch",
      },
      quantity
    );

    toast.success(`Added to cart!`, {
      description: `${quantity}x ${product.bengaliName} [${selectedWeight}] • ৳${(
        currentVariant.price * quantity
      ).toLocaleString()}`,
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6DCCD] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
    >
      {/* Product Image / Visual Frame with Clickable Trigger */}
      <div
        onClick={() => onOpenDetails(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 cursor-pointer select-none"
        title="বিস্তারিত দেখতে ক্লিক করুন (Click to view details)"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenDetails(product);
          }
        }}
      >
        <ProductImageArea
          product={product}
          className="group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {product.image && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
        )}

        {/* Interactive "Click to View Details" Pill */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/25 pointer-events-none">
          <span className="backdrop-blur-md bg-white/95 text-[#1C1917] font-semibold text-[11px] sm:text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 border border-stone-200 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Eye className="size-3.5 text-[#135D18]" />
            <span>বিস্তারিত দেখুন</span>
          </span>
        </div>

        {/* Bengali Name Floating in corner (when real image exists) */}
        {product.image && (
          <div className="absolute bottom-2 left-2.5 right-2.5 sm:bottom-2.5 sm:left-3 sm:right-3 text-white drop-shadow-md">
            <p className="text-[10px] sm:text-xs font-medium text-amber-200 truncate">
              {product.bengaliName}
            </p>
          </div>
        )}
      </div>

      {/* Product Info & Controls */}
      <div className="p-3 sm:p-4 lg:p-5 flex-1 flex flex-col justify-between gap-3 sm:gap-4">
        <div className="space-y-1.5">
          {/* Title & Tagline */}
          <div>
            <h3
              onClick={() => onOpenDetails(product)}
              className="font-serif text-sm sm:text-base lg:text-lg font-bold text-[#1C1917] leading-snug cursor-pointer hover:text-[#135D18] transition-colors line-clamp-2"
            >
              {product.bengaliName}
            </h3>
            <p className="text-[10px] sm:text-[11px] font-semibold text-[#B45309] uppercase tracking-wide mt-0.5 line-clamp-1">
              {product.name}
            </p>
          </div>

          {/* Rating & Details Trigger Row */}
          <div className="flex items-center justify-between gap-1 pt-0.5">
            <div className="flex items-center gap-1 bg-[#FAF8F5] border border-[#E6DCCD] px-1.5 sm:px-2 py-0.5 rounded-full shrink-0">
              <Star className="size-2.5 sm:size-3 fill-[#B45309] text-[#B45309]" />
              <span className="text-[10px] sm:text-[11px] font-bold text-[#1C1917]">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#57534E]">
                ({product.reviewCount})
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenDetails(product)}
              className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-[#135D18] hover:text-[#0e4913] hover:underline cursor-pointer shrink-0"
            >
              <Info className="size-3" />
              <span>বিস্তারিত</span>
            </button>
          </div>
        </div>

        {/* Weight Selector & Dynamic Price */}
        <div className="space-y-2.5 sm:space-y-3 pt-2.5 sm:pt-3 border-t border-[#E6DCCD]/80">
          {/* Weight Selection Pills */}
          <div>
            <div className="flex items-center justify-between mb-1.5 gap-1">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#1C1917]">
                Weight:
              </span>
              {currentVariant.savingsBadge && (
                <span className="text-[9px] sm:text-[10px] font-bold text-[#135D18] bg-[#135D18]/10 px-1.5 py-0.5 rounded-full truncate">
                  {currentVariant.savingsBadge}
                </span>
              )}
            </div>

            <div className={`grid ${weightGridCols} gap-1 sm:gap-1.5`}>
              {product.variants.map((v) => {
                const isSelected = selectedWeight === v.weight;
                return (
                  <button
                    key={v.weight}
                    type="button"
                    onClick={() => setSelectedWeight(v.weight)}
                    className={`relative py-1.5 sm:py-2 px-1 rounded-xl border text-center transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#135D18] border-[#135D18] text-white shadow-sm font-semibold"
                        : "bg-stone-50/80 hover:bg-stone-100/90 border-[#E6DCCD] text-[#1C1917]"
                    }`}
                  >
                    <div className="text-[10px] sm:text-xs font-bold leading-tight">
                      {v.label}
                    </div>
                    <div
                      className={`text-[9px] sm:text-[10px] mt-0.5 leading-tight ${
                        isSelected
                          ? "text-amber-200 font-medium"
                          : "text-[#57534E]"
                      }`}
                    >
                      ৳{v.price.toLocaleString()}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pricing & Quantity Row */}
          <div className="flex items-center justify-between gap-1 pt-0.5">
            <div className="min-w-0">
              <span className="font-serif text-base sm:text-xl lg:text-2xl font-bold text-[#B45309] leading-none block truncate">
                ৳{(currentVariant.price * quantity).toLocaleString()}
              </span>
              <span className="hidden sm:block text-[10px] text-[#57534E] mt-0.5">
                ৳{currentVariant.price.toLocaleString()} / pack
              </span>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center gap-1 sm:gap-1.5 border border-[#E6DCCD] rounded-xl bg-stone-50/80 px-1 sm:px-1.5 py-0.5 sm:py-1 shadow-2xs shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="size-5 sm:size-6 rounded-lg flex items-center justify-center hover:bg-stone-200 text-[#1C1917] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="size-3" />
              </button>
              <span className="text-xs font-bold w-4 text-center text-[#1C1917]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="size-5 sm:size-6 rounded-lg flex items-center justify-center hover:bg-stone-200 text-[#1C1917] transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="size-3" />
              </button>
            </div>
          </div>

          {/* Add to Cart CTA */}
          <Button
            type="button"
            onClick={handleAddToCart}
            className="w-full bg-[#135D18] hover:bg-[#0e4913] text-white py-2.5 sm:py-3 h-auto rounded-xl sm:rounded-2xl font-semibold shadow-sm hover:shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm cursor-pointer"
          >
            <ShoppingBag className="size-3.5 sm:size-4 shrink-0" />
            <span>Add to Cart</span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// Product Details Modal Component
interface ProductDetailsModalProps {
  product: ProductData | null;
  onClose: () => void;
}

function ProductDetailsModalContent({
  product,
  onClose,
}: {
  product: ProductData;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const defaultVariant =
    product.variants.find((v) => v.isBestValue) || product.variants[0];
  const [selectedWeight, setSelectedWeight] = useState<string>(
    defaultVariant.weight
  );
  const [quantity, setQuantity] = useState(1);

  const currentVariant =
    product.variants.find((v) => v.weight === selectedWeight) ||
    product.variants[0];

  const weightGridCols =
    product.variants.length === 1
      ? "grid-cols-1"
      : product.variants.length === 2
        ? "grid-cols-2"
        : "grid-cols-3";

  const handleAddToCart = () => {
    const itemKey = `${product.id}-${selectedWeight}`;
    addItem(
      {
        id: itemKey,
        productId: product.id,
        name: `${product.bengaliName} (${product.name})`,
        weight: selectedWeight,
        price: currentVariant.price,
        image: product.image || "",
        tag: currentVariant.isBestValue ? "Best Value" : "Fresh Batch",
      },
      quantity
    );

    toast.success(`Added to cart!`, {
      description: `${quantity}x ${product.bengaliName} [${selectedWeight}] • ৳${(
        currentVariant.price * quantity
      ).toLocaleString()}`,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Container: 4-sided crisp border, rounded corners preserved */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg md:max-w-2xl max-h-[88dvh] flex flex-col rounded-3xl bg-[#FAF8F5] border-2 border-[#D8CEBF] shadow-2xl overflow-hidden"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 bg-[#FAF8F5] shrink-0 border-b border-[#E6DCCD]/80">
          <div className="flex items-center gap-2 min-w-0">
            <span className="size-2 rounded-full bg-[#135D18] shrink-0" />
            <span className="text-xs font-bold tracking-wide text-[#135D18] truncate">
              পণ্যের বিস্তারিত • {product.bengaliName}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full bg-white hover:bg-stone-200 text-[#1C1917] flex items-center justify-center transition-colors cursor-pointer border border-[#E6DCCD] shadow-xs shrink-0"
            aria-label="Close modal"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-5 sm:p-7 space-y-5 [scrollbar-width:thin] [scrollbar-color:#D8CEBF_transparent] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-stone-300 [&::-webkit-scrollbar-track]:bg-transparent">
          {/* Product Image / Placeholder */}
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-stone-100 shadow-xs border border-[#E6DCCD]">
            <ProductImageArea product={product} />
            {product.image && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
            )}

            <div className="absolute top-3 left-3 z-10">
              <span className="backdrop-blur-md bg-[#135D18]/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-white/20">
                <ShieldCheck className="size-3.5" />
                <span>১০০% খাঁটি ও প্রাকৃতিক</span>
              </span>
            </div>

            {product.image && (
              <div className="absolute bottom-3 left-4 text-white drop-shadow-md">
                <p className="text-sm font-semibold text-amber-200">
                  {product.bengaliName}
                </p>
              </div>
            )}
          </div>

          {/* Title & Ratings */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
                {product.bengaliName}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#B45309] mt-0.5">
                {product.categoryLabel}
              </p>
            </div>
            <div className="flex items-center gap-1 bg-white border border-[#E6DCCD] px-3 py-1 rounded-full shrink-0 shadow-2xs">
              <Star className="size-4 fill-[#B45309] text-[#B45309]" />
              <span className="text-sm font-bold text-[#1C1917]">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-[#57534E]">
                ({product.reviewCount} রিভিউ)
              </span>
            </div>
          </div>

          {/* Description Paragraph Card */}
          <div className="rounded-2xl bg-white border border-[#E6DCCD] p-4 sm:p-5 shadow-2xs space-y-2">
            <h4 className="text-xs font-bold tracking-wide text-[#135D18] flex items-center gap-1.5">
              <Info className="size-3.5" />
              <span>পণ্যের বিবরণ</span>
            </h4>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold tracking-wide text-[#1C1917]">
              আসল ও খাঁটি বৈশিষ্ট্যসমূহ:
            </h4>
            <ul className="grid sm:grid-cols-2 gap-2">
              {product.features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs text-[#1C1917] font-medium bg-white border border-[#E6DCCD] rounded-xl px-3 py-2.5 shadow-2xs leading-relaxed"
                >
                  <div className="size-4 rounded-full bg-[#135D18]/15 text-[#135D18] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="size-2.5" />
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weight Selection inside Modal */}
          <div className="pt-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold tracking-wide text-[#1C1917]">
                প্যাকেজ ওজন নির্বাচন করুন:
              </span>
              {currentVariant.savingsBadge && (
                <span className="text-[11px] font-bold text-[#135D18] bg-[#135D18]/10 px-2 py-0.5 rounded-full">
                  {currentVariant.savingsBadge}
                </span>
              )}
            </div>

            <div className={`grid ${weightGridCols} gap-2.5`}>
              {product.variants.map((v) => {
                const isSelected = selectedWeight === v.weight;
                return (
                  <button
                    key={v.weight}
                    type="button"
                    onClick={() => setSelectedWeight(v.weight)}
                    className={`relative py-2.5 px-3 rounded-2xl border text-center transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#135D18] border-[#135D18] text-white shadow-md font-semibold"
                        : "bg-white hover:bg-stone-50 border-[#E6DCCD] text-[#1C1917]"
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-bold">{v.label}</div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        isSelected
                          ? "text-amber-200 font-medium"
                          : "text-[#57534E]"
                      }`}
                    >
                      ৳{v.price.toLocaleString()}
                    </div>
                    {v.isBestValue && product.variants.length > 1 && (
                      <span
                        className={`absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                          isSelected
                            ? "bg-[#B45309] text-white"
                            : "bg-[#B45309]/15 text-[#B45309] border border-[#B45309]/30"
                        }`}
                      >
                        জনপ্রিয়
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pricing & Quantity Controls */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <span className="text-[11px] text-[#57534E] font-medium block">
                মোট মূল্য ({quantity}টি প্যাক)
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-3xl font-bold text-[#B45309]">
                  ৳{(currentVariant.price * quantity).toLocaleString()}
                </span>
                <span className="text-xs text-[#57534E]">
                  (৳{currentVariant.price.toLocaleString()} প্রতি প্যাক)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 border border-[#E6DCCD] rounded-2xl bg-white px-3 py-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="size-7 rounded-xl flex items-center justify-center hover:bg-stone-100 text-[#1C1917] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                aria-label="পরিমাণ কমান"
              >
                <Minus className="size-3.5" />
              </button>
              <span className="text-sm font-bold w-5 text-center text-[#1C1917]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="size-7 rounded-xl flex items-center justify-center hover:bg-stone-100 text-[#1C1917] transition-colors cursor-pointer"
                aria-label="পরিমাণ বাড়ান"
              >
                <Plus className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Add to Cart CTA */}
          <div className="pt-1">
            <Button
              type="button"
              onClick={handleAddToCart}
              className="w-full bg-[#135D18] hover:bg-[#0e4913] text-white py-6 rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2.5 text-base cursor-pointer"
            >
              <ShoppingBag className="size-5" />
              <span>
                কার্টে যোগ করুন • ৳
                {(currentVariant.price * quantity).toLocaleString()}
              </span>
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProductDetailsModal({ product, onClose }: ProductDetailsModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <ProductDetailsModalContent
          key={product.id}
          product={product}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

export function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("all");
  const [modalProduct, setModalProduct] = useState<ProductData | null>(null);

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="products"
      className="pt-6 sm:pt-8 lg:pt-10 pb-16 lg:pb-24 relative overflow-hidden bg-[#FAF8F5]"
    >
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#135D18]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#B45309]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#135D18]/10 border border-[#135D18]/20 text-[#135D18]">
            <Award className="size-3.5 text-[#135D18]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide">
              100% Pure Organic Collection • খাঁটি গ্রামীণ পণ্য সম্ভার
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917] tracking-tight">
            Pure Jaggery, Honey &amp;{" "}
            <span className="text-[#B45309]">Organic Essentials</span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-[#57534E] leading-relaxed">
            খাঁটি খেজুরের গুড়, সুন্দরবন ও ফুলের মধু, প্রিমিয়াম খেজুর, ঘানি ভাঙা সরিষার তেল, দেশি ঘি, খাঁটি মসলা ও চালের গুঁড়া — সব একসাথে শতভাগ ভেজালমুক্ত নিশ্চয়তায়।
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count =
              cat.id === "all"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[#135D18] text-white border-[#135D18] shadow-md"
                    : "bg-white text-[#1C1917] border-[#E6DCCD] hover:border-[#135D18]/40 hover:text-[#135D18]"
                }`}
              >
                <span>{cat.bengali}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#FAF8F5] text-[#57534E]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Products Grid: 2 per row (mobile), 3 per row (tablet), 4 per row (large) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-stretch">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetails={(p) => setModalProduct(p)}
            />
          ))}
        </div>

        {/* Product Details Modal */}
        <ProductDetailsModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />

        {/* Purity Guarantee Footer Ribbon */}
        <div className="mt-12 max-w-4xl mx-auto rounded-3xl bg-white border border-[#E6DCCD] p-6 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-[#57534E]">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-[#135D18]/10 text-[#135D18] flex items-center justify-center shrink-0">
              <ShieldCheck className="size-4" />
            </div>
            <span>100% Chemical &amp; Adulteration-Free</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-[#B45309]/10 text-[#B45309] flex items-center justify-center shrink-0">
              <Flame className="size-4" />
            </div>
            <span>Traditional Village Craftsmanship</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-[#135D18]/10 text-[#135D18] flex items-center justify-center shrink-0">
              <Sparkles className="size-4" />
            </div>
            <span>Direct Farm-to-Home Purity</span>
          </div>
        </div>
      </div>
    </section>
  );
}
