import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import { Suspense } from "react";
import ReduxProvider from "@/redux/Provider";
import AuthProvider from "@/providers/AuthProvider";
import Loading from "@/components/Others/Loader/Loading";
import { ibmPlexMono, openSans, spaceGrotesk } from "@/fonts/Fonts";
import { Analytics } from "@vercel/analytics/react";
export const metadata: Metadata = {
  title: "Upvera | Uptime without the guesswork",
  description:
    "Monitor websites and APIs, understand incidents, and share clear public status pages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} antialiased min-h-screen`}
      >
        <Suspense fallback={<Loading />}>
          <AuthProvider>
            <ReduxProvider>
              {children}
              <Toaster richColors position="top-right" theme="light" />
            </ReduxProvider>
          </AuthProvider>
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
