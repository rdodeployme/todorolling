import type { JunkPage, Project } from "@/content/types";
import { IdeasInboxBoard } from "@/components/IdeasInboxBoard";
import { PageTemplate, PlaceholderPage } from "@/components/PageTemplate";
import {
  AssetCard,
  DataTable,
  DecisionCard,
  OpportunityCard,
  ProjectCard,
  SectionCard,
  ServiceLineCard,
  StatusChip,
  PriorityChip,
  TerritoryCard
} from "@/components/ui";

export function PageRenderer({ page }: { page: JunkPage }) {
  return <PageTemplate page={page}>{renderPageBody(page)}</PageTemplate>;
}

function renderPageBody(page: JunkPage) {
  switch (page.kind) {
    case "ideas":
      return (
        <>
          <IdeasInboxBoard ideas={page.ideas ?? []} />
          <ParkingLotModule page={page} />
        </>
      );
    case "projects":
      return (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {page.projects?.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
          <ProjectDetailList projects={page.projects ?? []} />
        </>
      );
    case "opportunities":
      return (
        <>
          <CardGrid>{page.opportunities?.map((item) => <OpportunityCard key={item.id} item={item} />)}</CardGrid>
          <RoadmapModule page={page} />
          <LeadHandlingModule page={page} />
          <OutreachModule page={page} />
          <ReviewsModule page={page} />
        </>
      );
    case "service-lines":
      return (
        <div className="grid gap-4">
          <CardGrid>{page.serviceLines?.map((item) => <ServiceLineCard key={item.id} item={item} />)}</CardGrid>
          <ServiceLineDetailGrid page={page} />
        </div>
      );
    case "territories":
      return (
        <div className="grid gap-4">
          <div className="grid gap-4 xl:grid-cols-[1fr_380px]">
            <CardGrid>{page.territories?.map((item) => <TerritoryCard key={item.id} item={item} />)}</CardGrid>
            <AustraliaMapPlaceholder />
          </div>
          <CouncilTrackerModule page={page} />
          <GoogleLocationModule page={page} />
          <FacebookGroupModule page={page} />
        </div>
      );
    case "content-engine":
      return (
        <>
          <CardGrid>
            {page.contentPlans?.map((item, index) => (
              <article key={item.id} className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-junk-black text-sm font-bold text-junk-green">{index + 1}</span>
                  <StatusChip status={item.status} />
                </div>
                <h3 className="mt-4 font-bold text-junk-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{item.purpose}</p>
                <TagList title="Format" items={item.format} />
                <TagList title="Use" items={item.use} />
                <p className="mt-4 text-sm font-semibold text-zinc-800">{item.nextAction}</p>
              </article>
            ))}
          </CardGrid>
          <ReuseMatrixModule page={page} />
        </>
      );
    case "website":
      return (
        <CardGrid>
          {page.websitePages?.map((item) => (
            <article key={item.id} className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">{item.audience}</p>
                  <h3 className="mt-2 font-bold text-junk-black">{item.title}</h3>
                </div>
                <StatusChip status={item.status} />
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-600">{item.purpose}</p>
              <div className="mt-4 rounded-md bg-zinc-50 p-3 text-sm">
                <p className="font-semibold text-junk-black">{item.offer}</p>
                <p className="mt-1 text-zinc-600">CTA: {item.cta}</p>
                {item.note ? <p className="mt-2 text-zinc-500">{item.note}</p> : null}
              </div>
            </article>
          ))}
        </CardGrid>
      );
    case "assets":
      return <CardGrid>{page.assets?.map((item) => <AssetCard key={item.id} item={item} />)}</CardGrid>;
    case "decisions":
      return (
        <>
          <CardGrid>{page.decisions?.map((item) => <DecisionCard key={item.id} item={item} />)}</CardGrid>
          <DataTable
            columns={["Date", "Decision Needed", "Area", "Status", "Reason", "Follow Up", "Owner"]}
            rows={(page.decisions ?? []).map((item) => [
              item.date,
              item.decisionNeeded,
              item.area,
              <StatusChip key={item.id} status={item.status} />,
              item.reason,
              item.followUp,
              item.owner
            ])}
          />
        </>
      );
    case "intel":
      return (
        <CardGrid>
          {page.intel?.map((item) => (
            <article key={item.id} className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">{item.competitor} / {item.category}</p>
              <h3 className="mt-3 font-bold text-junk-black">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">{item.insight}</p>
              <p className="mt-4 rounded-md bg-zinc-50 p-3 text-sm font-semibold text-junk-black">{item.takeaway}</p>
              <p className="mt-3 text-sm text-zinc-700">{item.action}</p>
            </article>
          ))}
        </CardGrid>
      );
    case "innovation":
      return (
        <>
          <CardGrid>
            {page.innovation?.map((item) => (
              <article key={item.id} className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-junk-black">{item.title}</h3>
                  <StatusChip status={item.status} />
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{item.description}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Metric label="Value" value={item.value} />
                  <Metric label="Complexity" value={item.complexity} />
                </div>
                <p className="mt-4 text-sm text-zinc-600">Risk: {item.risk}</p>
                <p className="mt-2 text-sm font-semibold text-zinc-800">{item.nextAction}</p>
              </article>
            ))}
          </CardGrid>
          <ParkingLotModule page={page} />
        </>
      );
    case "notes":
      return (
        <CardGrid>
          {page.meetingNotes?.map((note) => (
            <article key={note.id} className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">{note.date} / {note.people.join(", ")}</p>
              <h3 className="mt-3 font-bold text-junk-black">{note.summary}</h3>
              <TagList title="Ideas" items={note.ideas} />
              <TagList title="Decisions" items={note.decisions} />
              <TagList title="Actions" items={note.actions} />
              <TagList title="Follow Ups" items={note.followUps} />
            </article>
          ))}
        </CardGrid>
      );
    default:
      return <PlaceholderPage page={page} />;
  }
}

function ProjectDetailList({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-4">
      {projects.map((project) => (
        <SectionCard key={project.id} title={`${project.title} Detail`} action={project.category}>
          <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusChip status={project.status} />
                <PriorityChip priority={project.priority} />
                <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-semibold text-zinc-600">Owner: {project.owner}</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-700">{project.description}</p>
              <div className="mt-5 h-2 rounded-full bg-zinc-100">
                <div className="h-2 rounded-full bg-junk-green" style={{ width: `${project.progressPercent}%` }} />
              </div>
              <p className="mt-4 text-sm font-semibold text-junk-black">Next: {project.nextAction}</p>
              <div className="mt-4 rounded-lg border border-junk-black bg-junk-black p-4 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-junk-green">Richard Decision Needed</p>
                <p className="mt-2 text-sm leading-6 text-zinc-200">{project.richardDecisionNeeded}</p>
              </div>
            </div>
            <div className="grid gap-3">
              <MiniPanel title="Blockers" items={project.blockers} />
              <MiniPanel title="Related Assets" items={project.relatedAssets} />
              <MiniPanel title="Landing Pages" items={project.relatedLandingPages} />
            </div>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <MiniPanel title="Tasks" items={project.tasks} />
            <MiniPanel title="Notes" items={project.notes} />
            <MiniPanel title="Related Service Lines" items={project.relatedServiceLines} />
          </div>
          {project.details ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {Object.entries(project.details).map(([title, items]) => <MiniPanel key={title} title={title} items={items} />)}
            </div>
          ) : null}
        </SectionCard>
      ))}
    </div>
  );
}

