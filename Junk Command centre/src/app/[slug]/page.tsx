import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { PageRenderer } from "@/components/PageRenderer";
import { getPageBySlug, pages } from "@/lib/pages";

export function generateStaticParams() {
  return pages
    .filter((page) => page.slug !== "command-centre")
    .map((page) => ({ slug: page.slug }));
}

export default function ContentPage({ params }: { params: { slug: string } }) {
  const page = getPageBySlug(params.slug);

  if (!page || page.slug === "command-centre") {
    notFound();
  }

  return (
    <AppShell activeSlug={page.slug}>
      <PageRenderer page={page} />
    </AppShell>
  );
}
