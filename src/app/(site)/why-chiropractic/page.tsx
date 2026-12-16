import type { Metadata } from "next";
import { getHome, BOOK_PATH } from "@/lib/content";
import { BookButton, ButtonLink, Container, Eyebrow, PageHero, TextLink } from "@/components/ui";
import { BookingBand } from "@/components/booking-band";

export const metadata: Metadata = {
  title: "Why Chiropractic",
  description:
    "What chiropractic is, how chiropractors are trained and registered in Australia, and the philosophy behind care at Malak Chiropractic: individualised, conservative and evidence-informed.",
  alternates: { canonical: "/why-chiropractic" },
};

const basics = [
  {
    t: "Registered health practitioners",
    d: "In Australia, chiropractors are registered with the Chiropractic Board of Australia through AHPRA, the same national scheme that registers doctors, physiotherapists and nurses.",
  },
  {
    t: "University trained",
    d: "Jasmine completed five years of study at Macquarie University: a Bachelor of Chiropractic Science followed by a Master of Chiropractic.",
  },
  {
    t: "No referral needed",
    d: "You can book directly. A GP referral is only needed if you'd like to use a Medicare chronic disease management (CDM) plan, or for DVA and workers compensation claims.",
  },
];

const care = [
  ["Diversified Technique", "Precise, hands-on joint techniques for the spine and other joints, used only where appropriate and with your consent."],
  ["Thompson Technique", "A lower-force option using a segmented drop table, for people who prefer a gentler approach."],
  ["Dry needling and soft tissue work", "Techniques for muscles and connective tissue, used selectively alongside other care."],
  ["Exercise and Pilates-based core activation", "Practical movement you can keep doing at home, so progress doesn't depend on appointments alone."],
];

export default function WhyChiropracticPage() {
  const home = getHome();
  return (
    <>
      <PageHero
        eyebrow="Why chiropractic"
        title="Care for the way you move."
        intro={
          <p>
            Chiropractors assess and manage problems with the spine, joints, muscles and nerves. Here&apos;s what that means, and the philosophy behind every
            appointment at Malak Chiropractic.
          </p>
        }
      >
        <BookButton url={BOOK_PATH} />
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <Eyebrow index="01">What chiropractic is</Eyebrow>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {basics.map((b) => (
              <li key={b.t} className="rounded-[22px] bg-paper p-7" data-reveal>
                <h2 className="font-semibold text-ink">{b.t}</h2>
                <p className="mt-2 leading-relaxed text-steel-deep">{b.d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="philosophy" className="border-y border-line bg-paper py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-5">
              <Eyebrow index="02">Our philosophy</Eyebrow>
              <h2 className="font-display mt-6 text-display-lg leading-[1.05] text-ink">Considered care, tailored to you.</h2>
            </div>
            <p className="self-end text-lg leading-relaxed text-steel-deep lg:col-span-6 lg:col-start-7">
              Every appointment is unhurried. We listen first, explain clearly and plan your care around your goals, never a set routine.
            </p>
          </div>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[24px] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
            {home.principles.map((p, i) => (
              <li key={p.title} className="bg-white p-7" data-reveal>
                <span className="font-display text-burgundy">0{i + 1}</span>
                <h3 className="mt-3 font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-steel-deep">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow index="03">What care can involve</Eyebrow>
            <h2 className="font-display mt-6 text-display-md leading-tight text-ink">Chosen for you, not from a script.</h2>
            <TextLink href="/services" className="mt-6">
              All services
            </TextLink>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-8" data-reveal>
            {care.map(([t, d]) => (
              <li key={t} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <h3 className="font-semibold text-ink sm:col-span-5">{t}</h3>
                <p className="leading-relaxed text-steel-deep sm:col-span-7">{d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-paper py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-[24px] bg-white p-8 ring-1 ring-line" data-reveal>
            <Eyebrow index="04">When it isn&apos;t the right fit</Eyebrow>
            <p className="mt-5 leading-relaxed text-[#2b2f34]">
              Your history and examination include screening for signs that something needs medical attention. If chiropractic care isn&apos;t suitable, or
              another practitioner would serve you better, we&apos;ll tell you and help you get there, usually by writing to your GP.
            </p>
          </div>
          <div className="rounded-[24px] bg-ink p-8 text-white" data-reveal>
            <Eyebrow index="05" className="!text-white/70">Know your spine</Eyebrow>
            <p className="mt-5 leading-relaxed text-white/85">
              Explore our interactive 3D spine to see how each region is built, what it does and when it&apos;s worth having something checked.
            </p>
            <ButtonLink href="/education/spine" variant="light" className="mt-6">
              Explore the spine
            </ButtonLink>
          </div>
        </Container>
      </section>

      <BookingBand />
    </>
  );
}
