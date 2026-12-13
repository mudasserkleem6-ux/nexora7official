import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionLabel } from "@/components/site/PageHero";
import { Reveal, RevealText } from "@/components/site/Reveal";
import { Tilt } from "@/components/site/Tilt";
import { btnGhost, container, sectionY } from "@/components/site/ui";
import { brand, team, vision } from "@/content/site";
import { Related } from "@/components/site/Related";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo(
      "About NEXORA7 — The Story of The Nexorians",
      "The story, vision and mission of NEXORA7, the meaning of the name, and The Nexorians who build it: Muhammad Mudasser Kleem and Muhammad Hamza Najam.",
    ),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        index="05"
        label="About"
        title={["NEXORA7, built by two.", "Made for everyone."]}
        lede="NEXORA7 is your all-in-one digital command center, created by Hamza and Mudasser, The Nexorians."
      />

      <section className={sectionY}>
        <div className={`${container} grid gap-12 lg:grid-cols-[1fr_2fr]`}>
          <SectionLabel index="01">Our story</SectionLabel>
          <div>
            <RevealText
              lines={["Why switch between", "twenty apps?"]}
              className="display text-[clamp(2.25rem,5.5vw,4.5rem)]"
            />
            <Reveal className="mt-8 max-w-2xl">
              <p className="text-lg leading-relaxed text-muted-foreground">
                NEXORA7 was born from a simple idea: why switch between 20+ apps when everything you need can be in one
                beautiful place? So we started building that place, one feature at a time.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className={`${container} ${sectionY} grid gap-12 lg:grid-cols-[1fr_2fr]`}>
          <SectionLabel as="h2" index="02">Mission</SectionLabel>
          <Reveal>
            <p className="display max-w-3xl text-[clamp(1.75rem,3.6vw,3rem)] leading-[0.8]">
              We built NEXORA7 to simplify your digital life. No more juggling between tabs, apps or websites. Everything
              essential — search, news, sports, weather, AI tools, social platforms, games — flows together in one
              smooth, intuitive interface.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border">
        <div className={`${container} ${sectionY}`}>
          <SectionLabel as="h2" index="03">Vision of the Nexorians</SectionLabel>
          <ol className="mt-12 grid gap-x-16 md:grid-cols-2">
            {vision.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 0.08} className="border-t border-border py-8">
                <span className="label-mono text-muted-foreground">0{i + 1}</span>
                <h3 className="display mt-3 text-3xl">{item.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden border-t border-border">
        <div aria-hidden className="nebula absolute inset-0 -z-10 opacity-60" />
        <div className={`${container} ${sectionY}`}>
          <SectionLabel as="h2" index="04">The meaning behind NEXORA7</SectionLabel>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <Reveal className="border-t border-border pt-8">
              <p className="display text-[clamp(3.5rem,9vw,7rem)] leading-none">NEXORA</p>
              <p className="label-mono mt-6 text-primary">{brand.tagline}</p>
              <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                “NEXORA” means Next Level Aura — a better digital experience.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="border-t border-border pt-8">
              <p className="display text-[clamp(3.5rem,9vw,7rem)] leading-none text-primary">7</p>
              <p className="label-mono mt-6 text-primary">Excellence</p>
              <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                The number 7 represents excellence and relentless improvement, inspired by Cristiano Ronaldo’s legendary
                dedication to always being better.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className={`${container} ${sectionY}`}>
          <SectionLabel as="h2" index="05">Meet the Nexorians</SectionLabel>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {team.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.1}>
                <Tilt max={4}>
                  <article className="group flex h-full flex-col border border-border bg-card/60 p-8 transition-colors duration-500 hover:border-input sm:p-10">
                    <div className="flex items-start justify-between">
                      <span className="display text-7xl text-muted-foreground transition-colors duration-700 group-hover:text-primary">
                        {person.initials}
                      </span>
                      <span className="label-mono text-muted-foreground">Nexorian 0{i + 1}</span>
                    </div>
                    <h3 className="display mt-16 text-[clamp(2rem,3.6vw,2.75rem)]">{person.name}</h3>
                    <p className="label-mono mt-4 text-primary">{person.role}</p>
                    <p className="mt-5 leading-relaxed text-muted-foreground">{person.line}</p>
                  </article>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap gap-3">
            <Link to="/contact" className={btnGhost}>
              Write to the team
            </Link>
          </div>
        </div>
      </section>
      <Related paths={["/features", "/downloads", "/contact"]} />
    </>
  );
}
