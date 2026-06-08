import type { JunkPage } from "@/content/types";
import { ActionBox, SectionCard } from "@/components/ui";

export function PageTemplate({
  page,
  children
}: {
  page: JunkPage;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid gap-4">
      <section className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">{page.navLabel}</p>
          <h1 className="mt-3 text-3xl font-black text-junk-black md:text-4xl">{page.title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-600">{page.summary}</p>
        </div>
        <ActionBox title="Decision Lens" body={page.decisionPrompt ?? "What needs to become action next?"} />
      </section>
      {children ?? <PlaceholderPage page={page} />}
    </div>
  );
}

export function PlaceholderPage({ page }: { page: JunkPage }) {
  return (
    <SectionCard title={`${page.title} Workspace`} action="Placeholder">
      <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-6">
        <p className="text-sm font-semibold text-junk-black">This page is connected to the content system.</p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">
          Add structured content for this page in <span className="font-semibold text-junk-black">src/content/junk-os-data.ts</span>, and it will render through the shared JUNK OS layout.
        </p>
      </div>
    </SectionCard>
  );
}
