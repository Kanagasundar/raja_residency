import { LegalPage } from "@/components/common/legal-page";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="1 July 2026"
      sections={[
        { heading: "1. Information we collect", body: "We collect information you provide directly — such as your name, contact details and payment information — as well as booking history and preferences to personalise your experience." },
        { heading: "2. How we use your information", body: "Your information is used to process bookings, communicate booking updates, provide customer support, and — where you've opted in — send offers and recommendations." },
        { heading: "3. Sharing with properties", body: "Booking details necessary to fulfil your stay (name, contact number, ID proof where required) are shared with the property you've booked with." },
        { heading: "4. Data security", body: "All payment data is tokenised and processed through PCI-DSS compliant payment partners. We never store raw card numbers on our servers." },
        { heading: "5. Your choices", body: "You can update your notification preferences at any time from your Profile, and request account data deletion by contacting our support team." },
        { heading: "6. Cookies", body: "We use cookies to keep you signed in, remember your search preferences, and understand how the platform is used so we can improve it." },
        { heading: "7. Contact us", body: "For any privacy-related questions, reach out to privacy@rajaresidency.in." },
      ]}
    />
  );
}
