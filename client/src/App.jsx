import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactSection from './components/ContactSection';
import CartDrawer from './components/CartDrawer';
import MobileBottomNav from './components/MobileBottomNav';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrderCustomizationPage from './pages/OrderCustomizationPage';
import WishlistPage from './pages/WishlistPage';
import MyOrdersPage from './pages/MyOrdersPage';
import AuthPage from './pages/AuthPage';
import AdminPage from './pages/AdminPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFoundPage from './pages/NotFoundPage';
import PaymentHistoryPage from './pages/PaymentHistoryPage';

function MetaPixelRouteTracker() {
  const location = useLocation();
  const lastTrackedPath = useRef(`${location.pathname}${location.search}`);

  useEffect(() => {
    const currentPath = `${location.pathname}${location.search}`;
    if (lastTrackedPath.current === currentPath) {
      return;
    }
    lastTrackedPath.current = currentPath;
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [location.pathname, location.search]);

  return null;
}

export default function App() {
  return (
    <Router>
      <MetaPixelRouteTracker />
      <div className="min-h-screen flex flex-col bg-cream text-brandText selection:bg-gold selection:text-maroon">
        {/* Sticky Luxury Navbar */}
        <Navbar />

        {/* Global Cart Slide-over Drawer */}
        <CartDrawer />

        {/* Dynamic Pages */}
        <main className="flex-grow pb-16 md:pb-0">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/catalog" element={<ShopPage />} />
            <Route path="/product/:identifier" element={<ProductDetailPage />} />
            <Route path="/video/:identifier" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/customize-order/:orderNumber" element={<OrderCustomizationPage />} />
            <Route path="/order-customization/:orderNumber" element={<OrderCustomizationPage />} />
            <Route path="/order-success/:orderNumber" element={<OrderSuccessPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/my-orders" element={<MyOrdersPage />} />
            <Route path="/payments" element={<PaymentHistoryPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/register" element={<AuthPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Mobile-First Bottom Tab Navigation */}
        <MobileBottomNav />

        {/* Contact Section before Footer */}
        <ContactSection />

        {/* Footer with Floating WhatsApp Button */}
        <Footer />
      </div>
    </Router>
  );
}
