import AuthProvider from "./components/AuthProvider";
import { getServerSession } from "next-auth";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ClinicPro Lab",
  manifest: "/manifest.json",
  themeColor: "#0f172a",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ClinicPro",
  },
};


import "./globals.css";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession();

  return (
    <html lang="en">
      <body className="bg-slate-50">
        <AuthProvider>
          {/* If there is no session, we don't show the Sidebar (e.g. on Login Page) */}
          {!session ? (
            <main className="w-full min-h-screen">
              {children}
            </main>
          ) : (
            <div className="flex">
              <Sidebar />
              <main className="flex-1 ml-64 p-8 min-h-screen">
                {children}
              </main>
            </div>
          )}
        </AuthProvider>
      </body>
    </html>
  );
}
