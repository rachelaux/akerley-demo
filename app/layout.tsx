import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/components/DemoProvider";
import RoleSelectionModal from "@/components/RoleSelectionModal";
import { Toaster } from "sonner";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Akerley Technologies Demo",
  description: "Data Entry & Tracking System Demo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} ${outfit.variable} antialiased`}
        style={{ fontFamily: 'var(--font-body), system-ui, sans-serif' }}
      >
        <DemoProvider>
          {children}
          <RoleSelectionModal />
          <Toaster 
            position="top-center" 
            richColors 
            toastOptions={{
              style: {
                background: 'oklch(22% 0.04 250)',
                color: 'white',
                border: 'none',
                fontFamily: 'var(--font-body)',
              },
            }}
          />
        </DemoProvider>
      </body>
    </html>
  );
}
