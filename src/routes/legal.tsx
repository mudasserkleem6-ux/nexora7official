import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageHero } from "@/components/site/PageHero";
import { container } from "@/components/site/ui";
import { brand, terms } from "@/content/site";
import { Related } from "@/components/site/Related";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/legal")({
  head: () =>
    seo(
      "NEXORA7 Legal — Terms of Use and Privacy Policy",
      "The NEXORA7 Terms of Use and the Privacy Policy for this website, including what the contact form collects and how it is used.",
    ),
  component: LegalPage,
});

function Clause({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-border py-9 sm:grid-cols-[4rem_minmax(0,1fr)]">
      <span className="label-mono pt-2 text-muted-foreground">{number}</span>
      <div>
        <h3 className="display text-3xl">{title}</h3>
        <div className="mt-4 max-w-2xl space-y-3 leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}

function Dashes({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function LegalPage() {
  const mail = (
    <a href={`mailto:${brand.email}`} className="link-line break-all text-foreground">
      {brand.email}
    </a>
  );

  return (
    <>
      <PageHero
        index="08"
        label="Legal"
        title={["Terms of Use &", "Privacy Policy."]}
        lede="By accessing and using NEXORA7 services, you agree to be bound by these terms and conditions."
      />

      <div className={`${container} grid gap-12 py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20 lg:py-20`}>
        <nav aria-label="Legal documents" className="flex gap-6 lg:sticky lg:top-28 lg:flex-col lg:gap-2 lg:self-start">
          <a href="#terms" className="link-line w-fit py-1.5 text-sm text-muted-foreground hover:text-foreground">
            Terms of Use
          </a>
          <a href="#privacy" className="link-line w-fit py-1.5 text-sm text-muted-foreground hover:text-foreground">
            Privacy Policy
          </a>
        </nav>

        <div className="min-w-0">
          <section id="terms" aria-labelledby="terms-title" className="scroll-mt-28">
            <h2 id="terms-title" className="display text-5xl sm:text-6xl">
              Terms of Use
            </h2>
            <div className="mt-10">
              {terms.map((clause, i) => (
                <Clause key={clause.title} number={`0${i + 1}`} title={clause.title}>
                  <p>{clause.intro}</p>
                  {clause.points.length > 0 && <Dashes items={clause.points} />}
                  {clause.title.startsWith("Terms Updates") && <p>Email support: {mail}</p>}
                </Clause>
              ))}
            </div>
          </section>

          <section id="privacy" aria-labelledby="privacy-title" className="mt-20 scroll-mt-28">
            <h2 id="privacy-title" className="display text-5xl sm:text-6xl">
              Privacy Policy
            </h2>
            <p className="label-mono mt-5 text-muted-foreground">Last updated 12 December 2026</p>
            <div className="mt-10">
              <Clause number="01" title="What this policy covers">
                <p>
                  This policy describes how this website handles information. It does not describe the NEXORA7 software
                  itself; the note included with the download explains how its two editions treat your login.
                </p>
              </Clause>
              <Clause number="02" title="Information you give us">
                <p>
                  The only personal information this website asks for is what you type into the Contact &amp; Feedback
                  form:
                </p>
                <Dashes items={["Full name", "Email address", "Subject and category", "Your message"]} />
                <p>There are no user accounts on this website, and nothing is collected when you simply browse it.</p>
              </Clause>
              <Clause number="03" title="How we use it">
                <p>
                  Your message is saved in the website’s private database and a copy is emailed to the NEXORA7 team so we
                  can read it and reply. We do not sell it, share it for advertising or add you to a mailing list.
                </p>
              </Clause>
              <Clause number="04" title="Cookies and tracking">
                <p>This website does not set advertising or tracking cookies of its own and shows no ads.</p>
              </Clause>
              <Clause number="05" title="Services this website relies on">
                <p>Like every website, ours is delivered with the help of other services, which receive your IP address and browser details when your browser contacts them:</p>
                <Dashes
                  items={[
                    "Our hosting provider, which serves the pages, images and videos and stores contact messages.",
                    "Google Fonts, which serves the typefaces.",
                    "Netlify, which serves the PC download file from nexora7official.netlify.app.",
                  ]}
                />
                <p>Links to WhatsApp and TikTok take you to those services, which follow their own privacy policies.</p>
              </Clause>
              <Clause number="06" title="Your choices">
                <p>
                  You can ask to see or delete a message you sent us at any time by writing to {mail}. You can also
                  contact us by email instead of using the form.
                </p>
              </Clause>
              <Clause number="07" title="Changes and contact">
                <p>
                  If our practices change, this page will be updated and the date above will change. Questions about
                  privacy can be sent to {mail} or through the{" "}
                  <Link to="/contact" className="link-line text-foreground">
                    Contact &amp; Feedback
                  </Link>{" "}
                  page.
                </p>
              </Clause>
            </div>
          </section>
        </div>
      </div>
      <Related paths={["/contact", "/help", "/about"]} />
    </>
  );
}
