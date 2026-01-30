import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/components/DemoProvider";
import RoleSelectionModal from "@/components/RoleSelectionModal";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <DemoProvider>
          {children}
          <RoleSelectionModal />
          <Toaster 
            position="top-center" 
            richColors 
            toastOptions={{
              style: {
                background: '#1e3a5f',
                color: 'white',
                border: 'none',
              },
            }}
          />
        </DemoProvider>
      </body>
    </html>
  );
}
