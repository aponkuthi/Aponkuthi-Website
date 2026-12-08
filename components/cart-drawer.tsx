"use client";

import React from "react";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { useCart } from "@/components/cart-context";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Truck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    deliveryZone,
    setDeliveryZone,
    deliveryFee,
    subtotal,
    grandTotal,
    openCheckout,
  } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md bg-[#FAF8F5] border-l border-[#E6DCCD] p-0 flex flex-col h-full shadow-2xl text-[#1C1917]"
      >
        {/* Header */}
        <SheetHeader className="p-5 sm:p-6 border-b border-[#E6DCCD]/80 bg-white/70 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-2xl bg-[#135D18]/10 text-[#135D18] flex items-center justify-center shadow-2xs">
                <ShoppingBag className="size-5" />
              </div>
              <SheetTitle className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917]">
                Your Cart
              </SheetTitle>
              <SheetDescription className="sr-only">
                Review your selected items and proceed to checkout
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

            {/* Cart Item List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="size-16 rounded-full bg-[#F3ECE2] flex items-center justify-center text-[#B45309]">
                    <ShoppingBag className="size-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-lg text-[#1C1917]">
                      Your cart is currently empty
                    </h3>
                    <p className="text-xs text-[#57534E] max-w-xs">
                      Select your preferred weight variants of pure Patali or Jhola Gur to begin.
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      setIsOpen(false);
                      const el = document.getElementById("products");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-[#135D18] hover:bg-[#0e4913] text-white rounded-full px-6"
                  >
                    Browse Flagship Gur
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-white border border-[#E6DCCD] shadow-xs hover:border-[#135D18]/30 transition-all flex gap-3.5"
                  >
                    <div className="relative size-20 rounded-xl overflow-hidden shrink-0 border border-stone-200/80 bg-stone-100 flex items-center justify-center">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : (
                        <ShoppingBag className="size-7 text-[#135D18]/60" />
                      )}
                    </div>

                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-medium text-sm text-[#1C1917] leading-tight line-clamp-2">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-stone-400 hover:text-red-600 transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="inline-block text-[11px] font-bold text-[#B45309] bg-[#B45309]/10 px-2 py-0.5 rounded-md">
                            Weight: {item.weight}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-100">
                        <span className="font-serif font-bold text-sm text-[#135D18]">
                          ৳{(item.price * item.quantity).toLocaleString()}
                        </span>

                        <div className="flex items-center gap-2 border border-stone-200 rounded-lg bg-stone-50/80 px-1.5 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="size-5 rounded flex items-center justify-center hover:bg-stone-200 text-[#1C1917] transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="text-xs font-semibold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="size-5 rounded flex items-center justify-center hover:bg-stone-200 text-[#1C1917] transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer with Delivery & Calculations */}
            {items.length > 0 && (
              <SheetFooter className="p-5 pt-3 border-t border-[#E6DCCD] bg-white/90 backdrop-blur-sm space-y-3.5">
                {/* Delivery Zone Selector */}
                <div className="space-y-2 p-3 rounded-2xl bg-[#FAF8F5] border border-[#E6DCCD]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1C1917] flex items-center gap-1.5">
                      <Truck className="size-3.5 text-[#135D18]" />
                      Delivery Destination
                    </span>
                    <span className="text-[11px] text-[#57534E]">Nationwide Express</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryZone("inside_dhaka")}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        deliveryZone === "inside_dhaka"
                          ? "bg-[#135D18] text-white border-[#135D18] shadow-xs"
                          : "bg-white hover:bg-stone-50 border-stone-200 text-[#1C1917]"
                      }`}
                    >
                      <div className="text-xs font-bold leading-tight">Inside Dhaka</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          deliveryZone === "inside_dhaka" ? "text-amber-200" : "text-[#135D18] font-semibold"
                        }`}
                      >
                        ৳70 (24-48 hrs)
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryZone("outside_dhaka")}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        deliveryZone === "outside_dhaka"
                          ? "bg-[#135D18] text-white border-[#135D18] shadow-xs"
                          : "bg-white hover:bg-stone-50 border-stone-200 text-[#1C1917]"
                      }`}
                    >
                      <div className="text-xs font-bold leading-tight">Outside Dhaka</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          deliveryZone === "outside_dhaka" ? "text-amber-200" : "text-[#B45309] font-semibold"
                        }`}
                      >
                        ৳120 (48-72 hrs)
                      </div>
                    </button>
                  </div>
                </div>

                {/* Price Calculations */}
                <div className="space-y-1.5 text-xs sm:text-sm">
                  <div className="flex justify-between text-[#57534E]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#1C1917]">
                      ৳{subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#57534E]">
                    <span className="flex items-center gap-1">
                      <span>Delivery Fee</span>
                      <span className="text-[11px] text-stone-400">
                        ({deliveryZone === "inside_dhaka" ? "Dhaka" : "Outside Dhaka"})
                      </span>
                    </span>
                    <span className="font-medium text-[#135D18]">
                      ৳{deliveryFee}
                    </span>
                  </div>
                  <div className="flex justify-between font-serif font-bold text-base text-[#1C1917] pt-2 border-t border-stone-200">
                    <span>Total Payable</span>
                    <span className="text-[#135D18]">
                      ৳{grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Proceed to Checkout Button */}
                <Button
                  onClick={openCheckout}
                  className="w-full bg-[#135D18] hover:bg-[#0e4913] text-white py-4 rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <span>Proceed to Checkout • ৳{grandTotal.toLocaleString()}</span>
                  <ArrowRight className="size-4" />
                </Button>
              </SheetFooter>
            )}
      </SheetContent>
    </Sheet>
  );
}
