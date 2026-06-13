import type { Metadata } from "next";
import type { ReactNode } from "react";
import { QueryProvider } from "@/components/buildos/query-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuildOS",
  description: "Generate product specs, designs, frontend code, and ZIP exports from one app idea."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
