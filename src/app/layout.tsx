import type { Metadata, Viewport } from "next";
import { GeistSans } from 'geist/font';
import { GeistMono } from 'geist/font/mono';
import "./globals.css";

export const metadata: Metadata = {
  title: "Abid Hossain — Computer Science Researcher",
  description:
    "Abid Hossain — computer science researcher working on geospatial foundation models, synthetic data, multimodal evaluation and AI systems. M.Sc. at the University of L'Aquila.",
  authors: [{ name: "Abid Hossain" }],
  openGraph: {
    type: "website",
    title: "Abid Hossain — Computer Science Researcher",
    description:
      "Geospatial foundation models, synthetic data, multimodal evaluation and AI systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abid Hossain — Computer Science Researcher",
    description:
      "Geospatial foundation models, synthetic data, multimodal evaluation and AI systems.",
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23000'/%3E%3Ccircle cx='20' cy='20' r='14' fill='none' stroke='%23aa88ff' stroke-width='1.6'/%3E%3Cpath d='M20 9l2.6 8.4L31 20l-8.4 2.6L20 31l-2.6-8.4L9 20l8.4-2.6z' fill='%23dddddd'/%3E%3C/svg%3E",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className={GeistSans.className}>{children}</body>
    </html>
  );
}
