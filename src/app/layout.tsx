import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'Local Business Services | Your Trusted Community Partner',
  description: 'Reliable local business services for home and commercial needs. Get a free quote for repairs, installations, and custom projects. Quality and trust for our community.',
  keywords: ["local services, home repair, business solutions, installations, maintenance, professional, trustworthy, community, quote, contact"],
  openGraph: {
    "title": "Local Business Services | Your Trusted Community Partner",
    "description": "Reliable local business services for home and commercial needs. Get a free quote for repairs, installations, and custom projects. Quality and trust for our community.",
    "url": "https://www.yourlocalbusiness.com",
    "siteName": "Local Business Services",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/close-up-men-work-with-laptop_23-2148921389.jpg",
        "alt": "Local service team smiling"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Local Business Services | Your Trusted Community Partner",
    "description": "Reliable local business services for home and commercial needs. Get a free quote for repairs, installations, and custom projects. Quality and trust for our community.",
    "images": [
      "http://img.b2bpic.net/free-photo/close-up-men-work-with-laptop_23-2148921389.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
