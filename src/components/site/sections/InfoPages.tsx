import { motion } from "framer-motion";
import { usePageTransition } from "@/lib/PageTransitionContext";
import {
  waLink,
  telLink,
  mailLink,
  PHONE_DISPLAY,
  EMAIL,
  GSTIN,
  CITY,
  FOUNDED_YEAR,
  BRAND,
} from "@/lib/contact";
import terms from "@/data/terms.json";
import { SplitHeading } from "../Primitives";
import { Pill, PillRow } from "../Pill";
import { IconWhatsApp, IconPhone, IconMail } from "../icons";

const EASE = [0.16, 1, 0.3, 1] as const;
const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.7, delay: i * 0.07, ease: EASE },
});

/* ─────────── Shared page header: breadcrumb, H1, lede ─────────── */
export function PageIntro({
  name,
  title,
  titleItalic,
  lede,
}: {
  name: string;
  title: string;
  titleItalic?: string;
  lede: string;
}) {
  const navigate = usePageTransition();
  return (
    <div>
      <nav
        aria-label="Breadcrumb"
        className="text-[11px] uppercase tracking-[0.2em] text-charcoal/55"
      >
        <ol className="flex items-center gap-2">
          <li>
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey) return;
                e.preventDefault();
                navigate("/");
              }}
              className="[@media(hover:hover)]:hover:text-[var(--emerald-deep)]"
            >
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-[var(--emerald-deep)]">
            {name}
          </li>
        </ol>
      </nav>
      <SplitHeading
        as="h1"
        text={title}
        className="mt-6 font-display text-[var(--emerald-deep)] font-light leading-[1.03] text-[clamp(2.4rem,6vw,5rem)]"
      />
      {titleItalic && (
        <SplitHeading
          text={titleItalic}
          delay={0.12}
          className="font-display italic text-[var(--emerald-deep)] font-light leading-[1.03] text-[clamp(2.4rem,6vw,5rem)]"
        />
      )}
      <p className="mt-6 max-w-2xl text-charcoal/70 text-lg leading-relaxed">{lede}</p>
    </div>
  );
}

