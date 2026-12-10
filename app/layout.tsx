import type { Metadata } from "next";
import { Shadows_Into_Light } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/common/SmoothScrollProvider";
import { CustomPaintbrushCursor } from "@/components/common/CustomPaintbrushCursor";
import { cookies } from "next/headers";

// Light handwritten wordmark font
const shadowsIntoLight = Shadows_Into_Light({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-child-pencil",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SnapArt - A Creative Haven Where Ideas Awaken",
  description: "Painting workshops, bespoke art commissions, exhibitions and inspiring experiences.",
  metadataBase: new URL("https://www.snaparthcm.com"),
  openGraph: {
    title: "SnapArt - A Creative Haven Where Ideas Awaken",
    description: "Painting workshops, bespoke art commissions, exhibitions and inspiring experiences.",
    url: "/",
    siteName: "SnapArt",
    type: "website",
    images: [{
      url: "/assets/images/snapart1.jpg",
      width: 1920,
      height: 2560,
      alt: "Inside the SnapArt painting studio in Saigon",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SnapArt - A Creative Haven Where Ideas Awaken",
    description: "Painting workshops, bespoke art commissions, exhibitions and inspiring experiences.",
    images: ["/assets/images/snapart1.jpg"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const language = (await cookies()).get("snapart.language")?.value === "vi" ? "vi" : "en";
  return (
    <html lang={language} suppressHydrationWarning className={`h-full ${shadowsIntoLight.variable}`}>
      <body className="min-h-full flex flex-col font-sans antialiased bg-[#fbfbf9] text-[#411f15] selection:bg-[#f2b8cb] selection:text-[#411f15]">
        {/* Custom 3D Paintbrush Cursor */}
        <CustomPaintbrushCursor />
        {/* Smooth Scroll */}
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
