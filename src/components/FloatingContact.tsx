import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./social_media_icon/quick-contact-icons";
import "./floating-contact.css";

const instagramUrl = "https://www.instagram.com/interiordesignmag";

type FloatingContactProps = {
  phoneTel: string;
  phoneDisplay: string;
  whatsappHref: string;
};

export function FloatingContact({ phoneTel, phoneDisplay, whatsappHref }: FloatingContactProps) {
  return (
    <aside aria-label="Quick contact" className="demo-quick-contact">
      <a
        className="demo-quick-contact-button demo-quick-contact-instagram"
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Interior Design magazine on Instagram"
        title="Interior Design magazine on Instagram"
      >
        <InstagramIcon />
      </a>
      <div className="demo-quick-contact-stack">
        <a
          className="demo-quick-contact-button demo-quick-contact-whatsapp"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp at ${phoneDisplay}`}
          title="Chat on WhatsApp"
        >
          <WhatsAppIcon />
        </a>
        <a
          className="demo-quick-contact-button demo-quick-contact-phone"
          href={`tel:${phoneTel}`}
          aria-label={`Call ${phoneDisplay}`}
          title={`Call ${phoneDisplay}`}
        >
          <PhoneIcon />
        </a>
      </div>
    </aside>
  );
}
