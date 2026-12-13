import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { btnGhost, btnPrimary, container } from "@/components/site/ui";
import { brand } from "@/content/site";
import { submitFeedback } from "@/lib/contact.functions";
import { feedbackCategories, feedbackSchema } from "@/lib/contact.schema";
import { Related } from "@/components/site/Related";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo(
      "Contact NEXORA7 — Feedback and Support",
      "Questions, feedback or need help with NEXORA7? Send a message to The Nexorians or email nexora07official@gmail.com.",
    ),
  component: ContactPage,
});

type Fields = "fullName" | "email" | "subject" | "category" | "message";
const empty = { fullName: "", email: "", subject: "", category: "", message: "", website: "" };

const inputClass =
  "mt-2 w-full border-b border-input bg-transparent py-3 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground/70 focus:border-foreground aria-[invalid=true]:border-destructive";

function ContactPage() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const send = useServerFn(submitFeedback);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) setValues(empty);
    },
  });
  const sent = mutation.isSuccess && mutation.data.ok;
  const failed = mutation.isError || (mutation.isSuccess && !mutation.data.ok);

  function set(name: keyof typeof empty, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (name in errors) setErrors(({ [name as Fields]: _removed, ...rest }) => rest);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = feedbackSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Fields;
        next[key] ??= issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  function field(name: Fields, label: string, required = true) {
    const error = errors[name];
    return {
      label: (
        <label htmlFor={name} className="label-mono text-muted-foreground">
          {label} {required && <span className="text-primary">*</span>}
        </label>
      ),
      props: {
        id: name,
        name,
        value: values[name],
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? `${name}-error` : undefined,
        className: inputClass,
      },
      error: error && (
        <p id={`${name}-error`} role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ),
    };
  }

  const fullName = field("fullName", "Full name");
  const email = field("email", "Email address");
  const subject = field("subject", "Subject");
  const category = field("category", "Category");
  const message = field("message", "Message");

  return (
    <>
      <PageHero
        index="07"
        label="Contact & Feedback"
        title={["Contact the", "NEXORA7 team."]}
        lede="Have questions, feedback or need assistance? Send us a message and we'll get back to you."
      />

      <section>
        <div className={`${container} grid gap-16 py-16 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-24 lg:py-24`}>
          {sent ? (
            <div role="status" className="border-t border-border pt-10">
              <span className="grid size-12 place-items-center rounded-full border border-success text-success">
                <Check className="size-5" />
              </span>
              <h2 className="display mt-8 text-5xl">Thank you. Your message has been sent.</h2>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                It has reached the NEXORA7 team. If it needs a reply, we will write to the email address you gave.
              </p>
              <button type="button" onClick={() => mutation.reset()} className={`${btnGhost} mt-10`}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate aria-labelledby="form-title" className="grid gap-9 sm:grid-cols-2">
              <h2 id="form-title" className="display text-4xl sm:col-span-2">
                Send us a message
              </h2>
              <div>
                {fullName.label}
                <input
                  {...fullName.props}
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  onChange={(e) => set("fullName", e.target.value)}
                />
                {fullName.error}
              </div>
              <div>
                {email.label}
                <input
                  {...email.props}
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  onChange={(e) => set("email", e.target.value)}
                />
                {email.error}
              </div>
              <div>
                {subject.label}
                <input {...subject.props} type="text" maxLength={150} onChange={(e) => set("subject", e.target.value)} />
                {subject.error}
              </div>
              <div>
                {category.label}
                <select
                  {...category.props}
                  onChange={(e) => set("category", e.target.value)}
                  className={`${inputClass} appearance-none [&>option]:bg-card [&>option]:text-foreground`}
                >
                  <option value="">Select a category</option>
                  {feedbackCategories.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
                {category.error}
              </div>
              <div className="sm:col-span-2">
                {message.label}
                <textarea
                  {...message.props}
                  rows={5}
                  maxLength={2000}
                  onChange={(e) => set("message", e.target.value)}
                  className={`${inputClass} resize-y`}
                />
                <div className="flex justify-between gap-4">
                  <div>{message.error}</div>
                  <p className="label-mono mt-2 shrink-0 text-muted-foreground">{values.message.length} / 2000</p>
                </div>
              </div>
              {/* Hidden from people; bots that fill it are stored but never emailed. */}
              <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => set("website", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
                <button type="submit" disabled={mutation.isPending} className={`${btnPrimary} disabled:opacity-70`}>
                  {mutation.isPending && <Loader2 className="size-4 animate-spin" />}
                  {mutation.isPending ? "Sending message…" : "Send message"}
                </button>
                {failed && (
                  <p role="alert" className="text-sm text-destructive">
                    Your message could not be sent. Please try again, or email {brand.email}.
                  </p>
                )}
              </div>
            </form>
          )}

          <Reveal as="section" className="lg:pt-2">
            <h2 className="label-mono text-muted-foreground">Other ways to reach us</h2>
            <dl className="mt-6">
              <div className="border-t border-border py-6">
                <dt className="label-mono text-muted-foreground">Email support</dt>
                <dd className="mt-2">
                  <a href={`mailto:${brand.email}`} className="link-line break-all text-lg text-foreground">
                    {brand.email}
                  </a>
                </dd>
              </div>
              <div className="border-t border-border py-6">
                <dt className="label-mono text-muted-foreground">WhatsApp channel</dt>
                <dd className="mt-2">
                  <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="link-line text-lg text-foreground">
                    Follow NEXORA7
                  </a>
                </dd>
              </div>
              <div className="border-y border-border py-6">
                <dt className="label-mono text-muted-foreground">TikTok</dt>
                <dd className="mt-2">
                  <a href={brand.tiktok} target="_blank" rel="noreferrer" className="link-line text-lg text-foreground">
                    @nexora7official
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              We use what you send only to read and answer your message. See the Privacy Policy on the Legal page.
            </p>
          </Reveal>
        </div>
      </section>
      <Related paths={["/help", "/about", "/legal"]} />
    </>
  );
}
