import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Work with us',
  description: 'Host an AI TownSquare, benchmark readiness, or publish your rules as authority. Work with SafeHaven.',
  alternates: { canonical: "/join" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
