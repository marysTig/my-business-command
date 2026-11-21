import { MessageCircle, Phone } from "lucide-react";

/**
 * `wa.me` only accepts the international form without "+".
 *
 * A bare local number is ambiguous (an Algerian 06… and a French 06… look the
 * same), so the country decides: the explicit +213/+33 prefix always wins.
 */
export function whatsappHref(phone: unknown, country?: string): string | null {
  let digits = String(phone ?? "").replace(/[^\d+]/g, "");
  const international = /^(\+|00)/.test(digits);
  digits = digits.replace(/^\+/, "").replace(/^00/, "");

  if (digits.startsWith("213")) {
    const rest = digits.slice(3).replace(/^0+/, "");
    return /^[567]\d{8}$/.test(rest) ? `https://wa.me/213${rest}` : null;
  }
  if (digits.startsWith("33")) {
    const rest = digits.slice(2).replace(/^0+/, "");
    return /^[67]\d{8}$/.test(rest) ? `https://wa.me/33${rest}` : null;
  }
  if (international) return null;

  const local = digits.replace(/^0+/, "");
  if (country === "Algérie" && /^[567]\d{8}$/.test(local)) return `https://wa.me/213${local}`;
  if (country === "France" && /^[67]\d{8}$/.test(local)) return `https://wa.me/33${local}`;
  return null;
}

/** Phone cell with a direct WhatsApp chat link when the number is a mobile. */
export function PhoneWithWhatsApp({ value, country }: { value: unknown; country?: string }) {
  const raw = String(value ?? "").trim();
  if (!raw) return <>—</>;
  const href = whatsappHref(raw, country);
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <Phone className="size-3.5 text-muted-foreground" />
      <span>{raw}</span>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          data-testid="lead-whatsapp"
          title={`Ouvrir WhatsApp avec ${raw}`}
          aria-label={`WhatsApp ${raw}`}
          className="inline-flex items-center gap-1 text-emerald-600 hover:underline"
        >
          <MessageCircle className="size-3.5" />
          <span className="text-xs font-medium">WhatsApp</span>
        </a>
      ) : null}
    </span>
  );
}
