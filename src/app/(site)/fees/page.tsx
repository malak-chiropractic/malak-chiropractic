import type { Metadata } from "next";
import { BOOK_PATH } from "@/lib/content";
import { BookButton, PageHero, TextLink } from "@/components/ui";
import { FeesSection } from "@/components/fees-section";
import { BookingBand } from "@/components/booking-band";

export const metadata: Metadata = {
  title: "Fees",
  description:
    "Chiropractic fees at Malak Chiropractic, Panania: initial and follow-up consultations, payment options, HICAPS private health claiming, Medicare (CDM), DVA, workers compensation and our cancellation policy.",
  alternates: { canonical: "/fees" },
};

export default function FeesPage() {
  return (
    <>
      <PageHero
        eyebrow="Fees"
        title="Fees and payment."
        intro={<p>What appointments cost, how to claim, and what to expect if you need to change a booking.</p>}
      >
        <BookButton url={BOOK_PATH} />
        <TextLink href="/new-patients">Your first visit</TextLink>
      </PageHero>
      <FeesSection index="01" />
      <BookingBand />
    </>
  );
}
