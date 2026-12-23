import Image from "next/image"
import { Star, StarHalf } from "lucide-react"
import { Heading, Section } from "@/components/Section"
import ReviewScroller from "@/components/ReviewScroller"

// Real guest reviews. Source: own guests, Google and Tripadvisor (excerpts, with the reviewer's
// name as shown on the platform). Booking.com and Tripadvisor are named but never linked. Add new ones at the top of the list.
type Review = {
  name: string
  role: string
  quote: string
  source: "Guest" | "Google" | "Tripadvisor" | "Trip.com" | "Booking.com"
  avatar?: string
  rating?: number
  score?: string
}

const reviews: Review[] = [
  {
    name: "George Njuguna",
    role: "Google · December 2026",
    quote: "It was a home away from home and we’ll definitely visit again.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Justus",
    role: "Google · December 2026",
    quote: "Staff are very respectable and nice delicious meals offered.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Josiah Mwendwa",
    role: "Google · December 2026",
    quote: "A very beautiful hotel with excellent service.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Akot Phildah",
    role: "Google · December 2026",
    quote: "Very clean environment, rooms very spotless and smells so fresh.",
    rating: 4,
    source: "Google",
  },
  {
    name: "Wilson",
    role: "Booking.com · Australia · November 2025",
    quote: "Staff were friendly and helpful and took care of everything.",
    score: "10/10",
    source: "Booking.com",
  },
  {
    name: "Mohammad T",
    role: "Tripadvisor · November 2026",
    quote: "We had an absolutely wonderful stay at this hotel! Everything was excellent, from friendly staff to the beautiful rooms and outstanding service.",
    source: "Tripadvisor",
  },
  {
    name: "Google reviewer",
    role: "Stayed three weeks",
    quote: "We loved our stay! Friendly and heartwarming staff that took care of us during our 3 weeks at Hotel Alvers … they have the best chef, we miss the amazing food we had there.",
    source: "Google",
  },
  {
    name: "Nina Nordström",
    role: "Tourist",
    avatar: "/people/nina-nordstrom.jpeg",
    quote: "The location is great for visiting Kampala and the restaurant serves amazing local cuisine. I will definitely be returning on my next visit to Uganda.",
    rating: 5,
    source: "Guest",
  },
  {
    name: "Felix A",
    role: "Tripadvisor",
    quote: "The hospitality is excellent with a natural environment and the ambience is great.",
    source: "Tripadvisor",
  },
  {
    name: "Iker",
    role: "Booking.com · Spain · April 2025",
    quote: "The place is beautiful, the rooms are comfortable and well equipped, and the staff is really kind and friendly. I will come back.",
    score: "9/10",
    source: "Booking.com",
  },
  {
    name: "Marco",
    role: "Booking.com · Germany · November 2026",
    quote: "Friendly staff, clean, good breakfast. Good value for money. The chefs made really good breakfast and always had the food ready on time.",
    score: "8/10",
    source: "Booking.com",
  },
]

const GOOGLE_REVIEWS = "https://search.google.com/local/reviews?placeid=ChIJ3R55nv_GfRcRAyLY3Z3nGl4"
const GOOGLE_WRITE = "https://g.page/r/CQMi2N2d5xpeEBM/review"

const RatingStars = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) =>
      rating >= i || rating < i - 0.5 ? (
        <Star key={i} className={`h-4 w-4 ${rating >= i ? "fill-brand text-brand" : "text-forest/25"}`} />
      ) : (
        <StarHalf key={i} className="h-4 w-4 fill-brand text-brand" />
      )
    )}
  </div>
)

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
}

export default function Testimonials() {
  return (
    <Section tone="surface" className="overflow-hidden">
      <ReviewScroller
        heading={
          <Heading className="mb-0 md:mb-0" intro={<>Rated <b className="font-semibold text-forest">4.6 out of 5</b> by travellers on Tripadvisor</>}>
            What Our Guests Say
          </Heading>
        }
      >
        {reviews.map((r) => (
          <li key={r.name} className="flex w-[82vw] max-w-[360px] shrink-0 snap-start">
            <figure className="flex w-full flex-col rounded-2xl bg-white p-6 md:p-8">
              <div className="flex h-5 items-center">
                {r.rating ? <RatingStars rating={r.rating} /> : r.score ? <p className="text-sm font-semibold text-brand">Rated {r.score}</p> : null}
              </div>
              <blockquote className="mt-4 flex-1 text-pretty font-display text-[1.3rem] leading-[1.4] text-forest">&ldquo;{r.quote}&rdquo;</blockquote>
              <div className="mt-8 flex items-center gap-3">
                <div className="xmas-hat-host shrink-0">
                  {r.avatar ? (
                    <Image src={r.avatar} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-sm font-semibold text-[#fff8ef]">{initials(r.name)}</div>
                  )}
                  <span className="xmas-hat xmas-hat-avatar" aria-hidden="true" />
                </div>
                <figcaption>
                  <span className="block font-semibold text-forest">{r.name}</span>
                  <span className="block text-sm text-[#5b625d]">{r.role}{r.source === "Guest" ? " · Hotel guest" : r.role.startsWith(r.source) ? "" : ` · ${r.source}`}</span>
                </figcaption>
              </div>
            </figure>
          </li>
        ))}
      </ReviewScroller>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-12">
        <a href={GOOGLE_REVIEWS} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-forest/25 px-6 font-semibold text-forest transition-colors hover:border-forest">
          Read our reviews on Google
        </a>
        <a href={GOOGLE_WRITE} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 font-semibold text-white transition-colors hover:bg-brand-dark">
          Stayed with us? Write a review
        </a>
      </div>
    </Section>
  )
}
