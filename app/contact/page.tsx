import type { Metadata } from "next";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact CheeseDogs NC to book a hot dog cart for events, catering, neighborhood nights, school events, breweries, and private parties across the Triangle.",
  alternates: { canonical: "/contact" }
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Ready to bring CheeseDogs to your event?"
        text="Send the event details, ask a menu question, or book the hot dog cart for a Triangle NC stop."
        image="/images/cheesedogs-hero.png"
        imageAlt="Loaded hot dogs at a mobile hot dog cart event"
        primaryHref="#contact-form"
        primaryLabel="Send a Message"
      />
      <section id="contact-form" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="rounded-[2rem] border-2 border-grill bg-cheese p-7 shadow-crisp">
            <SectionHeader eyebrow="Get in touch" title="Booking and questions." />
            <div className="mt-8 grid gap-4">
              <a className="focus-ring flex items-center gap-3 rounded-2xl bg-white px-4 py-4 font-black transition hover:-translate-y-1" href={`tel:${business.phone}`}>
                <Phone aria-hidden="true" className="h-5 w-5 text-dogred" />
                {business.phone}
              </a>
              <a className="focus-ring flex items-center gap-3 rounded-2xl bg-white px-4 py-4 font-black transition hover:-translate-y-1" href={`mailto:${business.email}`}>
                <Mail aria-hidden="true" className="h-5 w-5 text-dogred" />
                {business.email}
              </a>
              <a className="focus-ring flex items-center gap-3 rounded-2xl bg-white px-4 py-4 font-black transition hover:-translate-y-1" href={business.instagram}>
                <Instagram aria-hidden="true" className="h-5 w-5 text-dogred" />
                Instagram
              </a>
              <a className="focus-ring flex items-center gap-3 rounded-2xl bg-white px-4 py-4 font-black transition hover:-translate-y-1" href={business.facebook}>
                <Facebook aria-hidden="true" className="h-5 w-5 text-dogred" />
                Facebook
              </a>
            </div>
          </aside>
          <BookingForm compact />
        </div>
      </section>
    </main>
  );
}
