import type { LucideIcon } from "lucide-react";
import {
  ArrowRightLeft,
  BadgeCheck,
  BarChart3,
  Bot,
  Boxes,
  Building2,
  Cloud,
  Copy,
  Cpu,
  Database,
  FileCheck,
  FileSearch,
  Handshake,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  LineChart,
  Link2,
  Map,
  Megaphone,
  MessageSquare,
  Package,
  Palette,
  Rocket,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  UserCheck,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

/** Slide 6 — “How AAI Can Position It”: one icon per bullet (copy-keyed; do not change strings). */
const POSITIONING_PROMISE_ICONS: Record<string, LucideIcon> = {
  "Move beyond AI pilots into live operations.": Rocket,
  "Connect enterprise knowledge to AI agents.": Link2,
  "Automate repetitive, document-heavy workflows.": Workflow,
  "Keep humans in the loop for trust.": UserCheck,
};

const POSITIONING_CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Enterprise RAG assistants": Database,
  "Document intelligence and extraction": FileSearch,
  "Finance and operations reporting": LineChart,
  "Customer and employee support copilots": MessageSquare,
  "Multi-agent process automation": Bot,
};

const POSITIONING_WHY_ICONS: Record<string, LucideIcon> = {
  "Clear before/after workflow outcomes.": ArrowRightLeft,
  "Faster production path than custom AI builds.": Zap,
  "Proof across regulated and complex industries.": ShieldCheck,
  "Repeatable packages for enterprise sales teams.": Layers,
};

