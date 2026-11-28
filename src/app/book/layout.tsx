import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'The Self-Correcting Future',
  description: 'The book behind SafeHaven: the real conflict of the Intelligence Age is exponential AI against linear adaptation, and the answer is prepared acceleration.',
  alternates: { canonical: "/book" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
