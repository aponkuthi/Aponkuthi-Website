import { CartProvider } from "@/components/cart-context";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ProductsSection } from "@/components/products-section";
import { PuritySection } from "@/components/purity-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { CheckoutModal } from "@/components/checkout-modal";

export default function Home() {
  return (
    <CartProvider>
      <main className="min-h-screen bg-[#FAF8F5] text-[#1C1917] flex flex-col selection:bg-[#B45309]/20 selection:text-[#B45309]">
        {/* Sticky Glassmorphic Navbar */}
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* Flagship Products Showcase */}
        <ProductsSection />

        {/* Why Choose Aponkuthi (Purity & Process Bento) */}
        <PuritySection />

        {/* Customer Testimonials */}
        <TestimonialsSection />

        {/* Minimal High-Converting Footer */}
        <Footer />

        {/* Slide-over Cart Drawer (Shadcn Sheet) */}
        <CartDrawer />

        {/* Seamless Cash-on-Delivery (COD) Checkout Modal */}
        <CheckoutModal />
      </main>
    </CartProvider>
  );
}
