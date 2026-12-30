import type { IconType } from "react-icons";
import { FaNodeJs, FaReact } from "react-icons/fa";
import { SiAmazonwebservices, SiFirebase, SiFlutter, SiNextdotjs, SiPostgresql, SiPrisma, SiTypescript } from "react-icons/si";

// One-colour logos for the names in `tools` (lib/content.ts). They take the text colour,
// so they change with the section like the words do. A name without a logo here shows as text only.
const LOGOS: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  React: FaReact,
  TypeScript: SiTypescript,
  "Node.js": FaNodeJs,
  Prisma: SiPrisma,
  PostgreSQL: SiPostgresql,
  Flutter: SiFlutter,
  Firebase: SiFirebase,
  AWS: SiAmazonwebservices,
};

export default function ToolLogo({ name }: { name: string }) {
  const Logo = LOGOS[name];
  return Logo ? <Logo aria-hidden="true" focusable="false" /> : null;
}
