import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import { AppSessionProvider } from '@/context/AppSessionContext';
import FrontendGuard from '@/components/FrontendGuard';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata = {
  title: 'AutoNeural Institute of Technology — ₹9 AI Masterclass',
  description:
    'Master Artificial Intelligence, AI Agents, and Practical Automation in a live weekend session led by industry leaders from Microsoft, McKinsey, JioMart, FYND, Deloitte & TCS.',
  openGraph: {
    type: 'website',
    siteName: 'AutoNeural Institute of Technology',
    title: 'AutoNeural Institute of Technology — ₹9 AI Masterclass',
    description:
      'Learn Real-World AI, AI Agents & Automation from experienced industry leaders. Choose Saturday or Sunday + unlock your Student LMS Portal and ₹10,000 free perks.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutoNeural Institute of Technology — ₹9 AI Masterclass',
    description:
      'Master Artificial Intelligence & build your first AI Agent with industry leaders for just ₹9.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-[#0B1120] antialiased selection:bg-[#2563EB]/15 selection:text-[#0B1120]"
      >
        <AppSessionProvider>
          <FrontendGuard />
          {children}
        </AppSessionProvider>
      </body>
    </html>
  );
}
