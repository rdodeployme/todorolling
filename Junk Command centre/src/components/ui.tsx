import clsx from "clsx";
import type {
  Asset,
  Decision,
  Opportunity,
  PriorityItem,
  Project,
  ServiceLine,
  Territory
} from "@/content/types";

const statusTone: Record<string, string> = {
  Live: "bg-junk-green text-junk-black border-junk-green",
  Build: "bg-junk-black text-white border-junk-black",
  Ready: "bg-junk-black text-white border-junk-black",
  Active: "bg-junk-black text-white border-junk-black",
  Open: "bg-junk-black text-white border-junk-black",
  Waiting: "bg-white text-junk-black border-zinc-300",
  Draft: "bg-white text-junk-black border-zinc-300",
  Idea: "bg-zinc-100 text-zinc-700 border-zinc-200",
  New: "bg-zinc-100 text-zinc-700 border-zinc-200",
  Future: "bg-zinc-100 text-zinc-700 border-zinc-200",
  Explore: "bg-zinc-100 text-zinc-700 border-zinc-200",
  Research: "bg-white text-junk-black border-zinc-300",
  Qualify: "bg-white text-junk-black border-zinc-300",
  Validate: "bg-white text-junk-black border-zinc-300",
  Partner: "bg-white text-junk-black border-zinc-300",
  Closed: "bg-zinc-100 text-zinc-600 border-zinc-200",
  Needed: "bg-white text-junk-black border-zinc-300",
  Planned: "bg-white text-junk-black border-zinc-300",
  Inbox: "bg-white text-junk-black border-zinc-300",
  Shortlisted: "bg-junk-black text-white border-junk-black",
  "In Progress": "bg-junk-black text-white border-junk-black",
  Converted: "bg-junk-green text-junk-black border-junk-green",
  Parked: "bg-zinc-100 text-zinc-600 border-zinc-200",
  Archived: "bg-zinc-100 text-zinc-600 border-zinc-200",
  Planning: "bg-white text-junk-black border-zinc-300",
  "Build Pilot": "bg-junk-black text-white border-junk-black",
  Blocked: "bg-red-50 text-red-700 border-red-200",
  "Needs Richard": "bg-junk-black text-white border-junk-black",
  "Waiting Access": "bg-white text-junk-black border-zinc-300",
  "Innovation Lab": "bg-zinc-100 text-zinc-700 border-zinc-200",
  Concept: "bg-zinc-100 text-zinc-700 border-zinc-200",
  Ongoing: "bg-white text-junk-black border-zinc-300",
  "Needs Permission": "bg-white text-junk-black border-zinc-300",
  "Permission Needed": "bg-white text-junk-black border-zinc-300",
  "Active / Develop": "bg-junk-black text-white border-junk-black"
};

export function StatusChip({ status }: { status: string }) {
  return (
    <span className={clsx("inline-flex h-6 items-center rounded-full border px-2 text-xs font-semibold", statusTone[status] ?? "bg-white text-junk-black border-zinc-300")}>
      {status}
    </span>
  );
}

export function PriorityChip({ priority }: { priority: string }) {
  const isHigh = priority.toLowerCase().includes("high");
  return (
    <span className={clsx("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold", isHigh ? "bg-junk-green text-junk-black" : "bg-zinc-100 text-zinc-700")}>
      {priority}
    </span>
  );
}

export function SectionCard({
  title,
  action,
  children,
  className
}: {
  title: string;
  action?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={clsx("rounded-lg border border-zinc-200 bg-white p-4 shadow-sm", className)}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-sm font-bold text-junk-black">{title}</h2>
        {action ? <span className="text-xs font-semibold text-zinc-500">{action}</span> : null}
      </div>
      {children}
    </section>
  );
}

export function StatCard({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-3xl font-bold text-junk-black">{value}</p>
        <span className="h-2 w-2 rounded-full bg-junk-green" />
      </div>
      <p className="mt-3 text-sm text-zinc-600">{trend}</p>
    </div>
  );
}

