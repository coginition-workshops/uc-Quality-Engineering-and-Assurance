import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Underwriting Workbench",
  description: "Single-pane underwriting platform for Underwriters and Assistants with event-driven data integration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
