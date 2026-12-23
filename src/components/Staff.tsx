import Image from "next/image"
import { Heading, Section } from "@/components/Section"

const cuisines = ["Ugandan Cuisine", "Indian Specialties", "International Menu"]

export default function Staff() {
  return (
    <Section>
      <Heading intro="Dedicated professionals committed to making your stay exceptional">Meet Our Team</Heading>

      <div className="reveal relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e9e3d6] md:aspect-[21/9] md:rounded-3xl">
        <Image src="/people/crew_1.jpeg" alt="Hotel Alvers Staff" fill sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover object-[50%_35%]" />
      </div>

      <div className="mt-14 grid gap-8 md:mt-24 md:grid-cols-2 md:items-center md:gap-16">
        <div className="xmas-hat-host reveal">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#e9e3d6] md:rounded-3xl">
            <Image src="/people/herbert.jpeg" alt="Chef Herbert" fill sizes="(max-width: 768px) 100vw, 544px" className="object-cover" />
          </div>
          <span className="xmas-hat xmas-hat-photo" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-display text-3xl tracking-[-0.01em] text-forest md:text-[2.5rem] md:leading-tight">Meet Our Head Chef</h3>
          <h4 className="mt-6 text-xl font-semibold text-forest">Chef Herbert</h4>
          <p className="text-[#5b625d]">Head Chef</p>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-[#5b625d]">
            With a breadth of culinary experience, Chef Herbert brings the perfect blend of traditional Ugandan flavors
            and unique skills in authentic Indian cuisine to Hotel Alvers. His passion for cooking and dedication to
            quality has made our restaurant a favorite among guests and locals alike.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {cuisines.map((c) => (
              <li key={c} className="rounded-full bg-brand-tint px-4 py-1.5 text-sm font-medium text-forest">{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
