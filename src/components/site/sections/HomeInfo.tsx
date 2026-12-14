import { useState } from "react";
import { motion } from "framer-motion";
import { useTestimonials, useFaqItems } from "@/hooks/useSiteData";
import { DEFAULT_FAQ } from "@/lib/seo";
import { waLink, FOUNDED_YEAR, GSTIN, CITY } from "@/lib/contact";
import terms from "@/data/terms.json";
import { SplitHeading } from "../Primitives";
import { Pill, PillRow } from "../Pill";
import { IconWhatsApp } from "../icons";

const EASE = [0.16, 1, 0.3, 1] as const;
const yearsInBusiness = new Date().getFullYear() - FOUNDED_YEAR;

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.7, delay: i * 0.08, ease: EASE },
});

/* ─────────── At-a-glance trust bar (static, always readable) ─────────── */
export function TrustBar() {
  const items = [
    { k: "Minimum order", v: `${terms.defaultCategory.moqNumber} pcs / style` },
    { k: "Wholesale from", v: terms.startingPrice },
    { k: "Dispatch", v: terms.defaultCategory.leadTime },
    { k: "Delivery", v: `${terms.states} states` },
  ];
  return (
    <section
      data-bg="light"
      aria-label="At a glance"
      className="relative z-20 bg-[#F1EEE6] border-b border-charcoal/10"
    >
      <dl className="max-w-[1500px] mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-charcoal/15">
        {items.map((it, i) => (
          <div
            key={it.k}
            className={`py-5 md:py-7 md:px-8 md:first:pl-0 ${i % 2 === 1 ? "pl-5 border-l border-charcoal/15 md:border-l-0" : "pr-4"} ${
              i >= 2 ? "border-t border-charcoal/15 md:border-t-0" : ""
            }`}
          >
            <dt className="text-[10px] uppercase tracking-[0.24em] text-charcoal/60">{it.k}</dt>
            <dd className="font-display text-[var(--emerald-deep)] text-2xl md:text-3xl mt-1.5 leading-tight">
              {it.v}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ─────────── About: who we are, in plain words ─────────── */
export function AboutBrand() {
  const facts = [
    { v: String(yearsInBusiness), s: "+", l: "Years making garments" },
    { v: terms.designCount.replace("+", ""), s: "+", l: "Designs in the range" },
    { v: String(terms.defaultCategory.moqNumber), s: "", l: "Pieces to start a style" },
    { v: terms.states.replace("+", ""), s: "+", l: "States we deliver to" },
  ];
  const points = [
    [
      "Own production unit",
      "Cutting, stitching, finishing and packing all happen in our Jaipur unit.",
    ],
    ["Checked twice", "Every dispatch is inspected before packing and again at the carton."],
    ["Registered & GST-billed", `GSTIN ${GSTIN}. Proper invoices for every order.`],
  ];
  return (
    <section id="about" data-bg="light" className="relative bg-cloud py-24 md:py-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-24 items-start">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--emerald-deep)] mb-5">
            About TajAttire
          </p>
          <SplitHeading
            text="A Jaipur manufacturer"
            className="font-display text-[var(--emerald-deep)] font-light leading-[1.05] text-[clamp(2.1rem,5.5vw,4.4rem)]"
          />
          <SplitHeading
            text="your store can rely on."
            delay={0.12}
            className="font-display italic text-[var(--emerald-deep)] font-light leading-[1.05] text-[clamp(2.1rem,5.5vw,4.4rem)]"
          />
          <motion.div
            {...reveal(1)}
            className="mt-8 space-y-5 text-charcoal/75 leading-relaxed max-w-xl"
          >
            <p>
              TajAttire has been making kurtis, gowns and contemporary tops in {CITY.split(",")[0]}{" "}
              since {FOUNDED_YEAR}. We supply boutiques, retail stores and resellers across India
              with ready-to-ship catalogue designs and made-to-order ranges.
            </p>
            <p>
              Because we make what we sell, you buy at factory rates, see the same quality in every
              reorder, and deal with the people who actually run production.
            </p>
          </motion.div>
          <ul className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10 max-w-xl">
            {points.map(([t, d], i) => (
              <motion.li key={t} {...reveal(i)} className="py-5 flex gap-5">
                <span className="font-display text-[var(--gold)] text-2xl tabular-nums leading-none pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-[var(--emerald-deep)] text-xl">{t}</span>
                  <span className="block text-charcoal/65 text-sm leading-relaxed mt-1">{d}</span>
                </span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-10">
            <PillRow>
              <Pill to="/craft" variant="secondary-dark">
                See how we work
              </Pill>
            </PillRow>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-4 lg:gap-5 lg:pt-14">
          {facts.map((f, i) => (
            <motion.div
              key={f.l}
              {...reveal(i)}
              className="rounded-xl bg-white border border-charcoal/10 p-6 md:p-8"
            >
              <dd className="font-display text-[var(--emerald-deep)] font-light leading-none text-[clamp(2.4rem,5vw,3.8rem)] tabular-nums">
                {f.v}
                <span className="text-[var(--gold)]">{f.s}</span>
              </dd>
              <dt className="mt-4 text-[11px] uppercase tracking-[0.2em] text-charcoal/60">
                {f.l}
              </dt>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ─────────── Wholesale terms: the numbers a buyer asks for first ─────────── */
export function WholesaleTerms({ page = false }: { page?: boolean }) {
  const rows: [string, string][] = [
    [
      "Minimum order",
      `${terms.defaultCategory.moq} per style (custom: ${terms.custom.moq} per design)`,
    ],
    ["Wholesale price", `From ${terms.startingPrice} per piece — ${terms.startingPriceNote}`],
    [
      "Dispatch",
      `${terms.defaultCategory.leadTime} for catalogue styles; ${terms.custom.leadTime} for custom`,
    ],
    ["Payment", terms.payment],
    ["Shipping", `${terms.couriers}, to ${terms.states} states`],
    ["Samples", "Available at a nominal charge, adjusted against your first bulk order"],
  ];
  return (
    <section
      data-bg="light"
      className={`relative bg-[#F1EEE6] pb-24 md:pb-32 ${page ? "pt-36 md:pt-44" : "pt-24 md:pt-32"}`}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-24">
        <div className="lg:sticky lg:top-28 self-start">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--emerald-deep)] mb-5">
            Wholesale terms
          </p>
          <SplitHeading
            as={page ? "h1" : "h2"}
            text="Clear terms,"
            className="font-display text-[var(--emerald-deep)] font-light leading-[1.05] text-[clamp(2.1rem,5vw,4rem)]"
          />
          <SplitHeading
            text="before you ask."
            delay={0.12}
            className="font-display italic text-[var(--emerald-deep)] font-light leading-[1.05] text-[clamp(2.1rem,5vw,4rem)]"
          />
          <p className="mt-6 text-charcoal/65 leading-relaxed max-w-sm">
            Everything a retailer needs to decide, in one place. Want the full price list? We reply{" "}
            {terms.responseTime}.
          </p>
          <div className="mt-8">
            <PillRow>
              <Pill
                href={waLink("Hi TajAttire! Please share your wholesale price list.")}
                variant="wa"
                icon={<IconWhatsApp size={16} />}
              >
                Get the price list
              </Pill>
            </PillRow>
          </div>
        </div>
        <dl className="border-t border-charcoal/15">
          {rows.map(([k, v], i) => (
            <motion.div
              key={k}
              {...reveal(i * 0.5)}
              className="grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-8 py-5 border-b border-charcoal/15"
            >
              <dt className="text-[11px] uppercase tracking-[0.22em] text-[var(--emerald-deep)] pt-1">
                {k}
              </dt>
              <dd className="font-display text-charcoal text-xl md:text-[1.45rem] leading-snug">
                {v}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ─────────── Why TajAttire: four reasons, no scroll tricks ─────────── */
export function WhyGrid() {
  const whys = [
    {
      badge: terms.defaultCategory.moq,
      title: "A minimum that respects your reality",
      copy: `${terms.defaultCategory.moqNumber} pieces per style — built around what it takes to stock a store, not a warehouse.`,
    },
    {
      badge: `From ${terms.startingPrice}`,
      title: "Pricing built for retail margins",
      copy: "Factory-direct rates, so you can compete on price and still earn a healthy margin.",
    },
    {
      badge: "Checked twice",
      title: "Quality you can put your name on",
      copy: "Every dispatch is quality-checked twice. Defective pieces are replaced in your next order.",
    },
    {
      badge: terms.defaultCategory.leadTime,
      title: "Across India, on schedule",
      copy: `Catalogue orders ship via ${terms.couriers}, to ${terms.states} states and counting.`,
    },
  ];
  return (
    <section data-bg="dark" className="relative bg-[var(--emerald-deep)] py-24 md:py-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <SplitHeading
            text="The partner your margins have been waiting for."
            className="font-display text-cloud font-light max-w-3xl leading-[1.05] text-[clamp(2rem,5vw,4rem)]"
          />
          <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">
            Why TajAttire
          </span>
        </div>
        <ul className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {whys.map((w, i) => (
            <motion.li
              key={w.title}
              {...reveal(i)}
              className="rounded-xl border border-[var(--gold)]/20 bg-[#0A2416] p-7 md:p-10"
            >
              <span className="inline-block rounded-full border border-[var(--gold)]/60 text-[var(--gold)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em]">
                {w.badge}
              </span>
              <h3 className="font-display text-cloud text-[1.7rem] md:text-[2.1rem] font-light leading-tight mt-6">
                {w.title}
              </h3>
              <p className="text-cloud/70 leading-relaxed mt-3 max-w-lg">{w.copy}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────── Reviews preview (only when real reviews exist) ─────────── */
export function ReviewsPreview() {
  const { data } = useTestimonials();
  const items = (data ?? []).filter((t) => t.quote?.trim()).slice(0, 3);
  if (items.length === 0) return null;
  return (
    <section data-bg="dark" className="relative bg-deep-black py-24 md:py-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)] mb-5">
              What retailers say
            </p>
            <SplitHeading
              text="Trusted by stores across India."
              className="font-display text-cloud font-light leading-[1.05] text-[clamp(2rem,5vw,4rem)] max-w-2xl"
            />
          </div>
          <PillRow>
            <Pill to="/reviews" variant="secondary">
              All reviews
            </Pill>
          </PillRow>
        </div>
        <ul className="grid md:grid-cols-3 gap-4 md:gap-6">
          {items.map((t, i) => (
            <motion.li
              key={t.id}
              {...reveal(i)}
              className="rounded-xl border border-white/10 bg-[#0E1E15]/70 p-7 md:p-8 flex flex-col"
            >
              <p className="font-display text-cloud text-xl md:text-[1.4rem] leading-snug flex-1">
                “{t.quote}”
              </p>
              <div className="mt-6 pt-5 border-t border-white/10">
                <span className="block text-cloud text-sm font-medium">{t.name}</span>
                {t.role && (
                  <span className="block text-[var(--gold)] text-[11px] uppercase tracking-[0.18em] mt-1">
                    {t.role}
                  </span>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────── FAQ preview: first answers on the home page ─────────── */
export function FaqPreview() {
  const { data } = useFaqItems();
  const all =
    data && data.length > 0 ? data.map((f) => ({ q: f.question, a: f.answer })) : DEFAULT_FAQ;
  const items = all.slice(0, 5);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section data-bg="light" className="relative bg-cloud py-24 md:py-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20">
        <div className="self-start">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--emerald-deep)] mb-5">
            Common questions
          </p>
          <SplitHeading
            text="Before you"
            className="font-display text-[var(--emerald-deep)] font-light leading-[1.05] text-[clamp(2.1rem,5vw,4rem)]"
          />
          <SplitHeading
            text="place an order."
            delay={0.12}
            className="font-display italic text-[var(--emerald-deep)] font-light leading-[1.05] text-[clamp(2.1rem,5vw,4rem)]"
          />
          <div className="mt-8">
            <PillRow>
              <Pill to="/faq" variant="secondary-dark">
                All questions
              </Pill>
            </PillRow>
          </div>
        </div>
        <div>
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-charcoal/10 first:border-t">
                <h3>
                  <button
                    type="button"
                    id={`home-faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`home-faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="font-display text-charcoal text-[1.2rem] md:text-[1.4rem] leading-snug">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 w-8 h-8 rounded-full border border-[var(--gold)]/50 text-[var(--gold)] grid place-items-center transition-transform duration-300"
                      style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M6 2v8M2 6h8" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`home-faq-a-${i}`}
                  role="region"
                  aria-labelledby={`home-faq-q-${i}`}
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-10 text-charcoal/70 leading-relaxed border-l-2 border-[var(--gold)] pl-5">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────── Factory visit: invite buyers to check us in person ─────────── */
export function FactoryVisit() {
  const points = [
    "See the range and the production floor in person",
    "Watch the quality checks before anything is packed",
    "Discuss custom and private-label work face to face",
  ];
  return (
    <section data-bg="light" className="relative bg-[#F1EEE6] py-20 md:py-28">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-24 items-center">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--emerald-deep)] mb-5">
            Visit us
          </p>
          <h2 className="font-display text-[var(--emerald-deep)] font-light leading-[1.05] text-[clamp(2.1rem,5vw,4rem)]">
            Come and see where it is made.
          </h2>
          <p className="mt-5 text-charcoal/70 leading-relaxed max-w-xl">
            Buyers are welcome at our {CITY.split(",")[0]} unit by appointment. Tell us when you are
            coming and we will have the range ready.
          </p>
        </div>
        <div>
          <ul className="space-y-3 text-charcoal/80">
            {points.map((p) => (
              <li key={p} className="flex gap-3 items-start">
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--gold)]"
                />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <PillRow>
              <Pill
                href={waLink("Hi TajAttire! I'd like to book a visit to your Jaipur unit.")}
                variant="wa"
                icon={<IconWhatsApp size={16} />}
              >
                Book a visit
              </Pill>
            </PillRow>
          </div>
        </div>
      </div>
    </section>
  );
}
