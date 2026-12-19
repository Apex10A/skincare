import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/MotionProvider";
import { brand, brandCss } from "@/config/brand";
import { fontVariables } from "@/config/fonts";
import "./globals.css";

const { viewBox, letter, dot, move } = brand.logo.icon;
const { ink, ground, accent } = brand.palette.day;
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><rect width="100%" height="100%" rx="22%" fill="${ink}"/><g transform="${move}"><path d="${letter}" fill="${ground}"/><circle cx="${dot[0]}" cy="${dot[1]}" r="${brand.logo.dotRadius}" fill="${accent}"/></g></svg>`;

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
