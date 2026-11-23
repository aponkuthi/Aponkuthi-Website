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
} from "lucide-react";
import { useCart } from "@/components/cart-context";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface WeightVariant {
  weight: string;
  label: string;
  price: number;
  isBestValue?: boolean;
  savingsBadge?: string;
}

interface ProductData {
  id: string;
  name: string;
  bengaliName: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  variants: WeightVariant[];
}

const PRODUCTS: ProductData[] = [
  {
    id: "patali-gur",
    name: "Khejurer Patali Gur",
    bengaliName: "খাঁটি দানাদার পাটালি গুড়",
    tagline: "Solid Date Palm Jaggery Block",
    description:
      "Handcrafted, aromatic solid blocks made from fresh morning date palm sap. Melts smoothly with zero chemicals, sugar, or fitkiri (alum). Perfect for everyday sweets and traditional desserts.",
    image: "/product-patali-gur.png",
    features: [
      "No alum (fitkiri) or chemical clarifiers",
      "Traditional open-firewood crystallization",
      "Rich caramel melt-in-mouth texture",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 280 },
      {
        weight: "1kg",
        label: "1kg",
        price: 520,
        isBestValue: true,
        savingsBadge: "Save ৳40",
      },
      {
        weight: "2kg",
        label: "2kg",
        price: 1000,
        savingsBadge: "Save ৳120",
      },
    ],
  },
  {
    id: "jhola-gur",
    name: "Khejurer Jhola Gur",
    bengaliName: "গাওয়া নলেন ঝোলা গুড়",
    tagline: "Liquid Date Palm Jaggery Nectar",
    description:
      "Rich, thick, golden-amber liquid jaggery perfect for winter pithas, payesh, and morning breakfast. Slow-simmered to preserve the heavenly fragrant date palm aroma.",
    image: "/product-jhola-gur.png",
    features: [
      "100% Date palm sap • Zero added sugar",
      "Sealed in food-grade airtight glass jar",
      "Heavenly date palm smoky aroma",
    ],
    variants: [
      { weight: "500g", label: "500g", price: 260 },
      {
        weight: "1kg",
        label: "1kg",
        price: 490,
        isBestValue: true,
        savingsBadge: "Save ৳30",
      },
      {
        weight: "2kg",
        label: "2kg",
        price: 950,
        savingsBadge: "Save ৳90",
      },
    ],
  },
  {
    id: "sundarban-honey",
    name: "Sundarban Raw Wild Honey",
    bengaliName: "সুন্দরবনের প্রাকৃতিক চাকের মধু",
    tagline: "Pure Wild Mangrove Forest Honey",
    description:
      "Directly collected by generational Mouwals from deep inside Sundarban's mangrove blooms (Khalsi & Bain). Unheated, unfiltered, raw honey with rich enzymes and medicinal properties.",
    image: "/product-sundarban-honey.png",
    features: [
      "Direct harvest from Sundarban deep forest",
      "100% Raw, unfiltered & unpasteurized",
      "Zero added sugar or heat processing",
    ],
    variants: [
      { weight: "250g", label: "250g", price: 320 },
      {
        weight: "500g",
        label: "500g",
        price: 600,
        isBestValue: true,
        savingsBadge: "Save ৳40",
      },
      {
        weight: "1kg",
        label: "1kg",
        price: 1150,
        savingsBadge: "Save ৳130",
      },
    ],
  },
  {
    id: "boroi-honey",
    name: "Boroi Phuler Modhu",
    bengaliName: "খাঁটি বরই ফুলের মধু",
    tagline: "Premium Jujube Blossom Honey",
    description:
      "Golden mono-floral nectar gathered during the winter Jujube (Boroi) flower blossoming season. Incredibly thick, rich in flavor, and gentle on the throat with sweet berry undertones.",
    image: "/product-boroi-honey.png",
    features: [
      "Single-origin Boroi blossom nectar",
      "Thick golden amber consistency",
      "Delicate floral-fruity aroma & taste",
    ],
    variants: [
      { weight: "250g", label: "250g", price: 280 },
      {
        weight: "500g",
        label: "500g",
        price: 540,
        isBestValue: true,
        savingsBadge: "Save ৳20",
      },
      {
        weight: "1kg",
        label: "1kg",
        price: 1050,
        savingsBadge: "Save ৳70",
      },
    ],
  },
];

