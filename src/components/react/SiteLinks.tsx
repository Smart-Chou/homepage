import {
  BookOpen,
  Brain,
  Cloud,
  Code2,
  Image as ImageIcon,
  Images,
  Link2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export interface SiteLink {
  icon: string;
  name: string;
  link: string;
}

const iconMap: Record<string, typeof Link2> = {
  Blog: BookOpen,
  Brain,
  Cloud,
  ImagesRegular: Images,
  Staylinked: Link2,
  Image: ImageIcon,
  LaptopCode: Code2,
};

export default function SiteLinks({ links }: { links: SiteLink[] }) {
  if (links.length === 0) return null;

  return (
    <nav aria-label="常用站点" className="w-full">
      <ul className="flex list-none flex-wrap justify-center gap-2">
        {links.map((item) => {
          const Icon = iconMap[item.icon] ?? Link2;
          return (
            <li key={item.link}>
              <Button
                asChild
                variant="ghost"
                className="h-auto gap-1.5 rounded-full border border-white/10 bg-white/10 px-3.5 py-1.5 text-white/85 backdrop-blur-sm hover:bg-white/20 hover:text-white"
              >
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.name}
                  className="no-underline hover:no-underline"
                >
                  <Icon className="size-[15px] text-white/70" aria-hidden="true" />
                  <span className="text-[0.85rem]">{item.name}</span>
                </a>
              </Button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
