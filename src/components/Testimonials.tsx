import { Star, StarHalf, Quote } from "lucide-react"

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
    name: "David Nordström",
    role: "Tourist",
    avatar: "/people/david-nordstrom.png",
    quote: "Hotel Alvers exceeded all my expectations. The staff was incredibly attentive, and the rooms were immaculate. A true taste of Ugandan hospitality!",
    rating: 5,
    source: "Guest",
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
    name: "Karl Nordström",
    role: "Tourist",
    avatar: "/people/karl-nordstrom.jpeg",
    quote: "We lived here for our vacation and it was fantastic. It provides much needed tranquility when escaping the busy Kampala and gives a good base for excursions.",
    rating: 4.5,
    source: "Guest",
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
  <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {[...Array(Math.floor(rating))].map((_, i) => (
      <Star key={i} className="w-4 h-4 fill-[#C4742E] text-[#C4742E]" />
    ))}
    {rating % 1 !== 0 && <StarHalf className="w-4 h-4 fill-[#C4742E] text-[#C4742E]" />}
  </div>
)

const sourceStyle: Record<Review["source"], string> = {
  Guest: "bg-[#22372B]/10 text-[#22372B]",
  Google: "bg-[#4285F4]/10 text-[#1a56c4]",
  Tripadvisor: "bg-[#00AA6C]/10 text-[#00794d]",
  "Trip.com": "bg-[#287DFA]/10 text-[#1f5fc0]",
  "Booking.com": "bg-[#003580]/10 text-[#003580]",
}

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
}

export default function Testimonials() {
  return (
    <section className="py-20 px-4 md:px-8 bg-[#fbf6ef]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center">What Our Guests Say</h2>
        <p className="text-center text-gray-600 mb-10">
          Rated <b className="text-[#22372B]">4.6 out of 5</b> by travellers on Tripadvisor
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="relative flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#e9dccb] hover:shadow-lg transition-shadow"
            >
              <Quote className="absolute right-5 top-5 h-8 w-8 text-[#C4742E]/25" aria-hidden="true" />
              <div className="flex items-center gap-3 mb-4">
                <div className="xmas-hat-host shrink-0">
                {r.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.avatar} alt={r.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-[#C4742E]/40" />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-[#22372B] text-[#fff8ef] flex items-center justify-center font-semibold">
                    {initials(r.name)}
                  </div>
                )}
                  <span className="xmas-hat xmas-hat-avatar" aria-hidden="true" />
                </div>
                <div>
                  <figcaption className="font-semibold text-gray-900">{r.name}</figcaption>
                  <p className="text-sm text-gray-500">{r.role}</p>
                </div>
              </div>
              {r.rating ? <RatingStars rating={r.rating} /> : null}
              {r.score ? (
                <p className="text-sm font-semibold text-[#C4742E]">Rated {r.score}</p>
              ) : null}
              <blockquote className="mt-3 text-gray-700 italic leading-relaxed flex-1">&ldquo;{r.quote}&rdquo;</blockquote>
              <span className={`mt-5 self-start rounded-full px-3 py-1 text-xs font-semibold ${sourceStyle[r.source]}`}>
                {r.source === "Guest" ? "Hotel guest" : `Review on ${r.source}`}
              </span>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={GOOGLE_REVIEWS}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-[#22372B] px-6 py-3 font-semibold text-[#22372B] hover:bg-[#22372B] hover:text-white transition-colors"
          >
            Read our reviews on Google
          </a>
          <a
            href={GOOGLE_WRITE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-[#C4742E] px-6 py-3 font-semibold text-white hover:bg-[#a95f22] transition-colors"
          >
            Stayed with us? Write a review
          </a>
        </div>
      </div>
    </section>
  )
}
