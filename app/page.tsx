import Image from "next/image";
import clsx from "clsx";
import {
  ArrowUpRight,
  BadgeCheck,
  Compass,
  Globe2,
  Headphones,
  KeyRound,
  Mail,
  MapPinned,
  Phone,
  Plane,
  Quote,
  Route,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/Header";
import { InquiryForm } from "@/components/InquiryForm";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  destinations,
  experiences,
  features,
  residences,
  stories,
  testimonials,
  type Destination,
  type Feature,
  type Residence,
  type Story,
} from "@/lib/content";

const featureIcons: Record<Feature["icon"], LucideIcon> = {
  concierge: Headphones,
  network: Globe2,
  itinerary: Route,
  access: KeyRound,
  logistics: Plane,
};

const destinationSizeClasses: Record<Destination["size"], string> = {
  wide: "md:col-span-2",
  tall: "md:row-span-2",
  standard: "",
};

function FramedImage({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={clsx("image-frame relative", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 50vw, 92vw"
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}

function DestinationCard({
  destination,
  index,
}: {
  destination: Destination;
  index: number;
}) {
  return (
    <Reveal
      delay={index * 80}
      className={clsx(
        "group relative min-h-[23rem] overflow-hidden bg-ink text-ivory md:min-h-0",
        destinationSizeClasses[destination.size],
      )}
    >
      <Image
        src={destination.image}
        alt={`${destination.name} editorial travel artwork`}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 92vw"
        className="object-cover transition duration-1000 ease-out group-hover:scale-[1.045]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/28 to-transparent" />
      <div className="absolute inset-0 border border-ivory/12 transition group-hover:border-champagne/55" />
      <div className="absolute left-5 top-5 border border-ivory/20 bg-ink/22 px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.24em] backdrop-blur">
        {destination.region}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <h3 className="font-serif text-4xl font-medium leading-none md:text-5xl">
          {destination.name}
        </h3>
        <p className="mt-4 max-w-md text-sm leading-6 text-ivory/76">
          {destination.descriptor}
        </p>
      </div>
    </Reveal>
  );
}

function ResidenceCard({ residence, index }: { residence: Residence; index: number }) {
  return (
    <Reveal delay={index * 90}>
      <article className="group h-full border border-ink/10 bg-ivory transition duration-500 hover:-translate-y-1 hover:border-gilt/40 hover:shadow-soft-gold">
        <FramedImage
          src={residence.image}
          alt={`${residence.title} in ${residence.location}`}
          className="h-80 border-b border-ink/10"
        />
        <div className="p-6 md:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-gilt">
            {residence.location}
          </p>
          <h3 className="mt-4 font-serif text-4xl font-medium leading-none text-ink">
            {residence.title}
          </h3>
          <p className="mt-5 text-sm leading-7 text-ink-soft/70">{residence.description}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {residence.tags.map((tag) => (
              <span
                key={tag}
                className="border border-ink/12 px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-ink-soft/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function StoryCard({ story, large = false }: { story: Story; large?: boolean }) {
  return (
    <article
      className={clsx(
        "group grid gap-5 border-t border-ink/12 pt-5",
        large ? "lg:grid-rows-[auto_1fr]" : "sm:grid-cols-[0.82fr_1fr] lg:grid-cols-1",
      )}
    >
      <FramedImage
        src={story.image}
        alt={`${story.title} cover artwork`}
        className={clsx(large ? "h-[28rem] md:h-[34rem]" : "h-64 sm:h-full lg:h-64")}
      />
      <div className="pb-4">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-gilt">
          {story.category}
        </p>
        <h3
          className={clsx(
            "mt-4 font-serif font-medium leading-[1.02] text-ink transition group-hover:text-gilt",
            large ? "text-5xl md:text-6xl" : "text-3xl md:text-4xl",
          )}
        >
          {story.title}
        </h3>
        <p className="mt-4 max-w-xl text-sm leading-7 text-ink-soft/68">{story.excerpt}</p>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section
          id="top"
          className="relative min-h-[94svh] overflow-hidden bg-ink text-ivory"
          aria-label="Aurelia Private Journeys hero"
        >
          <Image
            src="/images/hero-coast.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(216,193,149,0.24),transparent_30rem),linear-gradient(90deg,rgba(24,22,20,0.96)_0%,rgba(24,22,20,0.78)_45%,rgba(24,22,20,0.52)_100%)]" />
          <div className="grain-overlay absolute inset-0" />

          <div className="relative mx-auto grid min-h-[94svh] max-w-8xl items-center gap-12 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:pt-28">
            <Reveal className="max-w-3xl">
              <p className="mb-6 text-xs font-bold uppercase tracking-[0.38em] text-champagne">
                AURELIA PRIVATE JOURNEYS
              </p>
              <h1 className="font-serif text-[clamp(4rem,10vw,8.8rem)] font-medium leading-[0.84] tracking-normal text-balance">
                Private journeys, composed with cinematic discretion.
              </h1>
              <p className="mt-8 max-w-xl text-base leading-8 text-ivory/72 md:text-lg">
                Bespoke travel for rare access, design-led residences, and a level of service
                calibrated to people who value privacy as much as wonder.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#inquiry"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-ivory px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ink transition hover:bg-champagne"
                >
                  Plan Your Journey
                  <ArrowUpRight
                    size={17}
                    className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#destinations"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-ivory/22 px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ivory transition hover:border-champagne hover:bg-ivory/8"
                >
                  Explore Destinations
                </a>
              </div>
              <div className="mt-10 flex flex-col gap-3 border-l border-champagne/45 pl-5 text-sm leading-6 text-ivory/66 sm:flex-row sm:items-center sm:gap-5 sm:border-l-0 sm:pl-0">
                <span>Private itineraries across 40+ countries</span>
                <span className="hidden h-px w-10 bg-champagne/45 sm:block" />
                <span>Residences, access, aviation, and concierge</span>
              </div>
            </Reveal>

            <div className="relative h-[34rem] sm:h-[42rem] lg:h-[46rem]" aria-hidden="true">
              <div className="absolute right-0 top-2 h-[62%] w-[72%] animate-slow-float border border-ivory/16 p-2 shadow-deep-panel">
                <FramedImage
                  src="/images/hero-interior.jpg"
                  alt=""
                  priority
                  className="h-full"
                />
              </div>
              <div className="absolute left-0 top-[18%] h-[58%] w-[58%] border border-ivory/16 bg-ink p-2 shadow-deep-panel">
                <FramedImage src="/images/hero-coast.jpg" alt="" priority className="h-full" />
              </div>
              <div className="absolute bottom-0 right-[8%] h-[31%] w-[46%] border border-ivory/16 bg-ink p-2 shadow-deep-panel">
                <FramedImage src="/images/hero-route.jpg" alt="" priority className="h-full" />
              </div>
              <div className="absolute bottom-[18%] left-[54%] hidden w-44 border border-champagne/35 bg-ink/72 p-5 text-xs leading-6 text-ivory/74 backdrop-blur md:block">
                <span className="mb-3 block font-serif text-4xl leading-none text-champagne">
                  72h
                </span>
                to secure a private house, guide team, and arrival plan for select journeys.
              </div>
            </div>
          </div>
        </section>

        <section id="destinations" className="px-5 py-24 sm:px-8 md:py-32 lg:px-10">
          <div className="mx-auto max-w-8xl">
            <div className="grid gap-10 lg:grid-cols-[0.92fr_1fr] lg:items-end">
              <Reveal>
                <SectionHeading
                  eyebrow="Featured Destinations"
                  title="A curated world, edited with restraint."
                >
                  Six signatures from a wider private atlas, each shaped by light, architecture,
                  season, and the rare people who can open the right doors.
                </SectionHeading>
              </Reveal>
              <Reveal delay={120} className="lg:justify-self-end">
                <p className="max-w-md border-t border-ink/14 pt-6 text-sm leading-7 text-ink-soft/68 lg:text-right">
                  Destination design begins with a conversation, then becomes a precise composition
                  of residence, access, timing, and pace.
                </p>
              </Reveal>
            </div>

            <div className="mt-14 grid gap-4 md:auto-rows-[21rem] md:grid-cols-3 lg:gap-5">
              {destinations.map((destination, index) => (
                <DestinationCard
                  key={destination.name}
                  destination={destination}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="experiences" className="bg-ink px-5 py-24 text-ivory sm:px-8 md:py-32 lg:px-10">
          <div className="mx-auto max-w-8xl">
            <Reveal>
              <SectionHeading
                eyebrow="Signature Experiences"
                title="Designed around access, not itinerary templates."
                dark
              >
                Our private office composes each journey from expert hosts, rare spaces, and a
                tempo that lets the extraordinary feel unforced.
              </SectionHeading>
            </Reveal>

            <div className="mt-16 space-y-10 lg:space-y-14">
              {experiences.map((experience, index) => (
                <Reveal key={experience.title} delay={index * 90}>
                  <article className="grid gap-7 border-t border-ivory/12 pt-7 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div
                      className={clsx(
                        "lg:col-span-7",
                        index % 2 === 1 && "lg:order-2",
                      )}
                    >
                      <FramedImage
                        src={experience.image}
                        alt={`${experience.title} artwork`}
                        className="h-[24rem] border border-ivory/12 md:h-[31rem]"
                      />
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-champagne">
                        {experience.eyebrow}
                      </p>
                      <h3 className="mt-5 font-serif text-5xl font-medium leading-none text-ivory md:text-7xl">
                        {experience.title}
                      </h3>
                      <p className="mt-6 max-w-lg text-base leading-8 text-ivory/68">
                        {experience.description}
                      </p>
                      <a
                        href="#inquiry"
                        className="group mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-champagne"
                      >
                        Begin with this experience
                        <ArrowUpRight
                          size={16}
                          className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="why-aurelia" className="bg-bone px-5 py-24 sm:px-8 md:py-32 lg:px-10">
          <div className="mx-auto grid max-w-8xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Why Aurelia"
                  title="The infrastructure of a global office, expressed quietly."
                >
                  Luxury is not a louder room. It is the feeling that everything essential has
                  already been understood.
                </SectionHeading>
                <div className="mt-10 grid max-w-md grid-cols-2 gap-4 border-y border-ink/12 py-6">
                  <div>
                    <p className="font-serif text-5xl leading-none text-ink">40+</p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-ink/54">
                      Countries
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-5xl leading-none text-ink">365</p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-ink/54">
                      Day Office
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4 md:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = featureIcons[feature.icon];
                return (
                  <Reveal key={feature.title} delay={index * 70}>
                    <article className="group h-full border border-ink/10 bg-ivory/58 p-7 transition duration-500 hover:border-gilt/42 hover:bg-ivory">
                      <div className="mb-8 grid size-12 place-items-center border border-gilt/40 text-gilt transition group-hover:bg-gilt group-hover:text-ivory">
                        <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-3xl font-medium leading-none text-ink">
                        {feature.title}
                      </h3>
                      <p className="mt-5 text-sm leading-7 text-ink-soft/68">
                        {feature.description}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="residences" className="px-5 py-24 sm:px-8 md:py-32 lg:px-10">
          <div className="mx-auto max-w-8xl">
            <Reveal>
              <SectionHeading
                eyebrow="Residences & Stays"
                title="Private houses with a sense of place."
              >
                Every residence is chosen for service intelligence, architectural character, and
                the way it lets a destination unfold from a more private vantage point.
              </SectionHeading>
            </Reveal>
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {residences.map((residence, index) => (
                <ResidenceCard key={residence.title} residence={residence} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="journal" className="bg-[#f1e8d9] px-5 py-24 sm:px-8 md:py-32 lg:px-10">
          <div className="mx-auto max-w-8xl">
            <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <Reveal>
                <SectionHeading eyebrow="Journal" title="Notes from the private atlas." />
              </Reveal>
              <Reveal delay={100}>
                <a
                  href="#inquiry"
                  className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-ink"
                >
                  Request the latest brief
                  <ArrowUpRight
                    size={16}
                    className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            </div>

            <div className="grid gap-9 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <StoryCard story={stories[0]} large />
              </Reveal>
              <div className="grid gap-9 lg:col-span-5">
                {stories.slice(1).map((story, index) => (
                  <Reveal key={story.title} delay={index * 90}>
                    <StoryCard story={story} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-ink px-5 py-24 text-ivory sm:px-8 md:py-32 lg:px-10">
          <div className="mx-auto max-w-8xl">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-champagne">
                  Client Notes
                </p>
                <h2 className="font-serif text-4xl font-medium leading-none text-ivory md:text-6xl">
                  Confidence, carried quietly.
                </h2>
              </div>
            </Reveal>
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Reveal key={testimonial.attribution} delay={index * 90}>
                  <blockquote className="h-full border border-ivory/12 p-7">
                    <Quote
                      size={27}
                      strokeWidth={1.4}
                      className="mb-10 text-champagne"
                      aria-hidden="true"
                    />
                    <p className="font-serif text-3xl leading-[1.12] text-ivory/90">
                      “{testimonial.quote}”
                    </p>
                    <footer className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-ivory/48">
                      {testimonial.attribution}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="inquiry" className="bg-bone px-5 py-24 sm:px-8 md:py-32 lg:px-10">
          <div className="mx-auto grid max-w-8xl gap-12 border border-ink/10 bg-ivory p-6 shadow-soft-gold md:p-10 lg:grid-cols-12 lg:p-12">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-gilt">
                    Private Planning
                  </p>
                  <h2 className="font-serif text-5xl font-medium leading-none text-ink md:text-7xl">
                    Begin with a private consultation.
                  </h2>
                  <p className="mt-7 max-w-md text-base leading-8 text-ink-soft/70">
                    Tell us where your curiosity is pointing. A senior travel director will shape
                    the first point of view, then refine it with you in confidence.
                  </p>
                </div>
                <div className="mt-10 grid gap-4 border-t border-ink/12 pt-6 text-sm leading-7 text-ink-soft/70">
                  <div className="flex items-center gap-3">
                    <BadgeCheck size={18} className="text-gilt" aria-hidden="true" />
                    No public packages or open inventory
                  </div>
                  <div className="flex items-center gap-3">
                    <Compass size={18} className="text-gilt" aria-hidden="true" />
                    Initial concepts prepared by a senior director
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPinned size={18} className="text-gilt" aria-hidden="true" />
                    Residence, access, and logistics handled together
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-7">
              <InquiryForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-ink px-5 py-14 text-ivory sm:px-8 lg:px-10">
        <div className="mx-auto max-w-8xl">
          <div className="grid gap-10 border-b border-ivory/12 pb-12 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
            <div>
              <a href="#top" className="inline-flex items-center gap-4">
                <span className="grid size-11 place-items-center border border-ivory/35 font-serif text-2xl">
                  A
                </span>
                <span>
                  <span className="block font-serif text-2xl font-semibold tracking-[0.18em]">
                    AURELIA
                  </span>
                  <span className="mt-1 block text-[0.62rem] font-bold uppercase tracking-[0.42em] text-ivory/62">
                    Private Journeys
                  </span>
                </span>
              </a>
              <p className="mt-7 max-w-md text-sm leading-7 text-ivory/58">
                Bespoke luxury travel for rare access, design-led residences, and calm global
                logistics.
              </p>
            </div>

            <nav className="grid grid-cols-2 gap-3 text-sm text-ivory/68" aria-label="Footer">
              {[
                ["Destinations", "#destinations"],
                ["Experiences", "#experiences"],
                ["Residences", "#residences"],
                ["About", "#why-aurelia"],
                ["Journal", "#journal"],
                ["Inquiry", "#inquiry"],
              ].map(([item, href]) => (
                <a key={item} href={href} className="transition hover:text-champagne">
                  {item}
                </a>
              ))}
            </nav>

            <div className="space-y-4 text-sm text-ivory/68">
              <a
                href="mailto:concierge@aureliaprivatejourneys.com"
                className="flex items-center gap-3 transition hover:text-champagne"
              >
                <Mail size={16} aria-hidden="true" />
                concierge@aureliaprivatejourneys.com
              </a>
              <a
                href="tel:+442045260908"
                className="flex items-center gap-3 transition hover:text-champagne"
              >
                <Phone size={16} aria-hidden="true" />
                +44 20 4526 0908
              </a>
              <div className="flex gap-3 pt-3">
                <a
                  href="https://www.instagram.com/"
                  aria-label="Instagram"
                  className="grid size-10 place-items-center border border-ivory/14 text-[0.65rem] font-bold tracking-[0.18em] transition hover:border-champagne hover:text-champagne"
                >
                  <span aria-hidden="true">IG</span>
                </a>
                <a
                  href="https://www.linkedin.com/"
                  aria-label="LinkedIn"
                  className="grid size-10 place-items-center border border-ivory/14 text-[0.65rem] font-bold tracking-[0.18em] transition hover:border-champagne hover:text-champagne"
                >
                  <span aria-hidden="true">IN</span>
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-7 text-xs text-ivory/42 md:flex-row md:items-center md:justify-between">
            <p>© 2026 AURELIA PRIVATE JOURNEYS. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="#top" className="transition hover:text-champagne">
                Privacy
              </a>
              <a href="#top" className="transition hover:text-champagne">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
