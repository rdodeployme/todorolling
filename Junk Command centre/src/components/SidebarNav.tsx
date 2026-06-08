"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  Archive,
  Beaker,
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  FileText,
  FolderKanban,
  Globe2,
  Home,
  Lightbulb,
  Map,
  Megaphone,
  Search
} from "lucide-react";
import clsx from "clsx";

export type SidebarNavItem = {
  href: string;
  label: string;
  slug: string;
};

const icons: Record<string, LucideIcon> = {
  "command-centre": Home,
  "ideas-inbox": Lightbulb,
  projects: FolderKanban,
  opportunities: BriefcaseBusiness,
  "service-lines": ClipboardList,
  territories: Map,
  "content-engine": Megaphone,
  "website-pages": Globe2,
  assets: Archive,
  decisions: FileText,
  "competitor-intel": Search,
  "innovation-lab": Beaker,
  "meeting-notes": Building2
};

export function SidebarNav({ items }: { items: SidebarNavItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="mt-4 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
      {items.map((item) => {
        const Icon = icons[item.slug] ?? FileText;
        const active = item.href === "/" ? pathname === "/" : pathname === item.href;

        return (
          <Link
            key={item.slug}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={clsx(
              "flex min-h-10 items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold transition",
              active ? "bg-white text-junk-black" : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
            )}
          >
            <Icon className={clsx("h-4 w-4", active ? "text-junk-black" : "text-junk-green")} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
