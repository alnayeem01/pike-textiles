import type { FC } from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pike Textiles CPQ",
  description: "Configure-price-quote prototype for Pike Textiles sample books",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const RootLayout: FC<LayoutProps<"/">> = ({ children }) => {
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">{children}</body>
    </html>
  );
};

export default RootLayout;
