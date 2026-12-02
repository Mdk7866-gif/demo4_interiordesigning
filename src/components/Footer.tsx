import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { navigation, studio } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-foam">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_0.9fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/72">
            An Ahmedabad interior studio for homes, workplaces, campuses, and the spaces guests remember.
          </p>
          <p className="mt-4 text-xs tracking-wide text-white/45">
            Demo website. Team, history, and project notes are sample content for client presentations.
          </p>
        </div>
        <div>
          <p className="eyebrow text-white/55">Visit</p>
          <ul className="mt-4 grid gap-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-white/55">Studio</p>
          <p className="mt-4 text-sm text-white/75">{studio.addressNote}</p>
          <a href={`tel:${studio.phoneTel}`} className="mt-2 block text-sm text-white">
            {studio.phoneDisplay}
          </a>
          <a
            href={studio.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex text-sm text-[#e7a08f] underline decoration-white/20 underline-offset-4"
          >
            {studio.mapLabel}
          </a>
          <div className="mt-5">
            <SocialLinks />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 pt-4 pb-24 text-center text-xs text-white/45 sm:px-6">
        © 2026 {studio.name}. Sample presentation site.
      </div>
    </footer>
  );
}
