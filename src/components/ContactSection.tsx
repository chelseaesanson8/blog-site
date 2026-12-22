import ContactForm from './ContactForm'

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="tile grid gap-x-[clamp(24px,5vw,80px)] gap-y-8 bg-brand py-[clamp(28px,4vw,52px)] text-on-brand [--focus:#17110b] [color-scheme:light] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div>
        <h2
          id="contact-heading"
          className="text-balance text-[clamp(36px,4.4vw,60px)] font-semibold leading-none tracking-[-0.04em]"
        >
          Let&apos;s build something together.
        </h2>
        <p className="mt-[18px] max-w-[26em] text-lg">
          Have a project in mind, a role to fill, or just want to catch up? My inbox is open.
        </p>
        <a
          href="mailto:chels@developedbychels.com"
          className="mt-[18px] inline-flex min-h-11 items-center font-semibold underline underline-offset-4 [overflow-wrap:anywhere]"
        >
          chels@developedbychels.com
        </a>
      </div>
      <ContactForm />
    </section>
  )
}
