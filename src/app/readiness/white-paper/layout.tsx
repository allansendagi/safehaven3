import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Towards Societal Readiness: the white paper',
  description: "The manifesto behind the Societal Readiness Index: six pillars of a society's capacity to adapt to AI, scored with what citizens say in the room.",
  alternates: { canonical: "/readiness/white-paper" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
