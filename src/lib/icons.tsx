import {
  Brain,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Gauge,
  Globe,
  Laptop,
  Layers,
  LayoutDashboard,
  Monitor,
  Network,
  Package,
  Radio,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  UtensilsCrossed,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types/portfolio";

const icons: Record<IconName, LucideIcon> = {
  code: Code2,
  layers: Layers,
  server: Server,
  database: Database,
  radio: Radio,
  workflow: Workflow,
  sparkles: Sparkles,
  gauge: Gauge,
  users: Users,
  git: GitBranch,
  network: Network,
  laptop: Laptop,
  video: Video,
  dashboard: LayoutDashboard,
  package: Package,
  utensils: UtensilsCrossed,
  globe: Globe,
  shield: ShieldCheck,
  brain: Brain,
  monitor: Monitor,
  target: Target,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = icons[name] ?? Cpu;
  return <Cmp aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
