import Image from "next/image";
import PhotoGrid from "@/components/PhotoGrid";
import HotelSlideshow from "@/components/HotelSlideshow";
import PhoneButton from "@/components/PhoneButton";
import Location from "@/components/Location";
import Testimonials from "@/components/Testimonials";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Coffee, Hotel, Warehouse, ArrowRight } from "lucide-react";
import Conveniences from "@/components/Conveniences";
import Staff from "@/components/Staff";
import Navbar from "@/components/Navbar";
import HolidayGreeting from "@/components/HolidayGreeting";
import NewYearGreeting from "@/components/NewYearGreeting";
import Footer from "@/components/Footer";
import Link from "next/link";
import MobileActions from "@/components/MobileActions";
import { Heading, Section } from "@/components/Section";
import { SHOW_BOOKING_LINKS } from "@/lib/booking/shared";

const roomImages = [
  "/rooms/room_2.jpeg",
  "/hotel/picture-2.jpg",
  "/rooms/room_4.jpeg",
  "/hotel/picture-3.jpg",
  "/booking/gallery/double-room.jpg",
  "/rooms/room_3.jpeg",
  "/hotel/picture-4.jpg",
  "/booking/gallery/two-beds.jpg",
  "/rooms/room_5.jpeg",
  "/rooms/room_1.jpeg",
  "/booking/gallery/bathroom.jpg",
];

const foodImages = [
  "/hotel/restaurant_2.jpeg",
  "/food/picture-1.jpeg",
  "/hotel/restaurant.jpeg",
  "/food/picture-2.jpeg",
  "/food/picture-3.jpeg",
  "/booking/gallery/dinner-1.jpg",
  "/food/picture-4.jpeg",
  "/booking/gallery/dinner-2.jpg",
];

const facilityImages = [
  "/hotel/hotel_front_wide.jpeg",
  "/hotel/picture-1.jpg",
  "/hotel/flower.jpeg",
  "/booking/gallery/hall.jpg",
  "/booking/gallery/wedding-1.jpg",
  "/booking/gallery/wedding-stage.jpg",
  "/hotel/front.jpg",
  "/booking/gallery/hotel.jpg",
  "/booking/gallery/conference.jpg",
];

// Re-render hourly so the holiday greeting goes away on its own
export const revalidate = 3600;

