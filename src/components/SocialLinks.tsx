import { FacebookIcon } from "@/components/social_media_icon/FacebookIcon";
import { InstagramIcon } from "@/components/social_media_icon/InstagramIcon";
import { LinkedInIcon } from "@/components/social_media_icon/LinkedInIcon";
import { socialLinks } from "@/data/site";

const icons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
} as const;

export function SocialLinks() {
  return (
    <ul className="flex items-center gap-2.5">
      {socialLinks.map((link) => {
        const Icon = icons[link.platform];
        return (
          <li key={link.platform}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-foam"
            >
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
