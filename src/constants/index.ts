import { Icons } from "@/components/icons";
import { siteConfig } from "@/config/site";
import { Bot, Rss } from "lucide-react";

export const NAV_LIST = [
  { label: "Blog", path: "/blog", icon: Rss },
  { label: "Quest", path: "/quest", icon: Bot },
];

export const SOCIALS = [
  // Only include socials that are defined in siteConfig to avoid undefined hrefs
  ...((siteConfig as any).social?.github
    ? [
        {
          label: "Github",
          path: (siteConfig as any).social.github,
          icon: Icons.github,
        },
      ]
    : []),
  ...((siteConfig as any).social?.twitter
    ? [
        {
          label: "Twitter",
          path: (siteConfig as any).social.twitter,
          icon: Icons.x,
        },
      ]
    : []),
];
