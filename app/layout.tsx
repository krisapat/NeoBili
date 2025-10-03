import type { Metadata } from "next";
import "./globals.css";
import Providers from "./Provider";

export const metadata: Metadata = {
  title: "NeoBili",
  description: "อัพโหลดรูปภาพตาเหลืองหรืออัลตร้าซาวนด์ระบบAIจะวิเคราะห์และประเมินความเสี่ยงภายในไม่กี่วินาที",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scrollbar-none">
        <body>
          <Providers>
            <main className="pt-15 kanitFont ">
              {children}
            </main>
          </Providers>
        </body>
      </html>
  );
}
