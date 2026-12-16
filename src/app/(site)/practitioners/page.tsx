import type { Metadata } from "next";
import { ButtonLink, Container, Eyebrow, PageHero, TextLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "For Practitioners",
  description:
    "For GPs and chiropractors: what Dr Jasmine Malak offers, how to refer, and Australia-wide locum chiropractor cover from March 2027.",
  alternates: { canonical: "/practitioners" },
};

const EMAIL = "malakchiropractic@gmail.com";
const MOBILE = "0450 537 308";

const gpQuick = [
  ["What I assess and manage", "Spinal and peripheral musculoskeletal presentations suited to conservative care, including low back pain, neck pain, cervicogenic headache, thoracic and rib pain, and tennis elbow."],
  ["How I treat", "Diversified and Thompson techniques, dry needling, soft tissue therapy and graded exercise, chosen to suit each patient. Education and self-management are part of every plan."],
  ["How to refer", "Email, Panania Family Doctors reception, or a printed referral the patient brings. No referral is needed for private patients. Medicare (CDM), DVA and workers compensation referrals are accepted."],
  ["What you'll hear back", "With consent, a letter after every initial appointment with findings, working diagnosis and plan, then updates at discharge or if anything changes."],
  ["When I refer back", "Red flags, progressive neurological signs, symptoms suggesting a non-musculoskeletal cause, or slower progress than expected."],
];

const locum = [
  ["Availability", "Short- and long-term cover across Australia from March 2027, for leave, parental leave and gaps between associates."],
  ["Techniques", "Diversified, Thompson drop-piece, Webster Technique and dry needling, with exercise-based rehabilitation including Pilates-based core activation."],
  ["Experience", "Sydney-based, with recent locum work in the Blue Mountains and Tasmania. Comfortable with new software, systems and clinic routines from day one."],
  ["Arrangement", "Independent contractor. AHPRA-registered (CHI0002895179) and a member of the Australian Chiropractors Association."],
];

export default function PractitionersPage() {
  return (
    <>
      <PageHero
        eyebrow="For practitioners"
        title="For GPs and fellow chiropractors."
        intro={
          <p>
            Quick answers for GPs about what I do and how to refer, and locum cover for chiropractors who need a safe pair of hands while they&apos;re away.
          </p>
        }
      >
        <ButtonLink href={`mailto:${EMAIL}?subject=Practitioner%20enquiry`}>Email Dr Jasmine Malak</ButtonLink>
      </PageHero>

      <section id="gps" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow index="01">For GPs</Eyebrow>
            <h2 className="font-display mt-6 text-display-md leading-tight text-ink">Questions about what I do?</h2>
            <p className="mt-4 leading-relaxed text-steel-deep">
              A short overview for busy GPs. Scope, assessment, red flag pathways and funding are covered in full on the GP page.
            </p>
            <TextLink href="/for-gps" className="mt-6">
              Full GP information
            </TextLink>
          </div>
          <dl className="divide-y divide-line border-y border-line lg:col-span-8" data-reveal>
            {gpQuick.map(([t, d]) => (
              <div key={t} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <dt className="font-semibold text-ink sm:col-span-4">{t}</dt>
                <dd className="leading-relaxed text-steel-deep sm:col-span-8">{d}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="chiropractors" className="scroll-mt-24 border-y border-line bg-paper py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-6">
              <Eyebrow index="02">For chiropractors</Eyebrow>
              <h2 className="font-display mt-6 text-display-lg leading-[1.05] text-ink">Locum cover, Australia-wide.</h2>
            </div>
            <p className="self-end text-lg leading-relaxed text-steel-deep lg:col-span-5 lg:col-start-8">
              Taking leave? I&apos;ll look after your patients the way you would, keep clear notes and hand everything back neatly when you return.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {locum.map(([t, d]) => (
              <li key={t} className="rounded-[22px] bg-white p-7 ring-1 ring-line" data-reveal>
                <h3 className="font-semibold text-ink">{t}</h3>
                <p className="mt-2 leading-relaxed text-steel-deep">{d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm leading-relaxed text-steel-deep">
            Patients moving to Sydney&apos;s south-west or inner west? I&apos;m also happy to take on referrals from other chiropractors in Panania and Annandale.
          </p>
        </Container>
      </section>

      <section className="bg-ink py-16 text-white sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <Eyebrow index="03" className="!text-white/70">Get in touch</Eyebrow>
            <h2 className="font-display mt-6 text-display-md leading-tight">Let&apos;s talk.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/80">
              For referrals, clinical questions or locum enquiries, contact me directly. Please don&apos;t send patient details by text message.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5" data-reveal>
            <a href={`mailto:${EMAIL}?subject=Practitioner%20enquiry`} className="text-lg font-semibold text-butter underline underline-offset-4">
              {EMAIL}
            </a>
            <a href={`tel:${MOBILE.replace(/\s/g, "")}`} className="text-lg font-semibold text-white">
              {MOBILE}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
