import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact & Location | Mnarani Cinnamon Spa",
};

export default function ContactPage() {
  return (
    <main>
      <h1>Contact & Location</h1>
      <Contact />
    </main>
  );
}
