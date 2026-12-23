import {
  Clock,
  Wifi,
  Bug,
  ShowerHead,
  UtensilsCrossed,
  Shirt,
  Shield,
  PhoneCall,
  SquareParking,
  Heart,
  Presentation,
} from "lucide-react"
import { Heading, Section } from "@/components/Section"

const conveniences = [
  {
    icon: Heart,
    title: "Weddings & Celebrations",
    description: "Venue for up to 300 guests",
  },
  {
    icon: Presentation,
    title: "Conferences & Meetings",
    description: "Conference capacity up to 250 people",
  },
  {
    icon: Clock,
    title: "24/7 Front Desk",
    description: "Round-the-clock service and assistance",
  },
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    description: "High-speed internet throughout the hotel",
  },
  {
    icon: Bug,
    title: "Mosquito Protection",
    description: "Nets and evening spraying service available",
  },
  {
    icon: ShowerHead,
    title: "Hot Water",
    description: "24/7 hot water in all rooms",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant",
    description: "Local and international cuisine",
  },
  {
    icon: Shirt,
    title: "Laundry Service",
    description: "Laundry available with ironing",
  },
  {
    icon: Shield,
    title: "Security",
    description: "24/7 personnel and secure gate",
  },
  {
    icon: SquareParking,
    title: "Free Parking",
    description: "Secure on-site parking",
  },
  {
    icon: PhoneCall,
    title: "Room Service",
    description: "Available during restaurant hours",
  },
]

export default function Conveniences() {
  return (
    <Section>
      <Heading intro="Everything you need for a comfortable stay at Hotel Alvers">For Your Convenience</Heading>
      <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {conveniences.map((item) => (
          <li key={item.title} className="flex items-center gap-4 border-t border-forest/10 py-4 md:py-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint">
              <item.icon className="h-5 w-5 text-brand" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold leading-tight text-forest">{item.title}</h3>
              <p className="mt-1 text-[15px] leading-snug text-[#5b625d]">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
