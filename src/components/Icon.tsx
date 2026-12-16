import {
  Activity,
  Blocks,
  Bot,
  Brain,
  Cloud,
  Code,
  Cpu,
  Database,
  FileText,
  Gauge,
  GitBranch,
  Github,
  Layers,
  LayoutDashboard,
  Linkedin,
  Mail,
  ScanLine,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/types';

/**
 * Icon registry.
 *
 * Data modules refer to icons by name so content stays free of JSX, while the
 * bundle only ever includes the icons actually registered here.
 */
const registry: Record<IconName, LucideIcon> = {
  activity: Activity,
  blocks: Blocks,
  bot: Bot,
  brain: Brain,
  cloud: Cloud,
  code: Code,
  cpu: Cpu,
  database: Database,
  'file-text': FileText,
  gauge: Gauge,
  'git-branch': GitBranch,
  github: Github,
  layers: Layers,
  'layout-dashboard': LayoutDashboard,
  linkedin: Linkedin,
  mail: Mail,
  'scan-line': ScanLine,
  server: Server,
  shield: Shield,
  'shield-check': ShieldCheck,
  smartphone: Smartphone,
  sparkles: Sparkles,
  terminal: Terminal,
  workflow: Workflow,
};

interface IconProps {
  name: IconName;
  className?: string;
  size?: number;
  strokeWidth?: number;
  'aria-hidden'?: boolean;
}

export function Icon({ name, className, size = 20, strokeWidth = 1.75, ...rest }: IconProps) {
  const Component = registry[name];
  return (
    <Component className={className} size={size} strokeWidth={strokeWidth} aria-hidden {...rest} />
  );
}
