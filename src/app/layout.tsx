import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

export const metadata: Metadata = {
  title: 'SA Boutique & Cosmetics | Winter Collection, Couture & Luxury Store',
  description:
    'Shop Winter Dhanak & Khaddar 3-Piece suits, luxury couture, cosmetics, skincare, and designer footwear at SA Boutique & Cosmetics. Cash on Delivery nationwide in Pakistan.',
  icons: {
    icon: '/images/logo.jpeg',
    apple: '/images/logo.jpeg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-zinc-900 selection:bg-black selection:text-white">
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
