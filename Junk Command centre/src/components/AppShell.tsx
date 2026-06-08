import Link from "next/link";
import { pages } from "@/lib/pages";
import { SidebarNav, type SidebarNavItem } from "@/components/SidebarNav";

export function AppShell({ activeSlug, children }: { activeSlug: string; children: React.ReactNode }) {
  const navItems = pages.map((page) => ({
    href: page.slug === "command-centre" ? "/" : `/${page.slug}`,
    label: page.navLabel,
    slug: page.slug
  }));

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      <Sidebar navItems={navItems} />
      <main className="min-w-0 px-4 pb-8 pt-4 sm:px-6 lg:px-8">
        <Header activeSlug={activeSlug} />
        <div className="mx-auto mt-4 max-w-7xl">{children}</div>
      </main>
    </div>
  );
}

export function Sidebar({ navItems }: { navItems: SidebarNavItem[] }) {
  return (
    <aside className="border-b border-zinc-200 bg-junk-black text-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:border-zinc-800">
      <div className="flex h-full flex-col p-4">
        <Link href="/" className="flex items-center gap-3 rounded-lg px-2 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-junk-green text-sm font-black text-junk-black">J</span>
          <span>
            <span className="block text-sm font-bold">JUNK OS</span>
            <span className="block text-xs text-zinc-400">Private command centre</span>
          </span>
        </Link>
        <SidebarNav items={navItems} />
        <div className="mt-6 hidden rounded-lg border border-zinc-800 bg-zinc-950 p-4 lg:block">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-junk-green">System Rule</p>
          <p className="mt-2 text-sm text-zinc-300">Idea to opportunity to project to asset to execution.</p>
        </div>
      </div>
    </aside>
  );
}

export function Header({ activeSlug }: { activeSlug: string }) {
  const activePage = pages.find((page) => page.slug === activeSlug);

  return (
    <header className="mx-auto flex max-w-7xl flex-col gap-3 rounded-lg border border-zinc-200 bg-white/88 p-4 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">JUNK Growth Operating System</p>
        <h1 className="mt-1 text-xl font-bold text-junk-black">{activePage?.title ?? "JUNK OS"}</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-500 sm:block">Search command centre</div>
        <button className="rounded-md bg-junk-black px-4 py-2 text-sm font-bold text-white">New idea</button>
      </div>
    </header>
  );
}