export function ActionBox({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-junk-black bg-junk-black p-4 text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-junk-green">Richard Decision</p>
      <h3 className="mt-3 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm text-zinc-300">{body}</p>
    </div>
  );
}

export function DataTable({
  columns,
  rows
}: {
  columns: string[];
  rows: Array<Array<React.ReactNode>>;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50">
              {columns.map((column) => (
                <th key={column} className="whitespace-nowrap px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-b border-zinc-100 last:border-0">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="min-w-36 px-4 py-3 align-top text-zinc-700 first:font-semibold first:text-junk-black">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function PriorityRow({ item }: { item: PriorityItem }) {
  return (
    <div className="grid gap-3 border-b border-zinc-100 py-3 last:border-0 md:grid-cols-[1.1fr_auto_0.8fr_1.3fr] md:items-center">
      <p className="font-semibold text-junk-black">{item.title}</p>
      <StatusChip status={item.status} />
      <p className="text-sm text-zinc-600">{item.owner}</p>
      <p className="text-sm text-zinc-700">{item.nextAction}</p>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-junk-black">{project.title}</h3>
          <p className="mt-1 text-sm text-zinc-500">Owner: {project.owner}</p>
        </div>
        <StatusChip status={project.status} />
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-zinc-600">{project.description}</p>
      <div className="mt-5 h-2 rounded-full bg-zinc-100">
        <div className="h-2 rounded-full bg-junk-green" style={{ width: `${project.progressPercent}%` }} />
      </div>
      <div className="mt-3 flex items-center justify-between text-xs font-semibold text-zinc-500">
        <span>{project.category}</span>
        <span>{project.progressPercent}%</span>
      </div>
      <p className="mt-4 text-sm text-zinc-700">{project.nextAction}</p>
    </article>
  );
}

export function OpportunityCard({ item }: { item: Opportunity }) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold text-junk-black">{item.title}</h3>
        <StatusChip status={item.status} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <Metric label="Value" value={item.value} />
        <Metric label="Effort" value={item.effort} />
      </div>
      <p className="mt-4 text-sm text-zinc-600">{item.description}</p>
      <p className="mt-4 text-sm font-semibold text-zinc-800">{item.nextAction}</p>
    </article>
  );
}

export function ServiceLineCard({ item }: { item: ServiceLine }) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-bold text-junk-black">{item.title}</h3>
        <StatusChip status={item.status} />
      </div>
      <p className="mt-4 text-sm leading-6 text-zinc-600">{item.description}</p>
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <Metric label="Value" value={item.potential} />
        <Metric label="Next" value={item.nextAction} />
      </div>
    </article>
  );
}

export function TerritoryCard({ item }: { item: Territory }) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold text-junk-black">{item.name}</h3>
        <PriorityChip priority={item.priority} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
        <Metric label="Status" value={item.status} />
        <Metric label="Operator" value={item.operator} />
        <Metric label="Score" value={item.opportunityScore} />
      </div>
    </article>
  );
}

export function DecisionCard({ item }: { item: Decision }) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-zinc-500">{item.date ?? item.area}</p>
          <h3 className="mt-2 font-bold text-junk-black">{item.title}</h3>
        </div>
        {item.status ? <StatusChip status={item.status} /> : null}
      </div>
      <p className="mt-4 text-sm text-zinc-700">{item.followUp}</p>
    </article>
  );
}

export function AssetCard({ item }: { item: Asset }) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex h-28 items-center justify-center rounded-md bg-zinc-100 text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
        {item.type}
      </div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-junk-black">{item.title}</h3>
          <p className="mt-1 text-sm text-zinc-500">{item.category}</p>
        </div>
        <StatusChip status={item.status} />
      </div>
    </article>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-zinc-50 p-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-zinc-800">{value}</p>
    </div>
  );
}