export default function Home() {

  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-clip">
        {/* Hero Section */}
        <section id="hero" className="relative flex h-[calc(100svh-64px)] max-h-[860px] min-h-[540px] items-end overflow-hidden bg-forest lg:h-[calc(100svh-76px)]">
          <Image
            src="/hotel/hotel_front_wide.jpeg"
            alt="Hotel Alvers"
            fill
            sizes="100vw"
            className="object-cover object-[46%_50%] md:object-[50%_45%]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12201a]/95 via-[#12201a]/45 to-[#12201a]/5" />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 text-white md:px-8 md:pb-20">
            <h1 className="sr-only">Hotel Alvers – Mukono, Uganda</h1>
            <p className="max-w-3xl text-balance font-display text-[2.9rem] leading-[1.02] tracking-[-0.025em] md:text-7xl">Your Tranquil Haven in Mukono near Kampala</p>
            {SHOW_BOOKING_LINKS && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/booking" className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-brand px-7 text-base font-semibold text-white transition-colors hover:bg-brand-dark">
                  Book a room
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link href="/events" className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/50 px-7 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-forest">
                  Conferences &amp; events
                </Link>
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-x-7">
              <PhoneButton number="+256 392 176623" />
              <PhoneButton number="+256 752 601 770" whatsapp />
            </div>
          </div>
          <div className="xmas-snow-edge" aria-hidden="true" />
        </section>

        <HolidayGreeting />
        <NewYearGreeting />

        {/* About Section */}
        <section id="about">
          <Section tone="surface">
            <div className="mb-10 grid gap-5 md:mb-16 md:grid-cols-2 md:gap-16">
              <Heading className="mb-0 md:mb-0">Welcome to Hotel Alvers</Heading>
              <p className="text-pretty text-lg leading-relaxed text-[#5b625d] md:pt-3">
                Experience unparalleled service near Mukono, Uganda. The hotel is located in a tranquil area close to
                the centre of Mukono Town, which is situated 21 km east of central Kampala. Our hotel combines modern
                comfort with traditional African hospitality to create an unforgettable stay for our guests.
              </p>
            </div>
            <HotelSlideshow />
          </Section>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <Section>
            <Heading>Experience Our Hotel</Heading>
            <Tabs defaultValue="rooms" className="w-full">
              <TabsList className="flex h-auto w-full rounded-full bg-surface p-1 md:inline-flex md:w-auto">
                <TabsTrigger value="rooms" className="h-11 flex-1 gap-2 rounded-full px-3 text-[15px] font-semibold text-forest shadow-none transition-colors data-[state=active]:bg-brand data-[state=active]:text-white data-[state=active]:shadow-none md:flex-none md:px-6">
                  <Hotel className="hidden h-4 w-4 sm:block" aria-hidden="true" />
                  <span className="hidden sm:inline">Rooms &amp; Suites</span>
                  <span className="sm:hidden">Rooms</span>
                </TabsTrigger>
                <TabsTrigger value="dining" className="h-11 flex-1 gap-2 rounded-full px-3 text-[15px] font-semibold text-forest shadow-none transition-colors data-[state=active]:bg-brand data-[state=active]:text-white data-[state=active]:shadow-none md:flex-none md:px-6">
                  <Coffee className="hidden h-4 w-4 sm:block" aria-hidden="true" />
                  <span className="hidden sm:inline">Restaurant &amp; Bar</span>
                  <span className="sm:hidden">Dining</span>
                </TabsTrigger>
                <TabsTrigger value="facilities" className="h-11 flex-1 gap-2 rounded-full px-3 text-[15px] font-semibold text-forest shadow-none transition-colors data-[state=active]:bg-brand data-[state=active]:text-white data-[state=active]:shadow-none md:flex-none md:px-6">
                  <Warehouse className="hidden h-4 w-4 sm:block" aria-hidden="true" />
                  <span className="hidden sm:inline">Facilities</span>
                  <span className="sm:hidden">More</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="rooms" className="mt-6 md:mt-8">
                <p className="mb-6 max-w-3xl text-pretty text-lg leading-relaxed text-[#5b625d] md:mb-8">
                  Enjoy luxurious rooms and suites designed for your comfort, complete with mosquito nets. On request, our staff ensures a bug-free evening for a peaceful stay.
                </p>
                <PhotoGrid images={roomImages} label="Room" />
              </TabsContent>
              <TabsContent value="dining" className="mt-6 md:mt-8">
                <p className="mb-6 max-w-3xl text-pretty text-lg leading-relaxed text-[#5b625d] md:mb-8">
                  Indulge in a culinary journey at our restaurant and bar, where we serve a delightful blend of local Ugandan flavors and international cuisine. Whether you’re craving traditional dishes crafted with authentic ingredients or global favorites prepared to perfection, our menu offers something for everyone.
                </p>
                <PhotoGrid images={foodImages} label="Restaurant & bar" />
              </TabsContent>
              <TabsContent value="facilities" className="mt-6 md:mt-8">
                <p className="mb-6 max-w-3xl text-pretty text-lg leading-relaxed text-[#5b625d] md:mb-8">
                  Explore our modern amenities including conference rooms, an elegant event hall for weddings and celebrations, and beautiful gardens
                </p>
                <PhotoGrid images={facilityImages} label="Facilities" />
              </TabsContent>
            </Tabs>
          </Section>
        </section>

        <section id="conveniences" className="[&>.section]:pt-0">
          <Conveniences />
        </section>

        <section id="location">
          <Location />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="staff">
          <Staff />
        </section>

        <section id="history">
          <Section className="pb-0 md:pb-10">
            <Heading>Our DNA and History</Heading>
            <div className="grid gap-5 border-t border-forest/10 pt-8 md:grid-cols-[1fr_2fr] md:gap-16 md:pt-12 ">
              <h3 className="font-display text-[1.75rem] leading-tight text-forest md:text-3xl">Welcome to our Hotel</h3>
              <div className="space-y-5 text-pretty text-[1.0625rem] leading-[1.75] text-[#5b625d]">
                <p>
                  Hotel Alvers in Mukono is a family owned hotel in the heart of Africa. We have a proud heritage and derive our influences both from northern Europe and southern Uganda. With us you can experience a true African experience in a chill, safe and calm setting. To ensure that our customers receive sustainable and good quality produce, our food is mostly locally farmed products from our own farm in Ssezibwa east of Mukono.
                </p>
                <p>
                  At the farm we grow our own vegetables and rear pigs, cows, chickens and local fish. Our skilled team is our biggest asset and together we are eager to give our guests a peaceful and stress free stay. Our restaurant and staff serves to all your needs. As we have a conference hall we also arrange meetings or big banquets.
                </p>
                <p>
                  Hotel Alvers also has a broad network of reliable partners used to international clients such as car, four wheel safari vans rentals with driver, safari lodges and so on. We can suggest an itinerary depending on the length of your stay.
                </p>
              </div>
            </div>
            <div className="grid gap-5 border-t border-forest/10 pt-8 md:grid-cols-[1fr_2fr] md:gap-16 md:pt-12 mt-12 md:mt-16">
              <h3 className="font-display text-[1.75rem] leading-tight text-forest md:text-3xl">Our History</h3>
              <div className="space-y-5 text-pretty text-[1.0625rem] leading-[1.75] text-[#5b625d]">
                <p>
                  The hotel has been expanding step by step. The name of the hotel is to honour the legacy of Anders &quot;Nille&quot; Alvers, a dear friend from Sweden that lived many years in Uganda and other countries in Africa. He was married to a Kenyan that now lives in Sweden and work for the UN. He had a very big heart. The generosity of him and his family is the reason that we could start some business 25 years ago that we then have managed to develop step by step. Sadly he passed away at a much too young age.
                </p>
                <p>
                  We have many international clients and friends and travel frequently to learn more how to make the stay with us pleasant and easy.
                </p>
                <p>
                  Next to our farm in Ssezibwa we have also developed a resort, <Link className="font-semibold text-forest underline decoration-brand underline-offset-4" href={'https://www.riversidewoodsresort.com/'}>Riverside Woods Ssezibwa</Link>, that has a very nice nature around it with a famous waterfall and forest. Here you can enjoy walks in the nature, take a bicycle tour, enjoy a sunset barbecue or just relax with a nice view of the valley.
                </p>
                <p className="font-display text-2xl text-forest">
                  We look forward to seeing you!
                </p>
              </div>
            </div>
          </Section>
        </section>

        <Footer />
        <div className="h-[72px] bg-forest md:hidden" />
      </main>
      <MobileActions />
    </>
  );
}
