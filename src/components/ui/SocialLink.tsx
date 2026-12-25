import type { Social } from "@/data/socials";

export default function SocialLink({
    label,
    href,
    icon: Icon,
    external,
}: Social) {
    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="
                inline-flex items-center gap-2
                text-sm text-muted
                transition-colors duration-200
                hover:text-primary
                focus-visible:text-primary
            "
        >
            <Icon size={18} />

            <span>{label}</span>
        </a>
    );
}