function ServiceLineDetailGrid({ page }: { page: JunkPage }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {page.serviceLines?.map((line) => (
        <SectionCard key={line.id} title={`${line.title} Feasibility`} action={line.status}>
          <p className="text-sm leading-6 text-zinc-700">{line.problemSolved}</p>
          <div className="mt-4 grid gap-3">
            <Metric label="Offer" value={line.offer} />
            <Metric label="Collection Model" value={line.collectionModel} />
            <Metric label="Pricing Model" value={line.pricingModel} />
            <Metric label="Risk" value={line.riskNotes} />
          </div>
          <TagList title="Target Customers" items={line.targetCustomers} />
          <TagList title="Proof Needed" items={line.proofNeeded} />
          <TagList title="Landing Pages Needed" items={line.landingPagesNeeded} />
        </SectionCard>
      ))}
    </div>
  );
}

function RoadmapModule({ page }: { page: JunkPage }) {
  if (!page.roadmap?.length) return null;
  return (
    <SectionCard title="Roadmap" action="Phase view">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {page.roadmap.map((item) => (
          <article key={item.id} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-500">{item.phase}</p>
              <StatusChip status={item.status} />
            </div>
            <h3 className="mt-3 font-bold text-junk-black">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">{item.description}</p>
            <p className="mt-4 text-xs font-semibold text-zinc-500">Dependency: {item.dependency}</p>
            <p className="mt-2 text-sm font-semibold text-zinc-800">{item.nextAction}</p>
          </article>
        ))}
      </div>
    </SectionCard>
  );
}

