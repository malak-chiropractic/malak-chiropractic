import { getPricing, priceNow } from "@/lib/content";
import { Container, Eyebrow } from "./ui";
import { Inline } from "./rich";

/** Fee table, rebates and cancellation policy. Used on the Fees and New Patients pages. */
export function FeesSection({
  index,
  title = "Clear pricing, no surprises.",
  annandaleNote = true,
}: {
  index: string;
  title?: string;
  annandaleNote?: boolean;
}) {
  const p = getPricing();
  return (
        <section id="fees" className="bg-white py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4" data-reveal>
              <Eyebrow index={index}>Fees</Eyebrow>
              <h2 className="font-display mt-6 text-display-md leading-tight text-ink">{title}</h2>
              <p className="mt-4 leading-relaxed text-steel-deep">{p.intro}</p>
              {annandaleNote && (
                <p className="mt-6 rounded-[18px] bg-sky p-5 text-sm leading-relaxed text-[#2b2f34]">
                  These fees apply at Malak Chiropractic, Panania. At Live Active, Annandale, fees, payment and claiming are managed by Live Active and shown when you book.
                </p>
              )}
            </div>
            <div className="lg:col-span-8" data-reveal>
              <ul className="divide-y divide-line border-y border-line">
                {p.items.map((i) => (
                  <li key={i.name} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-8">
                      <h3 className="font-semibold text-ink">{i.name}</h3>
                      {i.duration && <p className="mt-0.5 text-sm text-steel-deep"><Inline text={i.duration} /></p>}
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-[#2b2f34]">{i.description}</p>
                    </div>
                    <div className="sm:col-span-4 sm:text-right">
                      <p className="font-display text-2xl text-ink"><Inline text={priceNow(i).price} /></p>
                      {priceNow(i).upcoming && <p className="mt-1 text-sm text-steel-deep">{priceNow(i).upcoming!.price} from {priceNow(i).upcoming!.from}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              <dl className="mt-10 grid gap-6 sm:grid-cols-2">
                {[
                  ["Payment", p.payments],
                  ["Private health rebates", p.rebates],
                  ["Medicare (GP referral)", p.medicare],
                  ["DVA and workers compensation", p.dvaWorkersComp],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-[18px] bg-paper p-6">
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-steel-deep">{k}</dt>
                    <dd className="mt-2 text-[0.95rem] leading-relaxed text-[#2b2f34]"><Inline text={v} /></dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 rounded-[18px] border border-burgundy/30 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-burgundy">Cancellation policy</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-[#2b2f34]"><Inline text={p.cancellation} /></p>
              </div>
            </div>
          </Container>
        </section>
  );
}
