import type { Metadata } from "next";
import { getBackbone, BACKBONE_SIGNUP } from "@/lib/content";
import { ButtonLink, Container, Eyebrow, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "The Backbone newsletter",
  description:
    "The Backbone is Malak Chiropractic's free monthly newsletter: one muscle or condition explained simply, with practical tips. Read past issues and subscribe.",
  alternates: { canonical: "/the-backbone" },
};

const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });

export default function BackbonePage() {
  const { issues, next } = getBackbone();
  return (
    <>
      <PageHero
        eyebrow="The Backbone"
        title="A monthly read for your body."
        intro={
          <p>
            On the 15th of each month, one muscle or condition explained simply: why it aches, what helps, and how chiropractic care fits in. Free, short and
            easy to read on your phone.
          </p>
        }
      >
        <ButtonLink href={BACKBONE_SIGNUP} external>
          Subscribe free
        </ButtonLink>
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <Eyebrow index="01">Past issues</Eyebrow>
            <h2 className="font-display mt-6 text-display-md leading-tight text-ink">Catch up on what you missed.</h2>
            {next && (
              <div className="mt-8 rounded-[22px] bg-butter/60 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-burgundy">Coming next</p>
                <p className="mt-2 leading-relaxed text-ink">{next}</p>
              </div>
            )}
          </div>
          <ol className="space-y-4 lg:col-span-8">
            {issues.map((i) => (
              <li key={i.url} data-reveal>
                <a
                  href={i.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-[24px] bg-paper p-7 ring-1 ring-line transition hover:ring-burgundy/40 sm:p-8"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-steel-deep">
                    <span className="rounded-full bg-burgundy px-3 py-1 text-xs font-semibold text-white">{i.label}</span>
                    <time dateTime={i.date}>{fmt(i.date)}</time>
                  </div>
                  <h3 className="font-display mt-4 text-2xl leading-snug text-ink">{i.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#2b2f34]">{i.summary}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {i.topics.map((t) => (
                      <span key={t} className="rounded-full bg-sky px-3 py-1 text-xs font-medium text-ink">
                        {t}
                      </span>
                    ))}
                    <span className="ml-auto text-sm font-semibold text-burgundy">
                      Read the issue <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-paper py-16">
        <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between" >
          <div>
            <h2 className="font-display text-display-sm text-ink">Get the next issue in your inbox.</h2>
            <p className="mt-2 text-steel-deep">No spam. Unsubscribe at any time.</p>
          </div>
          <ButtonLink href={BACKBONE_SIGNUP} external>
            Subscribe free
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
