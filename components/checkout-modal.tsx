"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Truck,
  Banknote,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Package,
} from "lucide-react";
import { useCart, type DeliveryZone } from "@/components/cart-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface OrderConfirmationData {
  orderId: string;
  fullName: string;
  phone: string;
  address: string;
  deliveryZone: DeliveryZone;
  notes: string;
  items: Array<{
    id: string;
    name: string;
    weight: string;
    price: number;
    quantity: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
}

export function CheckoutModal() {
  const {
    items,
    isCheckoutOpen,
    closeCheckout,
    deliveryZone,
    setDeliveryZone,
    deliveryFee,
    subtotal,
    grandTotal,
    clearCart,
  } = useCart();

  // Form states
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  // Validation errors
  const [errors, setErrors] = useState<{
    fullName?: string;
    phone?: string;
    address?: string;
  }>({});

  // Confirmation view state
  const [confirmedOrder, setConfirmedOrder] =
    useState<OrderConfirmationData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // BD Phone validation: 11 digits starting with 01[3-9]
  const isValidBdPhone = (number: string) => {
    const cleaned = number.trim().replace(/[-\s]/g, "");
    return /^01[3-9]\d{8}$/.test(cleaned);
  };

  const handleZoneChange = (zone: DeliveryZone) => {
    setDeliveryZone(zone);
  };

  const validateForm = () => {
    const newErrors: {
      fullName?: string;
      phone?: string;
      address?: string;
    } = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!isValidBdPhone(phone)) {
      newErrors.phone =
        "Enter a valid 11-digit Bangladeshi phone number (e.g., 01712345678)";
    }

    if (!address.trim() || address.trim().length < 6) {
      newErrors.address =
        "Please provide your full delivery address (House, Road, Area, City)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      toast.error("Your cart is empty", {
        description: "Please select your products first.",
      });
      return;
    }

    if (!validateForm()) {
      toast.error("Please fill in the required details properly");
      return;
    }

    setIsSubmitting(true);

    const payloadItems = items.map((i) => ({
      id: i.id,
      name: i.name,
      weight: i.weight,
      price: i.price,
      quantity: i.quantity,
    }));

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          address: address.trim(),
          deliveryZone,
          notes: notes.trim(),
          items: payloadItems,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        orderId?: string;
        subtotal?: number;
        deliveryFee?: number;
        grandTotal?: number;
        error?: string;
      };

      if (!response.ok || !data.success || !data.orderId) {
        toast.error("Could not place order", {
          description:
            data.error || "Please try again or order directly via WhatsApp.",
        });
        setIsSubmitting(false);
        return;
      }

      const orderData: OrderConfirmationData = {
        orderId: data.orderId,
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        deliveryZone,
        notes: notes.trim(),
        items: payloadItems,
        subtotal: data.subtotal ?? subtotal,
        deliveryFee: data.deliveryFee ?? deliveryFee,
        grandTotal: data.grandTotal ?? grandTotal,
      };

      // Clear cart & form immediately after successful order placement
      clearCart();
      setFullName("");
      setPhone("");
      setAddress("");
      setNotes("");
      setErrors({});
      setConfirmedOrder(orderData);
      setIsSubmitting(false);

      toast.success("Order Placed Successfully!", {
        description: `Order ID: ${data.orderId} • Cash on Delivery`,
      });
    } catch {
      toast.error("Network error", {
        description:
          "Please check your connection and try again, or order via WhatsApp.",
      });
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = useCallback(() => {
    setConfirmedOrder(null);
    setErrors({});
    closeCheckout();
  }, [closeCheckout]);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) {
        handleCloseModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCheckoutOpen, isSubmitting, handleCloseModal]);

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget && !isSubmitting) {
              handleCloseModal();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto overscroll-contain"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-[#FAF8F5] border border-[#E6DCCD] rounded-3xl max-w-2xl w-full max-h-[90dvh] flex flex-col my-auto overflow-hidden shadow-2xl relative text-[#1C1917]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseModal}
              disabled={isSubmitting}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-stone-200/80 text-stone-500 transition-colors z-30 cursor-pointer disabled:opacity-40"
              aria-label="Close checkout"
            >
              <X className="size-5" />
            </button>

        {confirmedOrder ? (
          /* Celebratory Order Confirmation Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="p-6 sm:p-10 text-center space-y-6 overflow-y-auto max-h-[88dvh] overscroll-contain"
          >
            {/* Animated Celebration Icon */}
            <div className="relative mx-auto size-20 sm:size-24 rounded-full bg-[#135D18]/10 text-[#135D18] flex items-center justify-center">
              <CheckCircle2 className="size-12 sm:size-14 text-[#135D18] animate-in zoom-in-75 duration-300" />
              <div className="absolute -top-1 -right-1 size-7 rounded-full bg-[#B45309] text-white flex items-center justify-center shadow-xs">
                <Sparkles className="size-4" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#135D18] bg-[#135D18]/10 px-3.5 py-1.5 rounded-full inline-block">
                Order Confirmed • Cash on Delivery
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
                Alhamdulillah! Your Order is Confirmed
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] max-w-md mx-auto">
                Thank you,{" "}
                <strong className="text-[#1C1917] font-semibold">
                  {confirmedOrder.fullName}
                </strong>
                . Our APONKUTHI team has received your order and will dispatch
                it safely in hygienic packaging.
              </p>
            </div>

            {/* Order Details Card */}
            <div className="bg-white rounded-2xl border border-[#E6DCCD] p-4 sm:p-5 text-left text-xs space-y-3.5 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6DCCD]">
                <div>
                  <span className="text-[11px] text-[#57534E] block">Order Tracking ID</span>
                  <span className="font-mono font-bold text-sm text-[#B45309]">
                    {confirmedOrder.orderId}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-[#57534E] block">Payment Method</span>
                  <span className="font-semibold text-[#135D18] flex items-center gap-1">
                    <Banknote className="size-3.5" />
                    Cash on Delivery
                  </span>
                </div>
              </div>

              {/* Items recap */}
              <div className="space-y-1.5">
                <span className="font-bold text-[11px] uppercase tracking-wider text-[#57534E] block">
                  Items Ordered:
                </span>
                {confirmedOrder.items.map((it) => (
                  <div
                    key={it.id}
                    className="flex justify-between items-center text-[#1C1917] py-0.5"
                  >
                    <span>
                      {it.quantity}x {it.name} ({it.weight})
                    </span>
                    <span className="font-medium">
                      ৳{(it.price * it.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Delivery Details */}
              <div className="pt-3 border-t border-stone-100 grid sm:grid-cols-2 gap-2 text-[#57534E]">
                <div>
                  <span className="font-semibold text-[#1C1917] block">Delivery Phone:</span>
                  <span>{confirmedOrder.phone}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#1C1917] block">Delivery Location:</span>
                  <span>
                    {confirmedOrder.deliveryZone === "inside_dhaka"
                      ? "Inside Dhaka (৳70)"
                      : "Outside Dhaka (৳120)"}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="font-semibold text-[#1C1917] block">Shipping Address:</span>
                  <span>{confirmedOrder.address}</span>
                </div>
                {confirmedOrder.notes && (
                  <div className="sm:col-span-2">
                    <span className="font-semibold text-[#1C1917] block">Order Notes:</span>
                    <span className="italic">{confirmedOrder.notes}</span>
                  </div>
                )}
              </div>

              {/* Total Calculation */}
              <div className="pt-3 border-t border-[#E6DCCD] flex justify-between items-center text-sm font-bold">
                <span className="text-[#1C1917]">Total Payable on Delivery:</span>
                <span className="font-serif text-lg text-[#135D18]">
                  ৳{confirmedOrder.grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Action */}
            <div className="pt-2">
              <Button
                type="button"
                onClick={handleCloseModal}
                className="bg-[#135D18] hover:bg-[#0e4913] text-white rounded-full px-8 py-3.5 text-sm font-semibold shadow-md w-full sm:w-auto cursor-pointer"
              >
                Continue Shopping &amp; Explore More
              </Button>
            </div>
          </motion.div>
        ) : (
          /* Checkout Form View (Scrollable inside max height) */
          <div className="p-5 sm:p-8 overflow-y-auto flex-1 overscroll-contain">
            <div className="mb-6 space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#135D18]">
                <Package className="size-3.5" />
                <span>Express Cash On Delivery</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
                Complete Your Order
              </h2>
              <p className="text-xs text-[#57534E]">
                No advance payment needed. Pay safely in cash when your fresh organic products arrive.
              </p>
            </div>

            <form onSubmit={handleConfirmOrder} className="space-y-5">
              {/* Customer Info Section */}
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <Label htmlFor="checkout-name" className="text-xs font-bold text-[#1C1917]">
                    Full Name *
                  </Label>
                  <div className="relative">
                    <Input
                      id="checkout-name"
                      type="text"
                      placeholder="e.g. Asif Mahmud"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      className="bg-white border-[#E6DCCD] rounded-xl h-10 text-sm focus-visible:ring-[#135D18]"
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-[11px] font-medium text-red-600 mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <Label htmlFor="checkout-phone" className="text-xs font-bold text-[#1C1917]">
                    Phone Number (11 Digits) *
                  </Label>
                  <div className="relative">
                    <Input
                      id="checkout-phone"
                      type="tel"
                      placeholder="017XXXXXXXX"
                      maxLength={11}
                      value={phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        setPhone(val);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      className="bg-white border-[#E6DCCD] rounded-xl h-10 text-sm focus-visible:ring-[#135D18]"
                    />
                  </div>
                  {errors.phone ? (
                    <p className="text-[11px] font-medium text-red-600 mt-1">
                      {errors.phone}
                    </p>
                  ) : (
                    <p className="text-[10px] text-[#57534E]">
                      Delivery rider will call this number
                    </p>
                  )}
                </div>
              </div>

              {/* Delivery Zone Radio Selector */}
              <div className="space-y-2">
                <Label className="text-xs font-bold text-[#1C1917] block">
                  Select Delivery Zone *
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleZoneChange("inside_dhaka")}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      deliveryZone === "inside_dhaka"
                        ? "bg-[#135D18] text-white border-[#135D18] shadow-md"
                        : "bg-white hover:bg-stone-50 border-[#E6DCCD] text-[#1C1917]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Inside Dhaka</span>
                      <Truck className="size-3.5" />
                    </div>
                    <div
                      className={`text-sm font-bold mt-1 ${
                        deliveryZone === "inside_dhaka" ? "text-amber-200" : "text-[#135D18]"
                      }`}
                    >
                      ৳70 (24–48 hours)
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleZoneChange("outside_dhaka")}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      deliveryZone === "outside_dhaka"
                        ? "bg-[#135D18] text-white border-[#135D18] shadow-md"
                        : "bg-white hover:bg-stone-50 border-[#E6DCCD] text-[#1C1917]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Outside Dhaka</span>
                      <Truck className="size-3.5" />
                    </div>
                    <div
                      className={`text-sm font-bold mt-1 ${
                        deliveryZone === "outside_dhaka" ? "text-amber-200" : "text-[#B45309]"
                      }`}
                    >
                      ৳120 (48–72 hours)
                    </div>
                  </button>
                </div>
              </div>

              {/* Full Address */}
              <div className="space-y-1.5">
                <Label htmlFor="checkout-address" className="text-xs font-bold text-[#1C1917]">
                  Full Delivery Address *
                </Label>
                <Textarea
                  id="checkout-address"
                  placeholder="House no., Road name, Area/Thana, District..."
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                  }}
                  className="bg-white border-[#E6DCCD] rounded-xl text-sm min-h-18 focus-visible:ring-[#135D18]"
                />
                {errors.address && (
                  <p className="text-[11px] font-medium text-red-600 mt-1">
                    {errors.address}
                  </p>
                )}
              </div>

              {/* Order Notes */}
              <div className="space-y-1.5">
                <Label htmlFor="checkout-notes" className="text-xs font-bold text-[#1C1917]">
                  Order Notes / Delivery Instructions (Optional)
                </Label>
                <Input
                  id="checkout-notes"
                  type="text"
                  placeholder="e.g. Please ring the bell or leave at security desk"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="bg-white border-[#E6DCCD] rounded-xl h-10 text-sm focus-visible:ring-[#135D18]"
                />
              </div>

              {/* Order Summary Box */}
              <div className="bg-white rounded-2xl border border-[#E6DCCD] p-4 text-xs space-y-2">
                <div className="flex justify-between font-bold text-xs text-[#1C1917] pb-2 border-b border-stone-100">
                  <span>Selected Products ({items.length})</span>
                  <span>Amount</span>
                </div>

                <div className="max-h-28 overflow-y-auto space-y-1 pr-1">
                  {items.map((it) => (
                    <div key={it.id} className="flex justify-between text-[#57534E]">
                      <span className="truncate max-w-[280px]">
                        {it.quantity}x {it.name} [{it.weight}]
                      </span>
                      <span className="font-medium text-[#1C1917]">
                        ৳{(it.price * it.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-stone-100 space-y-1">
                  <div className="flex justify-between text-[#57534E]">
                    <span>Items Subtotal</span>
                    <span>৳{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#57534E]">
                    <span>Delivery Charge</span>
                    <span className="text-[#135D18] font-semibold">৳{deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-sm font-serif font-bold text-[#1C1917] pt-1">
                    <span>Total Payable</span>
                    <span className="text-[#135D18] text-base">
                      ৳{grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* COD Badge */}
                <div className="mt-3 p-2.5 rounded-xl bg-[#135D18]/10 border border-[#135D18]/20 flex items-center justify-between text-[11px] font-bold text-[#135D18]">
                  <span className="flex items-center gap-1.5">
                    <Banknote className="size-4" />
                    Cash on Delivery (Pay when you receive)
                  </span>
                  <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-[#135D18]/20">
                    Zero Risk
                  </span>
                </div>
              </div>

              {/* Submit CTA */}
              <Button
                type="submit"
                disabled={isSubmitting || items.length === 0}
                className="w-full bg-[#135D18] hover:bg-[#0e4913] text-white py-6 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Processing Order...</span>
                ) : (
                  <>
                    <span>Confirm Order • ৳{grandTotal.toLocaleString()}</span>
                    <ArrowRight className="size-5" />
                  </>
                )}
              </Button>
            </form>
          </div>
        )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
