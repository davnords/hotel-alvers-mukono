import Image from "next/image";

// Christmas card under the top bar. It disappears by itself at HIDE_FROM (Kampala time).
// Next year: change the two dates (and the picture in public/seasonal if wanted).
const FIRST_DAY = new Date("2026-12-20T00:00:00+03:00");
const HIDE_FROM = new Date("2027-01-07T00:00:00+03:00");

export default function HolidayGreeting() {
  const now = new Date();
  if (now < FIRST_DAY || now >= HIDE_FROM) return null;

  return (
    <section aria-label="Season's greetings" className="bg-[#FBF3E4] sm:px-4 sm:py-6">
      <Image
        src="/seasonal/christmas-2026.jpg"
        alt="Merry Christmas from Hotel Alvers Mukono. Thank you for choosing us. Wishing you joy this festive season. Contact us on WhatsApp: 0752601770"
        width={1080}
        height={610}
        priority
        sizes="(max-width: 768px) 100vw, 768px"
        className="mx-auto h-auto w-full max-w-3xl sm:rounded-lg sm:shadow-md"
      />
    </section>
  );
}
