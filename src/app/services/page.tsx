import type { Metadata } from "next";
import Services from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "Our Services | Mnarani Cinnamon Spa",
};

export default function ServicesPage() {
  return (
    <main>
      <h1>Our Services</h1>
      <Services />
    </main>
  );
}
