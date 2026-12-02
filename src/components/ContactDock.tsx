import { studio } from "@/data/site";

export function ContactDock() {
  return (
    <div className="contact-dock">
      <a
        href={studio.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${studio.name} on WhatsApp`}
        title="Chat on WhatsApp"
        className="dock-button bg-[#25d366] text-white"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.15c-.24.68-1.2 1.24-1.96 1.4-.52.11-1.2.2-3.48-.75-2.92-1.21-4.8-4.18-4.95-4.38-.14-.19-1.18-1.56-1.18-2.98s.75-2.11 1.01-2.4c.26-.29.57-.36.76-.36h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.56.17.27.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.67.79 1.96.93.29.14.48.22.55.34.07.12.07.7-.17 1.38z"
          />
        </svg>
      </a>
      <a href={`tel:${studio.phoneTel}`} aria-label={`Call ${studio.name} at ${studio.phoneDisplay}`} title={`Call ${studio.phoneDisplay}`} className="dock-button bg-clay text-white">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path
            fill="currentColor"
            d="M7.1 3.6c.4-.4 1-.5 1.5-.3l2.1.9c.5.2.8.7.8 1.3l-.2 2.3c0 .5-.3 1-.8 1.2l-1.3.6a12.2 12.2 0 0 0 5.5 5.5l.6-1.3c.2-.5.7-.8 1.2-.8l2.3-.2c.6 0 1.1.3 1.3.8l.9 2.1c.2.5.1 1.1-.3 1.5l-1.5 1.5c-.4.4-1 .6-1.6.5C10.7 19.8 4.2 13.3 3.6 6.7c-.1-.6.1-1.2.5-1.6l1.5-1.5z"
          />
        </svg>
      </a>
    </div>
  );
}
