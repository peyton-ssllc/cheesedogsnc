import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { menuSections } from "@/data/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the CheeseDogs NC menu with classic hot dogs, cheese dogs, loaded dogs, chili cheese dogs, specialty dogs, chips, drinks, and event packages.",
  alternates: { canonical: "/menu" }
};

const menuSchema = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "CheeseDogs NC Menu",
  hasMenuSection: menuSections.map((section) => ({
    "@type": "MenuSection",
    name: section.title,
    hasMenuItem: section.items.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      description: item.description
    }))
  }))
};

export default function MenuPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }} />
      <PageHero
        eyebrow="Cart menu"
        title="Loaded dogs, cold drinks, and packages for every kind of crowd."
        text="A clear, flexible hot dog cart menu that works for quick lunches, big neighborhood nights, school events, and private parties."
        image="/images/cheesedogs-menu.png"
        imageAlt="Loaded hot dogs with chips and cold drink for the CheeseDogs NC menu"
        primaryHref="/catering"
        primaryLabel="Book Menu for an Event"
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Easy to edit"
            title="Menu cards built for quick updates."
            text="Prices and items are placeholders until CheeseDogs NC adds the final menu. The structure is ready for classic service, premium loaded dogs, drinks, and event packages."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {menuSections.map((section) => (
              <article key={section.title} className="rounded-[2rem] border-2 border-grill bg-white p-6 shadow-crisp">
                <h2 className="text-2xl font-black uppercase">{section.title}</h2>
                <div className="mt-5 grid gap-4">
                  {section.items.map((item) => (
                    <div key={item.name} className="border-t-2 border-grill/10 pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-lg font-black">{item.name}</h3>
                        <span className="rounded-full bg-cheese px-3 py-1 text-sm font-black">{item.price}</span>
                      </div>
                      <p className="mt-2 text-grill/70">{item.description}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-cheese px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-2 border-grill shadow-crisp">
            <Image src="/images/cheesedogs-hero.png" alt="Hot dog cart setup with loaded dogs and cold drinks" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeader
              eyebrow="Events"
              title="Need a menu for a crowd?"
              text="CheeseDogs NC can shape packages around guest count, service window, toppings, chips, drinks, and event type."
            />
          </div>
        </div>
      </section>
    </main>
  );
}
