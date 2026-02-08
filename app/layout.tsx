import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "React & Next.js Optimization Demo",
  description:
    "Performance optimization techniques for React and Next.js applications",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
