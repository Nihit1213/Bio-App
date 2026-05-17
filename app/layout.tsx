import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Biology Study Notes - AI Powered",
  description: "Generate comprehensive exam-focused study notes from lecture slides using AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
