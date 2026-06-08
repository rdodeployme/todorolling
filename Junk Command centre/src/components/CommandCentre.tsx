import type { JunkPage } from "@/content/types";
import { ActionBox, DecisionCard, PriorityRow, SectionCard, StatCard } from "@/components/ui";

export function CommandCentre({ page }: { page: JunkPage }) {
  return (
    <div className="grid gap-4">
      <section className="overflow-hidden rounded-lg border border-zinc-200 bg-junk-black p-6 text-white shadow-command md:p-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-junk-green">Command Centre</p>
          <h1 className="mt-4 text-4xl font-black tracking-normal md:text-6xl">{page.title}</h1>
          <p className="mt-3 text-xl font-semibold text-zinc-100">{page.summary}</p>
          <p className="mt-5 max-w-xl whitespace-pre-line text-base leading-7 text-zinc-300">{page.richSummary}</p>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        {page.stats?.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <SectionCard title="Current Priorities" action="Status / Owner / Next action">
          <div className="grid">
            {page.priorities?.map((item) => <PriorityRow key={item.title} item={item} />)}
          </div>
        </SectionCard>

        <ActionBox title="What Richard Needs To Decide" body="Clear these decisions and the operating system can convert waiting ideas into projects, assets, and execution." />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <SectionCard title="Richard Decisions Needed" action="Waiting on approval">
          <div className="grid gap-3">
            {page.decisions?.map((decision) => <DecisionCard key={decision.title} item={decision} />)}
          </div>
        </SectionCard>

        <SectionCard title="Recently Added Ideas" action="Inbox feed">
          <div className="grid gap-3">
            {page.ideas?.slice(0, 9).map((idea) => (
              <div key={idea.id} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-junk-black">{idea.title}</h3>
                  <span className="rounded-full bg-white px-2 py-1 text-xs font-semibold text-zinc-600">{idea.category}</span>
                </div>
                <p className="mt-3 text-sm text-zinc-600">
                  {idea.potentialValue} value / {idea.complexity} complexity
                </p>
                <p className="mt-2 text-sm font-semibold text-zinc-800">{idea.nextAction}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="What Ryan Should Work On Next" action="Execution queue">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {page.whatRyanShouldWorkOnNext?.map((item, index) => (
            <div key={item} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-junk-black text-sm font-bold text-junk-green">{index + 1}</span>
              <p className="mt-3 text-sm font-semibold text-junk-black">{item}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
