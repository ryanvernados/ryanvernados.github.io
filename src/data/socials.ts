import {
    Mail,
    FileText,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import type { ElementType } from "react";

export interface Social {
    label: string;
    href: string;
    icon: ElementType;
    external: boolean;
}

export const socials: Social[] = [
    {
        label: "GitHub",
        href: "https://github.com/ryanvernados",
        icon: FaGithub,
        external: true,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/ryanvernados",
        icon: FaLinkedin,
        external: true,
    },
    {
        label: "Email",
        href: "mailto:ryanvernados@gmail.com",
        icon: Mail,
        external: false,
    },
    {
        label: "Résumé",
        href: "/resume.pdf",
        icon: FileText,
        external: true,
    },
];