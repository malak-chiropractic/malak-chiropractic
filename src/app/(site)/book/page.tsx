import type { Metadata } from "next";
import { getLocations, locationAddress } from "@/lib/content";
import { ButtonLink, Container, TextLink, Icon, PageHero } from "@/components/ui";
import { MapEmbed } from "@/components/map-embed";

export const metadata: Metadata = {
  title: "Book online",
  description:
    "Book with Dr Jasmine Malak at Malak Chiropractic in Panania (Tuesdays) or at Live Active in Annandale (Mondays and Thursdays). Choose a clinic, get directions and book online.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  const locations = getLocations();
  return (
    <>
      <PageHero
        eyebrow="Book online"
        title="Where would you like to be seen?"
        intro={<p>Dr Jasmine Malak sees patients at two Sydney clinics. Choose the one that suits you, and you&apos;ll go straight to that clinic&apos;s online booking.</p>}
      />
      <section className="bg-white py-16 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-2 [&>*]:min-w-0">
          {locations.map((l) => {
            const address = locationAddress(l);
            return (
              <article key={l.id} className="flex flex-col overflow-hidden rounded-[28px] border border-line bg-paper" data-reveal>
                <MapEmbed address={address} className="h-[15rem] !rounded-none" />
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-burgundy">{l.short}</p>
                  <h2 className="font-display mt-2 text-display-sm leading-tight text-ink">{l.name}</h2>
                  <p className="mt-3 leading-relaxed text-[#2b2f34]">{l.summary}</p>
                  <div className="mt-6 space-y-4">
                    <div className="flex gap-3">
                      <Icon name="pin" className="h-5 w-5 shrink-0 text-burgundy" />
                      <p className="font-medium text-ink">
                        {l.streetAddress}, {l.suburb} {l.state} {l.postcode}
                        <span className="block text-sm font-normal text-steel-deep">{l.note}</span>
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Icon name="clock" className="h-5 w-5 shrink-0 text-burgundy" />
                      <p className="font-medium text-ink">{l.days}</p>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm leading-relaxed text-steel-deep">
                    {l.details.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-burgundy" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    <ButtonLink href={l.bookingUrl} external>
                      {l.bookingLabel}
                    </ButtonLink>
                    <ButtonLink href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`} external variant="ghost">
                      Get directions
                    </ButtonLink>
                  </div>
                </div>
              </article>
            );
          })}
        </Container>
        <Container>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-steel-deep">
            Not sure which clinic suits you, or have a question first? <TextLink href="/contact">Get in touch</TextLink>.
          </p>
        </Container>
      </section>
    </>
  );
}
