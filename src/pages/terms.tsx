import { LegalPage } from "@/components/common/legal-page";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="1 July 2026"
      sections={[
        { heading: "1. Acceptance of terms", body: "By accessing or using Raja Residency, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use the platform." },
        { heading: "2. Bookings & payments", body: "All bookings made through Raja Residency are subject to the individual property's availability and cancellation policy, shown clearly before payment. Prices are quoted in Indian Rupees (INR) and include applicable taxes unless stated otherwise." },
        { heading: "3. Cancellations & refunds", body: "Cancellation terms vary by property and rate type. Refunds, where applicable, are processed to the original payment method within 5-7 business days of a confirmed cancellation." },
        { heading: "4. User responsibilities", body: "Guests are expected to provide accurate identification and information at check-in and to comply with the individual property's house rules during their stay." },
        { heading: "5. Property listings", body: "While Raja Residency verifies every property before listing, availability, pricing and amenities are ultimately managed by the property owner and may be subject to change without notice." },
        { heading: "6. Limitation of liability", body: "Raja Residency acts as a booking intermediary between guests and properties. We are not liable for the acts or omissions of independently owned and operated properties listed on the platform." },
        { heading: "7. Changes to these terms", body: "We may update these terms from time to time. Continued use of the platform after changes constitutes acceptance of the revised terms." },
      ]}
    />
  );
}