/** Label / value rows used for business details and contact facts. */
function DetailList({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="border-t border-charcoal/15 text-[0.9375rem]">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5 border-b border-charcoal/15"
        >
          <dt className="text-charcoal/55">{k}</dt>
          <dd className="text-charcoal">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ─────────── About page ─────────── */
export function AboutPage() {
  const yearsInBusiness = new Date().getFullYear() - FOUNDED_YEAR;
  return (
    <section data-bg="light" className="relative bg-cloud pt-36 md:pt-44 pb-24 md:pb-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        <PageIntro
          name="About us"
          title={`Making garments in Jaipur`}
          titleItalic={`since ${FOUNDED_YEAR}.`}
          lede="TajAttire is a wholesale manufacturer of kurtis, gowns and contemporary tops, supplying boutiques, retail stores and resellers across India."
        />
        <div className="mt-14 md:mt-20 grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-24 items-start">
          <div className="space-y-12 max-w-2xl">
            {[
              [
                "What we do",
                `We design and manufacture kurtis, gowns and contemporary tops for retailers. Catalogue styles start at ${terms.defaultCategory.moqNumber} pieces per style, so a single store can stock a full range without carrying a warehouse of stock. If you want something of your own, we also make private-label and custom ranges from ${terms.custom.moqNumber} pieces per design.`,
                "Our design team keeps more than " +
                  terms.designCount +
                  " designs ready to ship, updated season by season.",
              ],
              [
                "Why Jaipur",
                "Jaipur has been a centre for printed and embroidered textiles for generations. Fabric, printing, embroidery, finishing and packing suppliers all sit within a short distance, which keeps our lead times short and our prices fair.",
                `Catalogue orders dispatch in ${terms.defaultCategory.leadTime}.`,
              ],
              [
                "How we work with you",
                `We quote per order, confirm quantities and dates before you pay anything, and send a GST invoice with every dispatch. Payment is ${terms.payment}. Every dispatch is quality-checked twice, and defective pieces are replaced in your next order.`,
                `Ships with ${terms.couriers} to ${terms.states} states.`,
              ],
            ].map(([h, p, note], i) => (
              <motion.div key={h} {...reveal(i)}>
                <h2 className="font-display text-[var(--emerald-deep)] text-3xl md:text-4xl">
                  {h}
                </h2>
                <p className="mt-4 text-charcoal/75 leading-relaxed">{p}</p>
                <p className="mt-3 text-[var(--emerald-deep)] text-sm border-l-2 border-[var(--gold)] pl-4">
                  {note}
                </p>
              </motion.div>
            ))}
            <PillRow>
              <Pill to="/wholesale" variant="primary">
                Wholesale terms
              </Pill>
              <Pill to="/craft" variant="secondary-dark">
                How it is made
              </Pill>
            </PillRow>
          </div>

          <aside aria-label="Business details" className="lg:sticky lg:top-28">
            <h2 className="font-display text-[var(--emerald-deep)] text-2xl mb-4">
              Business details
            </h2>
            <DetailList
              rows={[
                ["Trading name", BRAND],
                ["Making garments", `Since ${FOUNDED_YEAR} (${yearsInBusiness}+ years)`],
                ["Location", CITY],
                ["Minimum order", `${terms.defaultCategory.moq} per style`],
                ["Wholesale from", terms.startingPrice],
                [
                  "GSTIN",
                  <span key="g" className="tabular-nums">
                    {GSTIN}
                  </span>,
                ],
                ["Replies", terms.responseTime],
              ]}
            />
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ─────────── Factory visit page ─────────── */
export function FactoryVisitPage() {
  const sees = [
    ["The range", "Browse current catalogue styles and fabrics in person, not on a screen."],
    ["The floor", "Walk the production floor and meet the team that makes your order."],
    ["The checks", "See how every dispatch is inspected twice before it is packed."],
    ["The conversation", "Talk through custom and private-label work, quantities and dates."],
  ];
  return (
    <section data-bg="light" className="relative bg-cloud pt-36 md:pt-44 pb-24 md:pb-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        <PageIntro
          name="Factory visit"
          title="Visit our unit"
          titleItalic="in Jaipur."
          lede="The best way to judge a manufacturer is to see the work. Buyers are welcome by appointment, Monday to Saturday."
        />
        <div className="mt-14 md:mt-20 grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-24 items-start">
          <div>
            <h2 className="font-display text-[var(--emerald-deep)] text-3xl md:text-4xl">
              What you will see
            </h2>
            <ol className="mt-6 border-y border-charcoal/15 divide-y divide-charcoal/15">
              {sees.map(([t, d], i) => (
                <motion.li key={t} {...reveal(i)} className="py-5 flex gap-5">
                  <span className="font-display text-[var(--gold)] text-3xl tabular-nums leading-none pt-0.5">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-display text-[var(--emerald-deep)] text-xl">
                      {t}
                    </span>
                    <span className="block text-charcoal/70 mt-1 leading-relaxed">{d}</span>
                  </span>
                </motion.li>
              ))}
            </ol>
            <p className="mt-8 text-charcoal/70 max-w-xl leading-relaxed">
              Tell us the date you have in mind, how many people are coming and what you would like
              to see. We confirm the time and share the exact address on WhatsApp.
            </p>
          </div>
          <aside
            aria-label="Visit details"
            className="rounded-xl border border-charcoal/10 bg-white p-6 md:p-8"
          >
            <h2 className="font-display text-[var(--emerald-deep)] text-2xl mb-4">Book a visit</h2>
            <DetailList
              rows={[
                ["When", "Monday to Saturday, by appointment"],
                ["Where", CITY],
                ["Cost", "Free"],
                ["Reply", terms.responseTime],
              ]}
            />
            <div className="mt-6 grid gap-3">
              <Pill
                href={waLink("Hi TajAttire! I'd like to book a visit to your Jaipur unit.")}
                variant="wa"
                icon={<IconWhatsApp size={16} />}
              >
                Book on WhatsApp
              </Pill>
              <Pill href={telLink} variant="secondary-dark" icon={<IconPhone size={16} />}>
                Call {PHONE_DISPLAY}
              </Pill>
              <Pill
                href={mailLink(
                  "Factory visit request",
                  "Hi TajAttire,\n\nI'd like to visit your unit.\n\nPreferred date:\nNumber of people:\nBusiness:\n",
                )}
                variant="secondary-dark"
                icon={<IconMail size={16} />}
              >
                {EMAIL}
              </Pill>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ─────────── Production stages (Our craft page) ─────────── */
const STAGES = [
  {
    t: "Design and sampling",
    d: "We finalise the style, fabric and colours with you. For custom work you approve a sample before any bulk production starts.",
  },
  {
    t: "Fabric and cutting",
    d: "Fabric is checked on arrival, then cut to pattern so every piece in your order matches in size and fall.",
  },
  {
    t: "Stitching",
    d: "Skilled stitchers, not just machines, assemble each garment against the approved sample.",
  },
  {
    t: "Finishing and pressing",
    d: "Loose threads are trimmed, garments are pressed and finishing details such as buttons, labels and tags are completed.",
  },
  {
    t: "Quality check, twice",
    d: "Every dispatch is inspected before packing and again at the carton. Defective pieces are replaced in your next order.",
  },
  {
    t: "Packing and dispatch",
    d: `Garments are tagged, packed and sent with ${terms.couriers}. You receive a GST invoice and tracking details.`,
  },
];

export function ProductionStages() {
  return (
    <section data-bg="light" className="relative bg-[#F1EEE6] py-24 md:py-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24">
        <div className="lg:sticky lg:top-28 self-start">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--emerald-deep)] mb-5">
            Inside the unit
          </p>
          <SplitHeading
            text="Six stages from"
            className="font-display text-[var(--emerald-deep)] font-light leading-[1.05] text-[clamp(2.1rem,5vw,4rem)]"
          />
          <SplitHeading
            text="sample to carton."
            delay={0.12}
            className="font-display italic text-[var(--emerald-deep)] font-light leading-[1.05] text-[clamp(2.1rem,5vw,4rem)]"
          />
          <p className="mt-6 text-charcoal/65 leading-relaxed max-w-sm">
            Catalogue orders move through the unit in {terms.defaultCategory.leadTime}; custom
            orders take {terms.custom.leadTime}.
          </p>
          <div className="mt-8">
            <PillRow>
              <Pill to="/factory-visit" variant="secondary-dark">
                See it in person
              </Pill>
            </PillRow>
          </div>
        </div>
        <ol className="border-t border-charcoal/15">
          {STAGES.map((s, i) => (
            <motion.li
              key={s.t}
              {...reveal(i * 0.4)}
              className="grid grid-cols-[3rem_1fr] md:grid-cols-[4rem_1fr] gap-x-3 py-6 border-b border-charcoal/15"
            >
              <span className="font-display text-[var(--gold)] text-3xl md:text-4xl tabular-nums leading-none pt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[var(--emerald-deep)] text-2xl">{s.t}</h3>
                <p className="mt-2 text-charcoal/70 leading-relaxed max-w-xl">{s.d}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
