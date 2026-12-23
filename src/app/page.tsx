import Image from "next/image";
import PhotoGrid from "@/components/PhotoGrid";
import HotelSlideshow from "@/components/HotelSlideshow";
import PhoneButton from "@/components/PhoneButton";
import Location from "@/components/Location";
import Testimonials from "@/components/Testimonials";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Coffee, Hotel, Warehouse, BedDouble, CalendarHeart, ArrowRight } from "lucide-react";
import Conveniences from "@/components/Conveniences";
import Staff from "@/components/Staff";
import Navbar from "@/components/Navbar";
import HolidayGreeting from "@/components/HolidayGreeting";
import Footer from "@/components/Footer";
import Link from "next/link";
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
  "/booking/gallery/conference.jpg",
  "/booking/gallery/hall.jpg",
  "/booking/gallery/wedding-1.jpg",
  "/booking/gallery/wedding-stage.jpg",
  "/hotel/front.jpg",
  "/booking/gallery/hotel.jpg",
];

// Re-render hourly so the holiday greeting goes away on its own
export const revalidate = 3600;

export default function Home() {

  return (
    <>
      <Navbar />
      <main className="min-h-screen w-full overflow-x-hidden">
        <HolidayGreeting />

        {/* Hero Section */}
        <section id="hero" className="relative h-[58vh] min-h-[460px] md:h-[60vh] flex items-center justify-center py-8">
          <div className="absolute inset-0 z-0">
            <Image
              src="/hotel/hotel_front_wide.jpeg"
              alt="Hotel Alvers"
              fill
              className="object-cover brightness-50"
              priority
            />
          </div>
          <div className="relative z-10 text-center text-white px-4">
            <h1 className="sr-only">Hotel Alvers – Mukono, Uganda</h1>
            <p className="text-2xl md:text-4xl font-semibold mb-7 [text-shadow:0_2px_6px_rgba(0,0,0,0.7)]">Your Tranquil Haven in Mukono near Kampala</p>
            {SHOW_BOOKING_LINKS && (
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-4">
                <Link
                  href="/booking"
                  className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#C4742E] px-5 py-2.5 text-base font-semibold text-white shadow-md hover:bg-[#a95f22] transition-colors"
                >
                  <BedDouble className="h-4 w-4" aria-hidden="true" />
                  Book a room
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/events"
                  className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#C4742E] px-5 py-2.5 text-base font-semibold text-white shadow-md hover:bg-[#a95f22] transition-colors"
                >
                  <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                  Conferences &amp; events
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-1 sm:gap-6 justify-center items-center">
              <PhoneButton number="+256 392 176623" />
              <PhoneButton number="+256 752 601 770" whatsapp />
            </div>
          </div>
          <div className="xmas-snow-edge" aria-hidden="true" />
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 md:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Welcome to Hotel Alvers
            </h2>
            <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
              Experience unparalleled service near Mukono, Uganda. The hotel is located in a tranquil area close to
              the centre of Mukono Town, which is situated 21 km east of central Kampala. Our hotel combines modern
              comfort with traditional African hospitality to create an unforgettable stay for our guests.
            </p>
            <HotelSlideshow />
          </div>
        </section>


        {/* Experience Section */}
        <section id="experience" className="py-20 px-4 md:px-8 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Experience Our Hotel
            </h2>

            <Tabs defaultValue="rooms" className="w-full">
              <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-3 gap-2 sm:gap-4 mb-8 h-auto bg-transparent p-0">
                <TabsTrigger value="rooms" className="flex items-center justify-center gap-2 rounded-lg border-2 border-[#22372B] bg-white px-3 py-3 text-sm sm:text-base font-semibold text-[#22372B] shadow-sm transition-colors cursor-pointer hover:bg-[#22372B]/10 data-[state=active]:border-[#22372B] data-[state=active]:bg-[#C4742E] data-[state=active]:text-white data-[state=active]:shadow-md">
                  <Hotel className="h-4 w-4" />
                  <span className="hidden sm:inline">Rooms & Suites</span>
                  <span className="sm:hidden">Rooms</span>
                </TabsTrigger>
                <TabsTrigger value="dining" className="flex items-center justify-center gap-2 rounded-lg border-2 border-[#22372B] bg-white px-3 py-3 text-sm sm:text-base font-semibold text-[#22372B] shadow-sm transition-colors cursor-pointer hover:bg-[#22372B]/10 data-[state=active]:border-[#22372B] data-[state=active]:bg-[#C4742E] data-[state=active]:text-white data-[state=active]:shadow-md">
                  <Coffee className="h-4 w-4" />
                  <span className="hidden sm:inline">Restaurant & Bar</span>
                  <span className="sm:hidden">Dining</span>
                </TabsTrigger>
                <TabsTrigger value="facilities" className="flex items-center justify-center gap-2 rounded-lg border-2 border-[#22372B] bg-white px-3 py-3 text-sm sm:text-base font-semibold text-[#22372B] shadow-sm transition-colors cursor-pointer hover:bg-[#22372B]/10 data-[state=active]:border-[#22372B] data-[state=active]:bg-[#C4742E] data-[state=active]:text-white data-[state=active]:shadow-md">
                  <Warehouse className="h-4 w-4" />
                  <span className="hidden sm:inline">Facilities</span>
                  <span className="sm:hidden">More</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="rooms">
                <div className="space-y-4">
                  <p className="text-center text-gray-600 mb-6 max-w-3xl mx-auto">
                    Enjoy luxurious rooms and suites designed for your comfort, complete with mosquito nets. On request, our staff ensures a bug-free evening for a peaceful stay.
                  </p>
                  <PhotoGrid images={roomImages} label="Room" />
                </div>
              </TabsContent>

              <TabsContent value="dining">
                <div className="space-y-4">
                  <p className="text-center text-gray-600 mb-6 max-w-3xl mx-auto">
                    Indulge in a culinary journey at our restaurant and bar, where we serve a delightful blend of local Ugandan flavors and international cuisine. Whether you’re craving traditional dishes crafted with authentic ingredients or global favorites prepared to perfection, our menu offers something for everyone.
                  </p>
                  <PhotoGrid images={foodImages} label="Restaurant & bar" />
                </div>
              </TabsContent>

              <TabsContent value="facilities">
                <div className="space-y-4">
                  <p className="text-center text-gray-600 mb-6 max-w-3xl mx-auto">
                    Explore our modern amenities including conference rooms, an elegant event hall for weddings and celebrations, and beautiful gardens
                  </p>
                  <PhotoGrid images={facilityImages} label="Facilities" />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Conveniences Section */}
        <section id="conveniences">
          <Conveniences />
        </section>

        {/* Location Section */}
        <section id="location">
          <Location />
        </section>

        {/* Testimonials Section */}
        <section id="testimonials">
          <Testimonials />
        </section>

        {/* Staff Section */}
        <section id="staff">
          <Staff />
        </section>

        {/* Add this section before Footer */}
        <section id="history" className="py-20 px-4 md:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Our DNA and History
            </h2>

            <div className="space-y-8 text-gray-600">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Welcome to our Hotel</h3>
                <p className="mb-4">
                  Hotel Alvers in Mukono is a family owned hotel in the heart of Africa. We have a proud heritage and derive our influences both from northern Europe and southern Uganda. With us you can experience a true African experience in a chill, safe and calm setting. To ensure that our customers receive sustainable and good quality produce, our food is mostly locally farmed products from our own farm in Ssezibwa east of Mukono.
                </p>
                <p className="mb-4">
                  At the farm we grow our own vegetables and rear pigs, cows, chickens and local fish. Our skilled team is our biggest asset and together we are eager to give our guests a peaceful and stress free stay. Our restaurant and staff serves to all your needs. As we have a conference hall we also arrange meetings or big banquets.
                </p>
                <p>
                  Hotel Alvers also has a broad network of reliable partners used to international clients such as car, four wheel safari vans rentals with driver, safari lodges and so on. We can suggest an itinerary depending on the length of your stay.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Our History</h3>
                <p className="mb-4">
                  The hotel has been expanding step by step. The name of the hotel is to honour the legacy of Anders &quot;Nille&quot; Alvers, a dear friend from Sweden that lived many years in Uganda and other countries in Africa. He was married to a Kenyan that now lives in Sweden and work for the UN. He had a very big heart. The generosity of him and his family is the reason that we could start some business 25 years ago that we then have managed to develop step by step. Sadly he passed away at a much to young age.
                </p>
                <p className="mb-4">
                  We have many international clients and friends and travel frequently to learn more how to make the stay with us pleasant and easy.
                </p>
                <p className="mb-4">
                  Next to our farm in Ssezibwa we have also developed a resort, <Link className="font-bold" href={'https://www.riversidewoodsresort.com/'}>Riverside Woods Ssezibwa</Link>, that has a very nice nature around it with a famous waterfall and forest. Here you can enjoy walks in the nature, take a bicycle tour, enjoy a sunset barbecue or just relax with a nice view of the valley.
                </p>
                <p className="font-medium text-gray-900">
                  We look forward to seeing you!
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