function LeadHandlingModule({ page }: { page: JunkPage }) {
  if (!page.leadHandling) return null;
  return (
    <SectionCard title="Lead Handling & CRM" action={page.leadHandling.hubspotStatus}>
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {page.leadHandling.stages.map((stage) => (
              <div key={stage.title} className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
                <p className="font-bold text-junk-black">{stage.title}</p>
                <p className="mt-2 text-sm text-zinc-600">{stage.description}</p>
              </div>
            ))}
          </div>
          <TagList title="Fields" items={page.leadHandling.fields} />
        </div>
        <div className="grid gap-3">
          <MiniPanel title="Response SLA" items={page.leadHandling.sla} />
          <MiniPanel title="HubSpot Segments" items={page.leadHandling.segments} />
          <MiniPanel title="Campaigns" items={page.leadHandling.campaigns} />
        </div>
      </div>
    </SectionCard>
  );
}

function OutreachModule({ page }: { page: JunkPage }) {
  if (!page.outreachPrograms?.length) return null;
  return (
    <SectionCard title="Outreach Programs" action="Non-Google growth">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {page.outreachPrograms.map((program) => (
          <article key={program.id} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-bold text-junk-black">{program.title}</h3>
              <StatusChip status={program.status} />
            </div>
            <p className="mt-3 text-sm text-zinc-600">{program.problem}</p>
            <p className="mt-3 text-sm font-semibold text-zinc-800">{program.offer}</p>
            <TagList title="Assets" items={program.assetsNeeded} compact />
            <p className="mt-3 text-sm font-semibold text-junk-black">{program.nextAction}</p>
          </article>
        ))}
      </div>
    </SectionCard>
  );
}

function ReviewsModule({ page }: { page: JunkPage }) {
  if (!page.reviewReferralTactics?.length) return null;
  return (
    <SectionCard title="Reviews & Referrals" action="Retention loop">
      <CardGrid>
        {page.reviewReferralTactics.map((item) => (
          <article key={item.title} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-bold text-junk-black">{item.title}</h3>
              <StatusChip status={item.status} />
            </div>
            <p className="mt-3 text-sm text-zinc-600">{item.description}</p>
            <p className="mt-3 text-sm font-semibold text-zinc-800">{item.nextAction}</p>
          </article>
        ))}
      </CardGrid>
    </SectionCard>
  );
}

function CouncilTrackerModule({ page }: { page: JunkPage }) {
  if (!page.councils?.length) return null;
  return (
    <SectionCard title="Council Tracker" action="Pilot language: waste diversion / education / recovery">
      <DataTable
        columns={["Council", "Territory", "Problem Angle", "Pilot Idea", "Proof Needed", "Status", "Next Action"]}
        rows={page.councils.map((council) => [
          council.name,
          council.territory,
          council.problemAngles.join(", "),
          council.pilotIdeas.join(", "),
          council.proofNeeded.join(", "),
          <StatusChip key={council.id} status={council.status} />,
          council.nextAction
        ])}
      />
    </SectionCard>
  );
}

function GoogleLocationModule({ page }: { page: JunkPage }) {
  if (!page.googleLocations?.length) return null;
  return (
    <SectionCard title="Google Location System" action="Support layer, not whole strategy">
      <DataTable
        columns={["Brand", "Location", "Exists", "Verified", "Access Owner", "Photos", "Weekly Owner", "Next Action"]}
        rows={page.googleLocations.map((location) => [
          location.brand,
          location.location,
          location.exists,
          location.verified,
          location.accessOwner,
          location.photosUploaded,
          location.weeklyPostingOwner,
          location.nextAction
        ])}
      />
    </SectionCard>
  );
}

