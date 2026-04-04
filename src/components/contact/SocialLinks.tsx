import { SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

function EbayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M5.71 7.85c-2.78 0-4.17 1.52-4.17 3.72 0 2.56 1.73 3.74 4.43 3.74 1.45 0 2.95-.29 2.95-.29v-1.4s-1.28.31-2.68.31c-1.61 0-3.07-.52-3.22-2.08h6.1v-.83c0-1.54-.73-3.17-3.41-3.17zm-1.87 2.94c.19-1.16 1.03-1.73 1.93-1.73 1.13 0 1.72.68 1.72 1.73H3.84zm7.72-5.74v10.17h1.73v-.42s.97.56 2.3.56c2.4 0 3.7-1.63 3.7-3.8 0-2.04-1.32-3.71-3.6-3.71-1.41 0-2.35.52-2.35.52V5.05h-1.78zm3.58 4.27c1.37 0 2.19 1.06 2.19 2.46 0 1.48-.88 2.51-2.22 2.51-.95 0-1.65-.42-1.65-.42V9.77s.71-.45 1.68-.45zm5.58.56v5.34h1.78v-3.29c0-1.37.93-1.85 1.62-1.85.29 0 .52.04.52.04V7.89s-.18-.04-.41-.04c-.85 0-1.6.56-1.8 1.38h-.04v-1.24h-1.67z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ebay: EbayIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
};

export default function SocialLinks({ compact }: { compact?: boolean }) {
  return (
    <div className={cn("flex", compact ? "gap-3" : "gap-4")}>
      {Object.values(SOCIAL_LINKS).map((link) => {
        const Icon = ICONS[link.icon];
        return (
          <a
            key={link.icon}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-2 border border-hh-green/30 rounded-lg transition-all hover:border-hh-green hover:neon-glow-sm",
              compact
                ? "p-2"
                : "px-4 py-3 bg-hh-gray"
            )}
            title={link.label}
          >
            {Icon && <Icon className={cn("text-hh-green", compact ? "w-5 h-5" : "w-6 h-6")} />}
            {!compact && (
              <span className="text-sm font-semibold text-white">{link.label}</span>
            )}
          </a>
        );
      })}
    </div>
  );
}
