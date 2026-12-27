import React from "react";
import {
  FacebookIcon,
  WhatsAppIcon,
  InstagramIcon,
  YouTubeIcon,
  DiscordIcon,
  TikTokIcon,
} from "@/socialCustomSVGIcon/SocialCustomSVGIcon";

interface SocialItem {
  label: string;
  href: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  brandColor?: string;
  hoverBg?: string;
  iconClassName?: string;
}

const PRIMARY_SOCIALS: SocialItem[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    Icon: FacebookIcon,
    brandColor: "#1877F2",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/8801742413416",
    Icon: WhatsAppIcon,
    brandColor: "#25D366",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    Icon: InstagramIcon,
    brandColor: "#E4405F",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    Icon: YouTubeIcon,
    brandColor: "#FF0000",
  },
];

const EXTRA_SOCIALS: SocialItem[] = [
  {
    label: "Discord",
    href: "https://discord.gg/Fvyt5a4Y",
    Icon: DiscordIcon,
    brandColor: "#5865F2",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/",
    Icon: TikTokIcon,
    hoverBg: "#000000",
    iconClassName: "text-slate-900 dark:text-white",
  },
];

interface SocialLinksProps {
  className?: string;
  variant?: "default" | "dark";
  includeExtras?: boolean;
}

export default function SocialLinks({
  className = "",
  variant = "default",
  includeExtras = false,
}: SocialLinksProps) {
  const items = includeExtras
    ? [...PRIMARY_SOCIALS, ...EXTRA_SOCIALS]
    : PRIMARY_SOCIALS;

  const tileClasses =
    variant === "dark"
      ? "bg-white/10 border-white/15 hover:border-white/30"
      : "bg-slate-50 dark:bg-[#1f1f1f] border-slate-200 dark:border-[#303030] hover:border-slate-300 dark:hover:border-[#424242]";

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {items.map(({ label, href, Icon, brandColor, hoverBg, iconClassName }) => {
        const bgTint = brandColor ?? hoverBg ?? "#1677ff";
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            style={brandColor ? { color: brandColor } : undefined}
            className={`group/icon relative w-10 h-10 rounded-xl border flex items-center justify-center overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm shadow-xs cursor-pointer ${tileClasses}`}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 opacity-0 group-hover/icon:opacity-10 transition-opacity duration-200"
              style={{ backgroundColor: bgTint }}
            />
            <span
              className={`relative z-10 flex items-center justify-center ${iconClassName ?? ""}`}
              style={brandColor ? { color: brandColor } : undefined}
            >
              <Icon className="w-[19px] h-[19px]" />
            </span>
          </a>
        );
      })}
    </div>
  );
}
