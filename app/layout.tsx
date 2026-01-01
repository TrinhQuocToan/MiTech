import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FloatingContact from "@/components/FloatingContact";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MiTech - Giải pháp chuyển đổi số cho doanh nghiệp",
  description: "Đơn vị cung cấp giải pháp chuyển đổi số dành cho doanh nghiệp. Chuyên phát triển Zalo Mini App và các giải pháp công nghệ tiên tiến. Liên hệ: 0812.202.668",
  keywords: ["MiTech", "chuyển đổi số", "Zalo Mini App", "B2B", "phát triển phần mềm", "giải pháp doanh nghiệp"],
  authors: [{ name: "MiTech" }],
  icons: {
    icon: "/logox.png",
    shortcut: "/logox.png",
    apple: "/logox.png",
  },
  openGraph: {
    title: "MiTech - Giải pháp chuyển đổi số cho doanh nghiệp",
    description: "Đơn vị cung cấp giải pháp chuyển đổi số dành cho doanh nghiệp",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