function FacebookGroupModule({ page }: { page: JunkPage }) {
  if (!page.facebookGroupSystem) return null;
  return (
    <SectionCard title="Facebook Group System" action="Local community distribution">
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <DataTable
          columns={["Territory", "Council/Suburb", "Group Type", "Status", "Next Post"]}
          rows={page.facebookGroupSystem.starterGroups.map((group) => [group.territory, group.councilOrSuburb, group.groupType, group.status, group.nextPost])}
        />
        <div className="grid gap-3">
          <MiniPanel title="Tracker Fields" items={page.facebookGroupSystem.fields} />
          <MiniPanel title="Group Types" items={page.facebookGroupSystem.groupTypes} />
          <MiniPanel title="Content Ideas" items={page.facebookGroupSystem.contentIdeas} />
        </div>
      </div>
    </SectionCard>
  );
}

function ReuseMatrixModule({ page }: { page: JunkPage }) {
  if (!page.reuseMatrix?.length) return null;
  return (
    <SectionCard title="Content Reuse Matrix" action="One asset, many channels">
      <DataTable
        columns={["Asset", "Website", "Meta", "FB Groups", "Council Outreach", "B2B Outreach", "Operator Training"]}
        rows={page.reuseMatrix.map((item) => [item.asset, item.website, item.meta, item.fbGroups, item.councilOutreach, item.b2bOutreach, item.operatorTraining])}
      />
    </SectionCard>
  );
}

function ParkingLotModule({ page }: { page: JunkPage }) {
  if (!page.parkingLot?.length) return null;
  return (
    <SectionCard title="Parking Lot" action="Not approved tactics">
      <CardGrid>
        {page.parkingLot.map((item) => (
          <article key={item.title} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-bold text-junk-black">{item.title}</h3>
              <StatusChip status={item.status} />
            </div>
            <p className="mt-3 text-sm text-zinc-600">{item.reason}</p>
            <p className="mt-3 rounded-md bg-white p-3 text-sm font-semibold text-junk-black">{item.safetyNote}</p>
            <p className="mt-3 text-sm font-semibold text-zinc-800">{item.nextAction}</p>
          </article>
        ))}
      </CardGrid>
    </SectionCard>
  );
}

function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{children}</div>;
}

function TagList({ title, items, compact = false }: { title: string; items: string[]; compact?: boolean }) {
  if (!items.length) return null;
  return (
    <div className={compact ? "mt-3" : "mt-4"}>
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-full bg-white px-2 py-1 text-xs font-semibold text-zinc-600 ring-1 ring-zinc-200">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function MiniPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg bg-zinc-50 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">{title}</p>
      <ul className="mt-2 grid gap-2 text-sm text-zinc-700">
        {items.length ? items.map((item) => <li key={item}>{item}</li>) : <li>None recorded</li>}
      </ul>
    </div>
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

function AustraliaMapPlaceholder() {
  return (
    <section className="rounded-lg border border-zinc-200 bg-junk-black p-5 text-white shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-junk-green">Australia Map</p>
      <div className="mt-5 aspect-[4/3] rounded-lg border border-zinc-800 bg-zinc-950 p-4">
        <div className="relative h-full">
          <span className="absolute left-[62%] top-[58%] h-4 w-4 rounded-full bg-junk-green shadow-[0_0_0_8px_rgba(0,237,0,0.14)]" />
          <span className="absolute left-[55%] top-[45%] h-3 w-3 rounded-full bg-white" />
          <span className="absolute left-[72%] top-[50%] h-3 w-3 rounded-full bg-white" />
          <span className="absolute left-[66%] top-[68%] h-3 w-3 rounded-full bg-white" />
          <div className="absolute inset-x-6 bottom-6 rounded-md border border-zinc-800 bg-junk-black p-3 text-sm text-zinc-300">
            Brisbane, Melbourne, Sydney, Canberra and regional territories are mapped as operational expansion lanes.
          </div>
        </div>
      </div>
    </section>
  );
}
