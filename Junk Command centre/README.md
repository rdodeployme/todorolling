# JUNK OS

JUNK OS is a private internal command centre for running JUNK's growth strategy beyond rented search attention. Google can still capture demand; JUNK OS organises everything around it: ideas, projects, service lines, councils, territories, outreach, CRM, content, assets, decisions and roadmap.

Built with Next.js, TypeScript, Tailwind and the App Router for Vercel.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Deploy To Vercel

1. Push the repo to GitHub.
2. Create a Vercel project from the repo.
3. Keep the default Next.js settings.
4. Deploy.

Vercel will run install and build automatically.

## Data Model

The operating system data lives in:

```text
src/content/junk-os-data.ts
src/content/types.ts
```

`types.ts` defines the object model:

- `Idea`
- `Project`
- `Opportunity`
- `ServiceLine`
- `Territory`
- `Council`
- `Asset`
- `Decision`
- `MeetingNote`
- `RoadmapItem`
- `CompetitorIntel`
- `InnovationConcept`
- `OutreachProgram`
- `LeadHandling`
- `GoogleLocation`
- `FacebookGroupSystem`
- `ParkingLotItem`

`junk-os-data.ts` contains the seeded records and composes the route pages.

## Add A New Page

Add a new page object to the exported `pages` array in `src/content/junk-os-data.ts`.

Each page needs:

```ts
{
  title: "Roadmap",
  slug: "roadmap",
  navLabel: "Roadmap",
  kind: "opportunities",
  summary: "What this page does."
}
```

Then add a sidebar icon mapping in `src/components/AppShell.tsx` if you want a custom icon. The route will be `/${slug}` through `src/app/[slug]/page.tsx`.

## Add An Idea

Add a record to the `ideas` array in `src/content/junk-os-data.ts`.

Use stable IDs like `idea-storage-partnership`. Always include `nextAction`, `status`, `complexity`, `potentialValue` and safety notes where needed.

## Add A Project

Add a record to the `projects` array.

Every project should include:

- owner
- status
- priority
- next action
- Richard decision needed
- blockers
- related ideas
- related service lines
- related territories
- related assets
- related landing pages
- tasks
- notes
- progress percent

## Add A Service Line

Add a record to `serviceLines`.

Use the feasibility fields:

- target customers
- problem solved
- offer
- collection model
- pricing model
- operational needs
- disposal or processing needs
- proof needed
- content needed
- landing pages needed
- council angle
- B2B angle
- risk notes

## Add A Territory

Add a record to `territories`.

Include councils, suburbs, service lines, business targets, council opportunities, Google location status, Facebook group status, capacity risk and next action.

## Add Assets

Add records to the `assets` array.

Recommended future storage:

```text
public/assets/images
public/assets/videos
public/assets/documents
```

Use `permissionStatus` carefully. Do not mark partnership, customer, job-site or community content as safe to publish unless permission is known.

## Edit Content Safely

- Keep IDs stable once referenced.
- Keep unsafe or legally risky concepts in `parkingLot`.
- Label loose creative ideas as optional tests requiring permission and safety review.
- Use council-safe language for council content: waste diversion, community education, resource recovery, illegal dumping response, reporting, pilot program and landfill reduction.
- Avoid council language like growth hack, cheap leads, dominate or rubbish jobs.
- Do not turn future concepts into active projects until Richard has decided.

## Routes

Current routes:

```text
/
/ideas-inbox
/projects
/opportunities
/service-lines
/territories
/content-engine
/website-pages
/assets
/decisions
/competitor-intel
/innovation-lab
/meeting-notes
```

Additional systems such as Roadmap, Lead Handling & CRM, Outreach Programs, Reviews & Referrals, Facebook Group System, Google Location System, Council Tracker and Parking Lot are rendered as rich modules inside the existing route architecture.