interface ProductCardProps {
  product: ProductData;
  onOpenDetails: (product: ProductData) => void;
}

function ProductCard({ product, onOpenDetails }: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedWeight, setSelectedWeight] = useState<string>(
    product.variants[1]?.weight || product.variants[0].weight
  );
  const [quantity, setQuantity] = useState(1);

  const currentVariant =
    product.variants.find((v) => v.weight === selectedWeight) ||
    product.variants[0];

  const handleAddToCart = () => {
    const itemKey = `${product.id}-${selectedWeight}`;
    addItem(
      {
        id: itemKey,
        productId: product.id,
        name: `${product.name} (${product.tagline})`,
        weight: selectedWeight,
        price: currentVariant.price,
        image: product.image,
        tag: currentVariant.isBestValue ? "Best Value" : "Fresh Batch",
      },
      quantity
    );

    toast.success(`Added to cart!`, {
      description: `${quantity}x ${product.name} [${selectedWeight}] • ৳${(
        currentVariant.price * quantity
      ).toLocaleString()}`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white rounded-3xl border border-[#E6DCCD] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
    >
      {/* Product Image Showcase with Clickable Trigger */}
      <div
        onClick={() => onOpenDetails(product)}
        className="relative aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden bg-stone-100 cursor-pointer select-none"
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
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        {/* 100% Organic Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="backdrop-blur-md bg-[#135D18]/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-white/20">
            <ShieldCheck className="size-3.5" />
            <span>100% Organic</span>
          </span>
        </div>

        {/* Best Value or Harvest Chip */}
        <div className="absolute top-4 right-4 z-10">
          {currentVariant.isBestValue ? (
            <span className="backdrop-blur-md bg-[#B45309]/95 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
              <Sparkles className="size-3.5" />
              <span>Best Value</span>
            </span>
          ) : (
            <span className="backdrop-blur-md bg-white/90 text-[#1C1917] text-xs font-semibold px-3 py-1.5 rounded-full shadow-xs">
              Fresh Batch
            </span>
          )}
        </div>

        {/* Interactive "Click to View Details" Pill */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/25 pointer-events-none">
          <span className="backdrop-blur-md bg-white/95 text-[#1C1917] font-semibold text-xs px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 border border-stone-200 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Eye className="size-3.5 text-[#135D18]" />
            <span>বিস্তারিত দেখুন</span>
          </span>
        </div>

        {/* Bengali Name Floating in corner */}
        <div className="absolute bottom-3 left-4 text-white drop-shadow-md flex items-center gap-2">
          <p className="text-xs font-medium text-amber-200">{product.bengaliName}</p>
        </div>
      </div>

      {/* Product Info & Controls (Compact, clean without inline clutter) */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-2">
          {/* Title & Reviews */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3
                onClick={() => onOpenDetails(product)}
                className="font-serif text-2xl font-bold text-[#1C1917] leading-tight cursor-pointer hover:text-[#135D18] transition-colors"
              >
                {product.name}
              </h3>
              <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mt-0.5">
                {product.tagline}
              </p>
            </div>
            <div className="flex items-center gap-1 bg-[#FAF8F5] border border-[#E6DCCD] px-2.5 py-1 rounded-full shrink-0">
              <Star className="size-3.5 fill-[#B45309] text-[#B45309]" />
              <span className="text-xs font-bold text-[#1C1917]">4.9</span>
              <span className="text-[11px] text-[#57534E]">(500+)</span>
            </div>
          </div>

          {/* Quick link to view details modal */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onOpenDetails(product)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#135D18] hover:text-[#0e4913] hover:underline cursor-pointer"
            >
              <Info className="size-3.5" />
              <span>বিস্তারিত বিবরণ ও খাঁটি গুণমান দেখুন</span>
            </button>
          </div>
        </div>

        {/* Weight Selector & Dynamic Price */}
        <div className="space-y-4 pt-4 border-t border-[#E6DCCD]/80">
          {/* Weight Selection Pills */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                Select Weight:
              </span>
              {currentVariant.savingsBadge && (
                <span className="text-[11px] font-bold text-[#135D18] bg-[#135D18]/10 px-2 py-0.5 rounded-full">
                  {currentVariant.savingsBadge}
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5">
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
                        : "bg-stone-50/80 hover:bg-stone-100/90 border-[#E6DCCD] text-[#1C1917]"
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-bold">{v.label}</div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        isSelected ? "text-amber-200 font-medium" : "text-[#57534E]"
                      }`}
                    >
                      ৳{v.price}
                    </div>
                    {v.isBestValue && (
                      <span
                        className={`absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full uppercase tracking-tighter ${
                          isSelected
                            ? "bg-[#B45309] text-white"
                            : "bg-[#B45309]/15 text-[#B45309] border border-[#B45309]/30"
                        }`}
                      >
                        Popular
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pricing & Quantity Row */}
          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="text-[10px] text-[#57534E] font-medium block">
                Total for {quantity} {quantity === 1 ? "pack" : "packs"}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-3xl font-bold text-[#B45309]">
                  ৳{(currentVariant.price * quantity).toLocaleString()}
                </span>
                <span className="text-xs text-[#57534E]">
                  (৳{currentVariant.price} each)
                </span>
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center gap-3 border border-[#E6DCCD] rounded-2xl bg-stone-50/80 px-2.5 py-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="size-7 rounded-xl flex items-center justify-center hover:bg-stone-200 text-[#1C1917] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="size-3.5" />
              </button>
              <span className="text-sm font-bold w-5 text-center text-[#1C1917]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="size-7 rounded-xl flex items-center justify-center hover:bg-stone-200 text-[#1C1917] transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Add to Cart CTA */}
          <Button
            type="button"
            onClick={handleAddToCart}
            className="w-full bg-[#135D18] hover:bg-[#0e4913] text-white py-6 rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2.5 text-base cursor-pointer"
          >
            <ShoppingBag className="size-5" />
            <span>Add to Cart • ৳{(currentVariant.price * quantity).toLocaleString()}</span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

{/* Product Details Modal Component */}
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
  const [selectedWeight, setSelectedWeight] = useState<string>(
    product.variants[1]?.weight || product.variants[0].weight
  );
  const [quantity, setQuantity] = useState(1);

  const currentVariant =
    product.variants.find((v) => v.weight === selectedWeight) ||
    product.variants[0];

  const handleAddToCart = () => {
    const itemKey = `${product.id}-${selectedWeight}`;
    addItem(
      {
        id: itemKey,
        productId: product.id,
        name: `${product.name} (${product.tagline})`,
        weight: selectedWeight,
        price: currentVariant.price,
        image: product.image,
        tag: currentVariant.isBestValue ? "Best Value" : "Fresh Batch",
      },
      quantity
    );

    toast.success(`Added to cart!`, {
      description: `${quantity}x ${product.name} [${selectedWeight}] • ৳${(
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
        {/* Top Header Bar: Cleanly houses the X button on the right, completely off the image */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 bg-[#FAF8F5] shrink-0 border-b border-[#E6DCCD]/80">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#135D18]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#135D18]">
              Product Details • {product.bengaliName}
            </span>
          </div>

          {/* Close button on the top right */}
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full bg-white hover:bg-stone-200 text-[#1C1917] flex items-center justify-center transition-colors cursor-pointer border border-[#E6DCCD] shadow-xs"
            aria-label="Close modal"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Scrollable Modal Body: No horizontal scrollbar, clean styling */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-5 sm:p-7 space-y-5 [scrollbar-width:thin] [scrollbar-color:#D8CEBF_transparent] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-stone-300 [&::-webkit-scrollbar-track]:bg-transparent">
          {/* Product Image: Cleanly visible with no overlapping X button */}
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-stone-100 shadow-xs border border-[#E6DCCD]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />

            <div className="absolute top-3 left-3 z-10">
              <span className="backdrop-blur-md bg-[#135D18]/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-white/20">
                <ShieldCheck className="size-3.5" />
                <span>100% Organic &amp; Pure</span>
              </span>
            </div>

            <div className="absolute bottom-3 left-4 text-white drop-shadow-md">
              <p className="text-sm font-semibold text-amber-200">{product.bengaliName}</p>
            </div>
          </div>

          {/* Title & Ratings */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
                {product.name}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#B45309] uppercase tracking-wider mt-0.5">
                {product.tagline}
              </p>
            </div>
            <div className="flex items-center gap-1 bg-white border border-[#E6DCCD] px-3 py-1 rounded-full shrink-0 shadow-2xs">
              <Star className="size-4 fill-[#B45309] text-[#B45309]" />
              <span className="text-sm font-bold text-[#1C1917]">4.9</span>
              <span className="text-xs text-[#57534E]">(500+)</span>
            </div>
          </div>

          {/* Description Paragraph Card */}
          <div className="rounded-2xl bg-white border border-[#E6DCCD] p-4 sm:p-5 shadow-2xs space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#135D18] flex items-center gap-1.5">
              <Info className="size-3.5" />
              <span>পণ্য ও গুণমান বিবরণী (Product Story)</span>
            </h4>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
              খাঁটি বৈশিষ্ট্যাবলী (Key Purity Features):
            </h4>
            <ul className="grid sm:grid-cols-2 gap-2">
              {product.features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2.5 text-xs text-[#1C1917] font-medium bg-white border border-[#E6DCCD] rounded-xl px-3 py-2 shadow-2xs"
                >
                  <div className="size-4 rounded-full bg-[#135D18]/15 text-[#135D18] flex items-center justify-center shrink-0">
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
              <span className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                প্যাকেজ ওজন নির্বাচন করুন (Select Weight):
              </span>
              {currentVariant.savingsBadge && (
                <span className="text-[11px] font-bold text-[#135D18] bg-[#135D18]/10 px-2 py-0.5 rounded-full">
                  {currentVariant.savingsBadge}
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5">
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
                        isSelected ? "text-amber-200 font-medium" : "text-[#57534E]"
                      }`}
                    >
                      ৳{v.price}
                    </div>
                    {v.isBestValue && (
                      <span
                        className={`absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full uppercase tracking-tighter ${
                          isSelected
                            ? "bg-[#B45309] text-white"
                            : "bg-[#B45309]/15 text-[#B45309] border border-[#B45309]/30"
                        }`}
                      >
                        Popular
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pricing & Quantity Controls (Without harsh horizontal line) */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <span className="text-[10px] text-[#57534E] font-medium block">
                মোট মূল্য ({quantity}টি প্যাক)
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-3xl font-bold text-[#B45309]">
                  ৳{(currentVariant.price * quantity).toLocaleString()}
                </span>
                <span className="text-xs text-[#57534E]">
                  (৳{currentVariant.price} প্রতি প্যাক)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 border border-[#E6DCCD] rounded-2xl bg-white px-3 py-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="size-7 rounded-xl flex items-center justify-center hover:bg-stone-100 text-[#1C1917] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                aria-label="Decrease quantity"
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
                aria-label="Increase quantity"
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
                কার্টে যোগ করুন (Add to Cart) • ৳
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
  const [modalProduct, setModalProduct] = useState<ProductData | null>(null);

  return (
    <section id="products" className="pt-6 sm:pt-8 lg:pt-10 pb-16 lg:pb-24 relative overflow-hidden bg-[#FAF8F5]">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#135D18]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#B45309]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#135D18]/10 border border-[#135D18]/20 text-[#135D18]">
            <Award className="size-3.5 text-[#135D18]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide">
              100% Pure Organic Harvest • Bengal Gur &amp; Wild Honey
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917] tracking-tight">
            Handcrafted Jaggery &amp;{" "}
            <span className="text-[#B45309]">Pure Honey</span>
          </h2>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
            From the treetops of Faridpur to the deep mangrove forests of Sundarban. Zero
            sugar adulteration, zero chemicals, 100% pure natural wellness.
          </p>
        </div>

        {/* 4 Flagship Products in 2x2 Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto items-stretch">
          {PRODUCTS.map((product) => (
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
            <span>100% Chemical &amp; Alum-Free Gur</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-[#B45309]/10 text-[#B45309] flex items-center justify-center shrink-0">
              <Flame className="size-4" />
            </div>
            <span>Traditional Woodfire Craftsmanship</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-[#135D18]/10 text-[#135D18] flex items-center justify-center shrink-0">
              <Sparkles className="size-4" />
            </div>
            <span>Raw Forest Honey Direct from Mouwals</span>
          </div>
        </div>
      </div>
    </section>
  );
}
