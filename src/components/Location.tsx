import { ArrowUpRight, MapPin } from "lucide-react"
import { Heading, Section } from "@/components/Section"

const DIRECTIONS = "https://www.google.com/maps/dir//Mukono/@0.3461167,32.683486,28708m/data=!3m2!1e3!4b1!4m8!4m7!1m0!1m5!1m1!1s0x177dc6ff9e791edd:0x5e1ae79dddd82203!2m2!1d32.765888!2d0.3461171?entry=ttu&g_ep=EgoyMDI0MTEyNC4xIKXMDSoASAFQAw%3D%3D"

export default function Location() {
  return (
    <Section tone="surface">
      <div className="grid gap-8 md:grid-cols-[1fr_1.35fr] md:items-center md:gap-16">
        <div>
          <Heading className="mb-6 md:mb-8">Our Location</Heading>
          <h3 className="text-xl font-semibold text-forest">Find Us in Mukono</h3>
          <p className="mt-3 text-pretty text-lg leading-relaxed text-[#5b625d]">
            Located near the vibrant city of Mukono, Hotel Alvers is easily accessible and situated close to major attractions.
          </p>
          <p className="mt-5 flex items-start gap-2 font-medium text-forest">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
            Hotel Alvers, Mukono, Kampala, Uganda
          </p>
          <a
            href={DIRECTIONS}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white transition-colors hover:bg-[#31503f]"
          >
            Get Directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="reveal aspect-square w-full overflow-hidden rounded-2xl bg-[#e9e3d6] md:aspect-[5/4] md:rounded-3xl">
          <iframe
            title="Map showing Hotel Alvers"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15953.843461646919!2d32.765888!3d0.3461171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dc6ff9e791edd%3A0x5e1ae79dddd82203!2sMukono!5e0!3m2!1sen!2sug!4v1710337559276!5m2!1sen!2sug"
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Section>
  )
}
