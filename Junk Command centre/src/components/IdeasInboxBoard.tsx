"use client";

import { useMemo, useState } from "react";
import type { Idea } from "@/content/types";
import { StatusChip, PriorityChip } from "@/components/ui";

const mockupLabels: Record<string, string> = {
  Council: "Council Pilot Canvas",
  Partnership: "Partner Offer Mockup",
  Marketing: "Campaign Sketch",
  "Service Line": "Service Offer Mockup",
  "Referral / Retention": "Leave-Behind Card",
  "Guerrilla / Local Presence": "Safety Review Board",
  "CRM / Reactivation": "CRM Sequence Mockup",
  "Product / Website": "Product Concept Mockup",
  Website: "Landing Page Mockup",
  Product: "Workflow Mockup",
  Community: "Local Group System",
  "Local SEO": "Location Ops Card",
  Content: "Storyboard Mockup",
  "Content / Service Line": "Video Storyboard",
  "Local Presence": "Permission Review",
  Referral: "Referral Flow",
  "Councils / Website": "Council Page Mockup",
  "Website / Booking": "Booking Flow Mockup",
  "Pricing / Website": "Pricing Logic Mockup",
  "B2B Growth": "Outreach Sequence"
};

export function IdeasInboxBoard({ ideas }: { ideas: Idea[] }) {
  const [selectedId, setSelectedId] = useState(ideas[0]?.id ?? "");
  const selectedIdea = useMemo(() => ideas.find((idea) => idea.id === selectedId) ?? ideas[0], [ideas, selectedId]);

  if (!selectedIdea) return null;

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_420px]">
      <section className="grid gap-3 md:grid-cols-2">
        {ideas.map((idea) => (
          <button
            key={idea.id}
            type="button"
            onClick={() => setSelectedId(idea.id)}
            className={`rounded-lg border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
              selectedIdea.id === idea.id ? "border-junk-black ring-2 ring-junk-green/40" : "border-zinc-200"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">{idea.category}</p>
                <h3 className="mt-2 font-bold text-junk-black">{idea.title}</h3>
              </div>
              <StatusChip status={idea.status} />
            </div>
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-600">{idea.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <PriorityChip priority={idea.potentialValue} />
              <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-semibold text-zinc-600">{idea.complexity} complexity</span>
            </div>
            <p className="mt-4 text-sm font-semibold text-zinc-800">{idea.nextAction}</p>
          </button>
        ))}
      </section>

      <aside className="sticky top-4 self-start rounded-lg border border-zinc-200 bg-white p-4 shadow-command">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">Idea Mockup</p>
        <div className="mt-4 rounded-lg border border-junk-black bg-junk-black p-5 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-junk-green">{mockupLabels[selectedIdea.category] ?? "Concept Mockup"}</p>
          <h2 className="mt-3 text-2xl font-black">{selectedIdea.title}</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-300">{selectedIdea.description}</p>
        </div>

        <div className="mt-4 grid gap-3">
          <MockupPanel title="What This Could Become" items={buildMockupItems(selectedIdea)} />
          <MockupPanel title="Next Action" items={[selectedIdea.nextAction]} />
          <MockupPanel title="Related Projects" items={selectedIdea.relatedProjects} empty="No project linked yet" />
          <MockupPanel title="Related Assets" items={selectedIdea.relatedAssets} empty="No asset linked yet" />
        </div>

        <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">Notes</p>
          <p className="mt-2 text-sm leading-6 text-zinc-700">{selectedIdea.notes}</p>
        </div>
      </aside>
    </div>
  );
}

function MockupPanel({ title, items, empty = "None recorded" }: { title: string; items: string[]; empty?: string }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">{title}</p>
      <ul className="mt-2 grid gap-2 text-sm text-zinc-700">
        {items.length ? items.map((item) => <li key={item}>{formatId(item)}</li>) : <li>{empty}</li>}
      </ul>
    </div>
  );
}

function buildMockupItems(idea: Idea) {
  if (idea.status === "Parking Lot") {
    return ["Permission and safety review", "Brand-risk note", "Optional test boundary"];
  }

  if (idea.category.includes("Website") || idea.category.includes("Product")) {
    return ["Landing page or flow", "CTA and capture step", "Proof/risk notes"];
  }

  if (idea.category.includes("Council")) {
    return ["Pilot offer", "Council-safe language", "Proof and reporting needs"];
  }

  if (idea.category.includes("Content")) {
    return ["Storyboard", "Shot list", "Reuse plan"];
  }

  if (idea.category.includes("Service Line")) {
    return ["Offer card", "Target customers", "Feasibility checklist"];
  }

  if (idea.category.includes("CRM") || idea.category.includes("Referral")) {
    return ["Audience segment", "Offer", "Follow-up trigger"];
  }

  return ["Offer", "Audience", "First validation step"];
}

function formatId(value: string) {
  return value
    .replace(/^(project|service|territory|asset|idea)-/, "")
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
