import './globals.css';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';

export const metadata = {
  title: 'Wankhede Optical — Clarity You Can Trust | Arvi\'s Trusted Optical Store',
  description: 'Premium eyeglasses, sunglasses & contact lenses at Wankhede Optical, Arvi. Free eye testing every Saturday & Sunday. 500+ frames, expert guidance, and 1-year warranty.',
  keywords: 'optical shop arvi, eyeglasses arvi, sunglasses, contact lenses, free eye testing, wankhede optical, spectacles',
  openGraph: {
    title: 'Wankhede Optical — Clarity You Can Trust',
    description: 'Premium eyeglasses, sunglasses & contact lenses. Free eye testing every Saturday & Sunday.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
