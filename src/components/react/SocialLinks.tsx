import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export interface SocialLink {
  name: string;
  icon: string;
  tip?: string;
  url: string;
}

export default function SocialLinks({ links }: { links: SocialLink[] }) {
  if (links.length === 0) return null;

  return (
    <TooltipProvider delayDuration={200}>
      <ul
        className="flex list-none flex-wrap justify-center gap-[14px]"
        aria-label="社交链接"
      >
        {links.map((link) => (
          <li key={link.url}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  asChild
                  variant="ghost"
                  className="size-[48px] rounded-full border border-white/10 bg-white/10 p-0 backdrop-blur-[5px] transition-[transform,background-color] duration-300 hover:scale-110 hover:rotate-6 hover:bg-white/20 hover:text-white focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.tip || link.name}
                    className="no-underline hover:no-underline"
                  >
                    <img
                      src={link.icon}
                      alt=""
                      width={26}
                      height={26}
                      loading="lazy"
                      decoding="async"
                      className="size-[26px] object-contain"
                    />
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent className="border border-white/20 bg-black/70 text-white shadow-xl backdrop-blur-md [&>span:last-child]:hidden">
                {link.tip || link.name}
              </TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </TooltipProvider>
  );
}
