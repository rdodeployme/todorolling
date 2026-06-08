export type PageKind =
  | "command"
  | "ideas"
  | "projects"
  | "opportunities"
  | "service-lines"
  | "territories"
  | "content-engine"
  | "website"
  | "assets"
  | "decisions"
  | "intel"
  | "innovation"
  | "notes";

export type Stat = {
  label: string;
  value: string;
  trend: string;
};

export type PriorityItem = {
  title: string;
  status: string;
  owner: string;
  nextAction: string;
};

export type Idea = {
  id: string;
  title: string;
  category: string;
  description: string;
  source: string;
  potentialValue: "High" | "Medium" | "Low" | "Unknown";
  complexity: "High" | "Medium" | "Low";
  status: string;
  relatedProjects: string[];
  relatedServiceLines: string[];
  relatedTerritories: string[];
  relatedAssets: string[];
  addedDate: string;
  nextAction: string;
  notes: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  owner: string;
  status: string;
  priority: "High" | "Medium" | "Low";
  nextAction: string;
  richardDecisionNeeded: string;
  blockers: string[];
  relatedIdeas: string[];
  relatedServiceLines: string[];
  relatedTerritories: string[];
  relatedAssets: string[];
  relatedLandingPages: string[];
  relatedDecisions: string[];
  tasks: string[];
  notes: string[];
  progressPercent: number;
  details?: Record<string, string[]>;
};

export type Opportunity = {
  id: string;
  title: string;
  category: string;
  description: string;
  audience: string;
  value: string;
  effort: string;
  status: string;
  nextAction: string;
  proofNeeded: string[];
  relatedProject: string;
};

export type ServiceLine = {
  id: string;
  title: string;
  description: string;
  targetCustomers: string[];
  problemSolved: string;
  offer: string;
  collectionModel: string;
  pricingModel: string;
  operationalNeeds: string[];
  disposalOrProcessingNeeds: string[];
  proofNeeded: string[];
  contentNeeded: string[];
  landingPagesNeeded: string[];
  councilAngle: string;
  b2bAngle: string;
  riskNotes: string;
  status: string;
  priority: "High" | "Medium" | "Low";
  potential: string;
  nextAction: string;
};

export type Territory = {
  id: string;
  name: string;
  state: string;
  status: string;
  priority: "High" | "Medium" | "Low";
  operator: string;
  councils: string[];
  suburbs: string[];
  serviceLines: string[];
  businessTargets: string[];
  councilOpportunities: string[];
  contentOpportunities: string[];
  googleLocationStatus: string;
  facebookGroupStatus: string;
  capacityRisk: string;
  nextAction: string;
  opportunityScore: string;
};

export type Council = {
  id: string;
  name: string;
  territory: string;
  problemAngles: string[];
  pilotIdeas: string[];
  proofNeeded: string[];
  status: string;
  contact: string;
  nextAction: string;
};

export type Asset = {
  id: string;
  title: string;
  type: "Image" | "Video" | "PDF" | "Document" | "Screenshot" | "Script" | "Landing Page" | "Report";
  category: string;
  status: string;
  relatedProjects: string[];
  relatedServiceLines: string[];
  relatedTerritories: string[];
  permissionStatus: string;
  notes: string;
};

export type Decision = {
  id: string;
  date: string;
  title: string;
  area: string;
  status: string;
  decisionNeeded: string;
  outcome: string;
  reason: string;
  followUp: string;
  owner: string;
};

export type MeetingNote = {
  id: string;
  date: string;
  people: string[];
  summary: string;
  ideas: string[];
  decisions: string[];
  actions: string[];
  followUps: string[];
};

export type RoadmapItem = {
  id: string;
  phase: string;
  title: string;
  description: string;
  category: string;
  status: string;
  dependency: string;
  owner: string;
  nextAction: string;
};

export type CompetitorIntel = {
  id: string;
  title: string;
  competitor: string;
  category: string;
  source: string;
  insight: string;
  screenshot: string;
  takeaway: string;
  action: string;
};

export type InnovationConcept = {
  id: string;
  title: string;
  status: string;
  description: string;
  value: string;
  complexity: string;
  risk: string;
  nextAction: string;
};

export type WebsitePage = {
  id: string;
  title: string;
  audience: string;
  purpose: string;
  status: string;
  cta: string;
  offer: string;
  note?: string;
};

export type ContentAssetPlan = {
  id: string;
  title: string;
  purpose: string;
  format: string[];
  use: string[];
  status: string;
  nextAction: string;
};

export type ReuseMatrixItem = {
  asset: string;
  website: string;
  meta: string;
  fbGroups: string;
  councilOutreach: string;
  b2bOutreach: string;
  operatorTraining: string;
};

export type OutreachProgram = {
  id: string;
  title: string;
  problem: string;
  offer: string;
  assetsNeeded: string[];
  status: string;
  nextAction: string;
};

export type LeadStage = {
  title: string;
  description: string;
};

export type LeadHandling = {
  stages: LeadStage[];
  fields: string[];
  sla: string[];
  hubspotStatus: string;
  segments: string[];
  campaigns: string[];
};

export type ReviewReferralTactic = {
  title: string;
  description: string;
  status: string;
  nextAction: string;
};

export type FacebookGroupSystem = {
  fields: string[];
  groupTypes: string[];
  contentIdeas: string[];
  starterGroups: Array<{
    territory: string;
    councilOrSuburb: string;
    groupType: string;
    status: string;
    nextPost: string;
  }>;
};

export type GoogleLocation = {
  brand: string;
  location: string;
  exists: string;
  verified: string;
  accessOwner: string;
  servicesAdded: string;
  photosUploaded: string;
  weeklyPostingOwner: string;
  reviews: string;
  missingInfo: string;
  nextAction: string;
};

export type ParkingLotItem = {
  title: string;
  reason: string;
  status: string;
  safetyNote: string;
  nextAction: string;
};

export type JunkPage = {
  title: string;
  slug: string;
  navLabel: string;
  kind: PageKind;
  summary: string;
  richSummary?: string;
  decisionPrompt?: string;
  stats?: Stat[];
  priorities?: PriorityItem[];
  whatRyanShouldWorkOnNext?: string[];
  ideas?: Idea[];
  projects?: Project[];
  opportunities?: Opportunity[];
  serviceLines?: ServiceLine[];
  territories?: Territory[];
  councils?: Council[];
  contentPlans?: ContentAssetPlan[];
  reuseMatrix?: ReuseMatrixItem[];
  websitePages?: WebsitePage[];
  assets?: Asset[];
  decisions?: Decision[];
  roadmap?: RoadmapItem[];
  intel?: CompetitorIntel[];
  innovation?: InnovationConcept[];
  meetingNotes?: MeetingNote[];
  outreachPrograms?: OutreachProgram[];
  leadHandling?: LeadHandling;
  reviewReferralTactics?: ReviewReferralTactic[];
  facebookGroupSystem?: FacebookGroupSystem;
  googleLocations?: GoogleLocation[];
  parkingLot?: ParkingLotItem[];
};

export type JunkOSData = {
  pages: JunkPage[];
};
