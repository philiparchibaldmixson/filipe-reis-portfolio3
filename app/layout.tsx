import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Filipe Reis",
  description:
    "Custom AI-integrated React UIs for high-growth platforms — architecting systems that resolve the support edge cases off-the-shelf chatbots fail to handle.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
