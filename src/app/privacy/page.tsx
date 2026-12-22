import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Privacy() {
  return (
    <InfoPage title="Privacy policy" draft>
      <h2>What we collect</h2><p>When you order or register we collect your name, email, phone number, delivery address and order details.</p>
      <h2>How we use it</h2><p>To process and deliver orders, contact you about them and keep business records.</p>
      <h2>Card details</h2><p>We do not collect or store card numbers or security codes. The card form is a test that stays in your browser.</p>
      <h2>Stored in your browser</h2><p>Your cart, wishlist and recently viewed items are saved on your device. Signing in uses cookies.</p>
      <h2>Service providers</h2><p>Our website and database are run by hosting providers who process data for us.</p>
      <h2>Your requests</h2><p>Contact us to ask for a copy, correction or deletion of your information.</p>
    </InfoPage>
  );
}
