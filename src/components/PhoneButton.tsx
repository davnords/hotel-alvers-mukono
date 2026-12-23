import { Phone } from "lucide-react"
import { WhatsApp } from "@/assets/icons"

export default function PhoneButton({ number, whatsapp }: { number: string; whatsapp?: boolean }) {
  const digits = number.replace(/\D/g, "")
  return (
    <a
      href={whatsapp ? `https://wa.me/${digits}` : `tel:+${digits}`}
      {...(whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-white underline-offset-4 hover:underline"
    >
      {whatsapp ? <WhatsApp className="h-5 w-5" aria-hidden="true" /> : <Phone className="h-[18px] w-[18px]" aria-hidden="true" />}
      {whatsapp ? `WhatsApp ${number}` : number}
    </a>
  )
}