export function DeckPositioningBulletIcon({
  variant,
  text,
}: {
  variant: "promise" | "category" | "why";
  text: string;
}) {
  const map =
    variant === "promise"
      ? POSITIONING_PROMISE_ICONS
      : variant === "category"
        ? POSITIONING_CATEGORY_ICONS
        : POSITIONING_WHY_ICONS;
  const Icon = map[text] ?? Sparkles;
  const tone =
    variant === "why"
      ? "text-[var(--odin-blue)] opacity-[0.9]"
      : "text-[var(--odin-purple)] opacity-[0.88]";
  return <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${tone}`} strokeWidth={1.75} aria-hidden />;
}

/** Minimal connected nodes — OEM / agent abstraction */
export function DeckCoverMotif() {
  return (
    <div className="mx-auto mb-8 flex justify-center" aria-hidden>
      <svg width="220" height="44" viewBox="0 0 220 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[var(--odin-purple)]">
        <path
          d="M28 22h64M128 22h64"
          stroke="currentColor"
          strokeOpacity={0.22}
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        <circle cx="28" cy="22" r="6" fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} />
        <circle cx="110" cy="22" r="8" fill="url(#deck-g1)" stroke="currentColor" strokeOpacity={0.4} strokeWidth={1} />
        <circle cx="192" cy="22" r="6" fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} />
        <circle cx="110" cy="8" r="3" fill="currentColor" fillOpacity={0.35} />
        <circle cx="110" cy="36" r="3" fill="currentColor" fillOpacity={0.2} />
        <path d="M110 14v-4M110 30v4" stroke="currentColor" strokeOpacity={0.2} strokeWidth={1} strokeLinecap="round" />
        <defs>
          <linearGradient id="deck-g1" x1="102" y1="14" x2="118" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7F30D9" stopOpacity={0.2} />
            <stop offset="1" stopColor="#366BFF" stopOpacity={0.25} />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function DeckIconBadge({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[rgba(127,48,217,0.12)] to-[rgba(54,107,255,0.08)] shadow-[inset_0_0_0_1px_rgba(127,48,217,0.1)]">
      <Icon className="h-[18px] w-[18px] text-[var(--odin-purple)]" strokeWidth={1.75} aria-hidden />
    </span>
  );
}

const CAPABILITY_ICONS: Record<string, LucideIcon> = {
  "RAG and Knowledge": Database,
  "AI Agents": Bot,
  "No-Code Automator": Workflow,
  "Chat and Copilot UX": MessageSquare,
  "Enterprise Deployment": Server,
  "Outcome Framework": BarChart3,
};

export function DeckCapabilityIcon({ title }: { title: string }) {
  const Icon = CAPABILITY_ICONS[title] ?? Sparkles;
  return <DeckIconBadge Icon={Icon} />;
}

const OEM_ICONS: Record<string, LucideIcon> = {
  "01": Cpu,
  "02": Palette,
  "03": LineChart,
};

export function DeckOemStepIcon({ step }: { step: string }) {
  const Icon = OEM_ICONS[step] ?? Boxes;
  return <DeckIconBadge Icon={Icon} />;
}

const PILLAR_ICONS: Record<string, LucideIcon> = {
  "OEM engine underneath a partner brand": Boxes,
  "Enterprise proof, not platform theory": BadgeCheck,
  "AWS relevance": Cloud,
};

export function DeckPillarIcon({ title }: { title: string }) {
  const Icon = PILLAR_ICONS[title] ?? Sparkles;
  return <DeckIconBadge Icon={Icon} />;
}

const GTM_ICONS: Record<string, LucideIcon> = {
  Package: Package,
  Position: Megaphone,
  Pilot: Rocket,
  Scale: TrendingUp,
};

export function DeckGtmIcon({ title }: { title: string }) {
  const Icon = GTM_ICONS[title] ?? Target;
  return <DeckIconBadge Icon={Icon} />;
}

const AWS_LAYER_ICONS: LucideIcon[] = [Users, LayoutTemplate, Cpu, Cloud];

export function DeckAwsLayerIcon({ index }: { index: number }) {
  const Icon = AWS_LAYER_ICONS[index] ?? Sparkles;
  return <DeckIconBadge Icon={Icon} />;
}

const WHY_ICONS: LucideIcon[] = [TrendingUp, Copy, Shield];

export function DeckWhyAwsIcon({ index }: { index: number }) {
  const Icon = WHY_ICONS[index] ?? Sparkles;
  return <DeckIconBadge Icon={Icon} />;
}

const NEXT_ICONS: LucideIcon[] = [Megaphone, Map, Handshake, FileCheck];

export function DeckNextStepIcon({ index }: { index: number }) {
  const Icon = NEXT_ICONS[index] ?? Sparkles;
  return <DeckIconBadge Icon={Icon} />;
}

const PROOF_METRIC_ICONS: LucideIcon[] = [Building2, Timer, Zap];

export function DeckProofMetricIcon({ index }: { index: number }) {
  const Icon = PROOF_METRIC_ICONS[index] ?? Sparkles;
  return (
    <div className="mb-2 flex justify-center">
      <Icon className="h-5 w-5 text-[var(--odin-purple)] opacity-70" strokeWidth={1.6} aria-hidden />
    </div>
  );
}

/** Subtle corner accent for case-study hero */
export function DeckCaseStudyWatermark() {
  return (
    <div className="pointer-events-none absolute right-3 top-3 opacity-[0.14]" aria-hidden>
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none" className="text-[var(--odin-blue)]">
        <circle cx="36" cy="36" r="28" stroke="currentColor" strokeWidth={0.75} />
        <circle cx="36" cy="36" r="18" stroke="currentColor" strokeWidth={0.5} strokeDasharray="3 4" />
        <path d="M20 36h32M36 20v32" stroke="currentColor" strokeWidth={0.5} strokeOpacity={0.6} />
      </svg>
    </div>
  );
}

export function DeckPositioningHeaderIcon({ variant }: { variant: "promise" | "categories" | "why" }) {
  const Icon = variant === "promise" ? Target : variant === "categories" ? LayoutGrid : TrendingUp;
  return (
    <span className="mb-3 inline-flex">
      <DeckIconBadge Icon={Icon} />
    </span>
  );
}
