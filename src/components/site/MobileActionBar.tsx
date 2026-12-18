import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { COMPANY, WHATSAPP_URL } from "@/lib/eca";

/**
 * Phone-sized screens: the three actions buyers reach for, pinned to the bottom edge where
 * a thumb can reach them. Hidden from the lg breakpoint, where the header carries "Get a Quote".
 * Its space is reserved by CSS (body padding, see .mobile-action-bar in styles.css) from first
 * paint, so it never shifts the layout.
 */
export function MobileActionBar() {
  return (
    <nav className="mobile-action-bar lg:hidden" aria-label="Quick contact">
      <Link to="/contact/" className="mobile-action mobile-action--primary" data-cta="quote">
        Get a Quote <span aria-hidden="true">→</span>
      </Link>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="mobile-action"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a href={COMPANY.phoneHref} className="mobile-action" aria-label={`Call ${COMPANY.phone}`}>
        <Phone className="size-5" aria-hidden="true" />
        <span>Call</span>
      </a>
    </nav>
  );
}
