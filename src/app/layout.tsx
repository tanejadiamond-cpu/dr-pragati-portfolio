
import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./global.css";
import "./home.css";

export const metadata: Metadata = {
  title: "Dr. Pragati Gakher Parashar | Interventional Radiologist",
  description:
    "Professional portfolio of Dr. Pragati Gakher Parashar, Gold Medalist and Assistant Professor in Interventional Radiology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
