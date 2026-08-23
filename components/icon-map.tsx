import {
  Target,
  MessageSquare,
  MessageCircle,
  Send,
  Search,
  Share2,
  BarChart3,
  Zap,
  Users,
  ShieldCheck,
  Globe2,
  Workflow,
  Rocket,
  LineChart,
  Layers,
  CheckCircle2,
  Clock,
  Sparkles,
  Building2,
  ShoppingBag,
  Stethoscope,
  GraduationCap,
  Landmark,
  Plane,
  Filter,
  Inbox,
  MousePointerClick,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { IconName } from "@/lib/types";

export const iconMap: Record<IconName, LucideIcon> = {
  Target,
  MessageSquare,
  MessageCircle,
  Send,
  Search,
  Share2,
  BarChart3,
  Zap,
  Users,
  ShieldCheck,
  Globe2,
  Workflow,
  Rocket,
  LineChart,
  Layers,
  CheckCircle2,
  Clock,
  Sparkles,
  Building2,
  ShoppingBag,
  Stethoscope,
  GraduationCap,
  Landmark,
  Plane,
  Filter,
  Inbox,
  MousePointerClick,
  TrendingUp,
};

interface IconProps {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, className, strokeWidth }: IconProps) {
  const Comp = iconMap[name];
  return <Comp className={className} strokeWidth={strokeWidth} />;
}
