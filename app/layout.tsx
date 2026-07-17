import "./globals.css";

import { Toaster } from "react-hot-toast";

import ReduxProvider
from "@/providers/ReduxProvider";

import ThemeProvider
from "@/providers/ThemeProvider";

// import ThemeProvider
// from "@/providers/ThemeProvider";

export const metadata = {
  title: "FitCraft",
  description:
    "Tailor Marketplace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <ReduxProvider>

          <ThemeProvider>

            <Toaster
              position="top-right"
            />

            {children}

          </ThemeProvider>

        </ReduxProvider>
      </body>
    </html>
  );
}