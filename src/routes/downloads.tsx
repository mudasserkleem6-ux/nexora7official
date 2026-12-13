import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import type { ReactNode } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Tilt } from "@/components/site/Tilt";
import { btnDisabled, btnPrimary, container } from "@/components/site/ui";
import { brand, pcDownload } from "@/content/site";
import { Related } from "@/components/site/Related";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/downloads")({
  head: () => ({
    ...seo(
      "NEXORA7 Downloads — PC Version and Mobile Version",
      "Download the NEXORA7 PC version: v7.0, 109.5 MB, with Windows installers. The NEXORA7 mobile version is in development. Official launch: 1 January 2027.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "NEXORA7",
          softwareVersion: "7.0",
          operatingSystem: "Windows",
          applicationCategory: "UtilitiesApplication",
          downloadUrl: pcDownload.url,
          fileSize: "109.5MB",
          datePublished: brand.launchDate,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
    ],
  }),
  component: DownloadsPage,
});

function Spec({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[9.5rem_minmax(0,1fr)] gap-4 border-t border-border py-4 text-sm sm:grid-cols-[12rem_minmax(0,1fr)]">
      <dt className="label-mono pt-0.5 text-muted-foreground">{term}</dt>
      <dd className="leading-relaxed text-foreground">{children}</dd>
    </div>
  );
}

/** Drawn device outlines: a product preview that shows no invented screenshots. */
function LaptopPreview() {
  return (
    <div className="float-slow mx-auto w-full max-w-md px-7">
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-md border border-input bg-card">
        <div aria-hidden className="nebula absolute inset-0" />
        <img
          src={brand.mark}
          alt="NEXORA7 logo on a laptop outline, representing the PC version"
          width={256}
          height={256}
          className="absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2"
        />
        <span className="label-mono absolute bottom-4 left-4 text-muted-foreground">PC · {brand.version}</span>
      </div>
      <div className="mx-auto h-2.5 w-[112%] -translate-x-[5.4%] rounded-b-md border border-t-0 border-input bg-card" />
    </div>
  );
}

function PhonePreview() {
  return (
    <div className="float-slow mx-auto w-44">
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.4rem] border border-dashed border-input bg-card/60">
        <span aria-hidden className="absolute left-1/2 top-3 h-1 w-10 -translate-x-1/2 rounded-full bg-border" />
        <img
          src={brand.mark}
          alt="NEXORA7 logo on a phone outline, representing the mobile version in development"
          width={256}
          height={256}
          loading="lazy"
          className="absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 opacity-50"
        />
        <span className="label-mono absolute inset-x-0 bottom-5 text-center text-muted-foreground">In development</span>
      </div>
    </div>
  );
}

function DownloadsPage() {
  return (
    <>
      <PageHero
        index="04"
        label="Downloads"
        title={["Download NEXORA7", "for PC and mobile."]}
        lede={`NEXORA7 ${brand.version} officially launches on ${brand.launchLabel}. The PC edition can be downloaded below; the mobile edition is still being built.`}
      />

      <section aria-labelledby="pc-title" className="border-b border-border">
        <div className={`${container} grid gap-14 py-16 lg:grid-cols-2 lg:items-center lg:py-28`}>
          <Reveal>
            <Tilt max={6}>
              <LaptopPreview />
            </Tilt>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="label-mono text-primary">PC version</p>
            <h2 id="pc-title" className="display mt-4 text-[clamp(2.5rem,6vw,4.5rem)]">
              NEXORA7 PC version
            </h2>
            <dl className="mt-8 border-b border-border">
              <Spec term="Current version">Nexora7 {brand.version}</Spec>
              <Spec term="File size">
                {pcDownload.size} ({pcDownload.format})
              </Spec>
              <Spec term="Release">Official launch on {brand.launchLabel}</Spec>
              <Spec term="System requirements">
                A Windows PC (the installers are .msi files) and a tool that opens RAR archives, such as WinRAR or 7-Zip.
                Detailed hardware requirements have not been published yet.
              </Spec>
            </dl>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href={pcDownload.url} download={pcDownload.fileName} rel="noopener" className={btnPrimary}>
                <Download className="size-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
                Download for PC
              </a>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {pcDownload.fileName} · {pcDownload.size}
                <br />
                Served from nexora7official.netlify.app
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="contents-title" className="border-b border-border">
        <div className={`${container} grid gap-10 py-16 lg:grid-cols-[1fr_2fr] lg:py-20`}>
          <div>
            <p className="label-mono text-muted-foreground">Inside the archive</p>
            <h2 id="contents-title" className="display mt-4 text-4xl">
              Two editions, one download.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              The two editions exist to keep your PC data and your web data separate and private.{" "}
              <Link to="/help" search={{ q: "edition" }} className="link-line text-foreground">
                Read the installation guide
              </Link>
              .
            </p>
          </div>
          <ul>
            {pcDownload.contents.map((file) => (
              <Reveal as="li" key={file.name} className="grid gap-2 border-t border-border py-6 sm:grid-cols-[minmax(0,1.1fr)_5rem_minmax(0,1.6fr)] sm:gap-8">
                <span className="break-all font-mono text-sm text-foreground">{file.name}</span>
                <span className="label-mono pt-0.5 text-muted-foreground">{file.size}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{file.note}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mobile-title">
        <div className={`${container} grid gap-14 py-16 lg:grid-cols-2 lg:items-center lg:py-28`}>
          <Reveal className="lg:order-2">
            <PhonePreview />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="label-mono text-muted-foreground">Mobile version</p>
            <h2 id="mobile-title" className="display mt-4 text-[clamp(2.5rem,6vw,4.5rem)]">
              NEXORA7 Mobile version
            </h2>
            <dl className="mt-8 border-b border-border">
              <Spec term="Current version">Nexora7 {brand.version}, not released yet</Spec>
              <Spec term="File size">Not available until the file is published</Spec>
              <Spec term="Release">In development. No release date has been announced.</Spec>
              <Spec term="Compatibility">Supported phones and system versions have not been announced yet.</Spec>
            </dl>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button type="button" disabled aria-describedby="mobile-note" className={btnDisabled}>
                <Download className="size-4" />
                Download for Mobile
              </button>
              <p id="mobile-note" className="text-xs leading-relaxed text-muted-foreground">
                Not available yet. This button will work
                <br className="hidden sm:block" /> as soon as a real file exists.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <Related paths={["/features", "/help", "/announcements"]} />
    </>
  );
}
