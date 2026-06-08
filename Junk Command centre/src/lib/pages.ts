import { pages } from "@/content/junk-os-data";

export { pages };

export function getPageBySlug(slug: string) {
  return pages.find((page) => page.slug === slug);
}

export function getCommandCentrePage() {
  const page = getPageBySlug("command-centre");
  if (!page) {
    throw new Error("Missing command-centre content page.");
  }

  return page;
}
