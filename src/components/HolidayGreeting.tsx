import Image from "next/image";
import { isChristmas } from "@/lib/season";

// Christmas card under the top bar. The dates are in src/lib/season.ts.

export default function HolidayGreeting() {
  if (!isChristmas()) return null;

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
