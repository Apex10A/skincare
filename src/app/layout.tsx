import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/MotionProvider";
import { brand, brandCss } from "@/config/brand";
import { fontVariables } from "@/config/fonts";
import "./globals.css";

const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${brand.palette.day.ink}"/><circle cx="16" cy="16" r="8" fill="${brand.palette.day.glow}"/></svg>`;

export const metadata: Metadata = {
  title: brand.name,
  description: brand.tagline,
  icons: { icon: `data:image/svg+xml,${encodeURIComponent(icon)}` },
};

export const viewport: Viewport = { themeColor: brand.palette.day.ground };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The theme store changes data-theme after load.
    <html lang={brand.locale} data-theme="day" className={fontVariables} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandCss }} />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
