import type { Metadata } from "next";
import About from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About Us | Mnarani Cinnamon Spa",
};

export default function AboutPage() {
  return (
    <main>
      <h1>About Us</h1>
      <About />
    </main>
  );
}
