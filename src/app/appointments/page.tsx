import type { Metadata } from "next";
import Booking from "@/components/sections/Booking";

export const metadata: Metadata = {
  title: "Appointments & Booking | Mnarani Cinnamon Spa",
};

export default function AppointmentsPage() {
  return (
    <main>
      <h1>Appointments & Booking</h1>
      <Booking />
    </main>
  );
}
