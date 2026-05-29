import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Heart, Compass, Award, Users } from "lucide-react";
import aboutAerial from "@/assets/about-aerial.jpg";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { AnimatedCounter } from "@/components/site/AnimatedCounter";
import { CTABand } from "@/components/site/CTABand";
const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: [
      { title: "About Us \u2014 Meridian University" },
      {
        name: "description",
        content:
          "Discover Meridian University's legacy of academic excellence, our vision and mission, founding values, and the milestones that made us a globally trusted institution.",
      },
      { property: "og:title", content: "About Us \u2014 Meridian University" },
      { property: "og:description", content: "Our legacy, vision, mission and values." },
      { property: "og:url", content: "/about-us" },
      { property: "og:image", content: aboutAerial },
    ],
    links: [{ rel: "canonical", href: "/about-us" }],
  }),
  component: AboutPage,
});
const values = [
  {
    icon: Compass,
    title: "Integrity",
    desc: "We uphold the highest standards of honesty and ethics in all we do.",
  },
  {
    icon: Heart,
    title: "Inclusion",
    desc: "A diverse, welcoming community where every voice matters.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "An uncompromising pursuit of quality in teaching and research.",
  },
  {
    icon: Users,
    title: "Impact",
    desc: "Knowledge in service of society, industry and the planet.",
  },
];
const timeline = [
  {
    year: "1962",
    title: "Founded",
    desc: "Established with a vision to democratize world-class education.",
  },
  {
    year: "1988",
    title: "Research Charter",
    desc: "Recognized as a research-intensive institution.",
  },
  {
    year: "2005",
    title: "Global Campus",
    desc: "International partnerships across 30+ countries.",
  },
  { year: "2024", title: "Top Rankings", desc: "Ranked among the world's leading universities." },
];
function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About Meridian"
        title="Six decades of shaping brilliant minds"
        subtitle="A legacy of academic excellence, innovation and trust — built by visionaries, sustained by community, and committed to the future."
        image={aboutAerial}
        crumbs={[{ label: "About Us" }]}
      />

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Our Story"
            title="An institution built on purpose and possibility"
          />
          <Reveal>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Since 1962, Meridian University has been a place where ambition meets opportunity.
              What began as a bold experiment in accessible, high-quality education has grown into a
              globally ranked institution spanning sciences, engineering, business, and the arts.
              Today, more than 25,000 students from 65+ countries call Meridian home — united by
              curiosity and a drive to make a difference.
            </p>
          </Reveal>
        </div>
        <Stagger className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border lg:grid-cols-4">
          {[
            { n: 1962, s: "", l: "Founded" },
            { n: 25, s: "K+", l: "Students" },
            { n: 1800, s: "+", l: "Faculty" },
            { n: 180, s: "K+", l: "Alumni worldwide" },
          ].map((x) => (
            <StaggerItem key={x.l} className="bg-card px-6 py-8 text-center">
              <p className="font-display text-4xl font-semibold text-foreground">
                <AnimatedCounter to={x.n} suffix={x.s} />
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{x.l}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Vision & Mission */}
      <section className="bg-gradient-soft py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="card-hover h-full rounded-3xl bg-gradient-navy p-10 text-navy-foreground shadow-elev">
              <Eye className="h-10 w-10 text-gold" />
              <h3 className="mt-6 text-2xl font-semibold">Our Vision</h3>
              <p className="mt-4 leading-relaxed text-white/75">
                To be a globally pre-eminent university — advancing knowledge, nurturing leaders,
                and creating solutions that transform lives and societies.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card-hover h-full rounded-3xl border border-border bg-card p-10 shadow-soft">
              <Target className="h-10 w-10 text-gold" />
              <h3 className="mt-6 text-2xl font-semibold text-foreground">Our Mission</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                To deliver transformative education and pioneering research in an inclusive
                environment, empowering students to lead with integrity, creativity and purpose.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="What We Stand For"
          title="The values that guide everything we do"
          align="center"
        />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <StaggerItem key={v.title}>
              <div className="card-hover h-full rounded-3xl border border-border bg-card p-7 text-center shadow-sm">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Timeline */}
      <section className="bg-gradient-soft py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Our Journey"
            title="Milestones across the decades"
            align="center"
          />
          <div className="mt-14 space-y-8">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.05}>
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-gold font-display text-sm font-bold text-gold-foreground shadow-gold">
                      {t.year}
                    </span>
                    {i < timeline.length - 1 && <span className="mt-2 w-px flex-1 bg-border" />}
                  </div>
                  <div className="pb-2">
                    <h3 className="text-xl font-semibold text-foreground">{t.title}</h3>
                    <p className="mt-1.5 text-muted-foreground">{t.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Become part of our story" />
    </div>
  );
}
export { Route };
