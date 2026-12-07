import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create a creator account | SignalMatch",
  alternates: { canonical: "/creators/sign-up" },
  robots: { index: false, follow: false },
};

export default function CreatorSignUpLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
