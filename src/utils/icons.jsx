import {
  MapPin,
  GraduationCap,
  Briefcase,
  Globe,
  Sparkles,
  Smartphone,
  BrainCircuit,
  MonitorSmartphone,
  Code2,
  Database,
  Cloud,
  Blocks,
  FileText,
  Mic,
  Bell,
  Coins,
  CalendarDays,
  Network,
  HeartPulse,
  Dumbbell,
  Gamepad2,
  Puzzle,
  Award,
  Medal,
  Building2,
  Rocket,
  Zap,
  GitBranch,
  Terminal,
} from 'lucide-react';

/**
 * Central lookup so content.js can stay framework-agnostic (plain string
 * keys) while components resolve them to real lucide icon components —
 * rendered with currentColor so each one inherits its card's accent.
 */
export const ICONS = {
  // quick facts / about
  location: MapPin,
  graduation: GraduationCap,
  briefcase: Briefcase,
  globe: Globe,
  sparkles: Sparkles,
  mobile: Smartphone,
  brain: BrainCircuit,
  cpu: Code2,

  // stack categories
  'mobile-desktop': MonitorSmartphone,
  languages: Code2,
  'web-apis': Globe,
  database: Database,
  devops: Cloud,
  ai: BrainCircuit,
  blockchain: Blocks,

  // projects
  document: FileText,
  mic: Mic,
  bell: Bell,
  coins: Coins,
  calendar: CalendarDays,
  network: Network,
  health: HeartPulse,
  fitness: Dumbbell,
  game: Gamepad2,
  puzzle: Puzzle,

  // experience / honors
  award: Award,
  medal: Medal,
  building: Building2,
  rocket: Rocket,
  zap: Zap,
  branch: GitBranch,
  terminal: Terminal,
};

export function Icon({ name, ...props }) {
  const Comp = ICONS[name];
  if (!Comp) return null;
  return <Comp strokeWidth={1.75} {...props} />;
}
