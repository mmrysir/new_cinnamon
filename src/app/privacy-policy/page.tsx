import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Mnarani Cinnamon Spa",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 mb-8">
          Privacy Policy
        </h1>
        <div className="space-y-6 text-gray-600 font-poppins leading-relaxed">
          <p>
            At Mnarani Cinnamon Spa, we respect your privacy and are committed to
            protecting your personal information while you enjoy our massage and spa
            services in Nungwi, Zanzibar Island.
          </p>
          <p>
            When you submit an appointment request through our booking form, WhatsApp,
            or by calling <a href="tel:+255776583434" className="hover:text-brand-accent transition-colors">Call +255 776 583 434</a>, we collect only the
            details needed to arrange your visit, such as your name, preferred date, time,
            and any special requests.
          </p>
          <p>
            We never share your personal data with third parties except as needed to fulfil
            your booking, or when required by law. Our website uses cookies and similar
            technologies to keep you signed in and remember your preferences.
          </p>
          <p>
            If you have questions about this policy or how your data is handled, please
            reach out via our{" "}
            <a href="tel:+255776583434" className="hover:text-brand-accent transition-colors">Call +255 776 583 434</a> or through the contact
            form.
          </p>
        </div>
      </div>
    </main>
  );
}
