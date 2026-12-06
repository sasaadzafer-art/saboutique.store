import React from 'react';
import Header from '@/components/storefront/Header';
import Footer from '@/components/storefront/Footer';
import CartDrawer from '@/components/storefront/CartDrawer';
import WishlistDrawer from '@/components/storefront/WishlistDrawer';
import StoreLocatorSection from '@/components/storefront/StoreLocatorSection';

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">{children}</main>
      <StoreLocatorSection />
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
    </div>
  );
}
