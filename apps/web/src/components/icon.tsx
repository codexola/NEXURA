import {
  BrainCircuit,
  Code2,
  Layers,
  Smartphone,
  Cloud,
  Compass,
  Target,
  Globe2,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const registry: Record<string, LucideIcon> = {
  BrainCircuit,
  Code2,
  Layers,
  Smartphone,
  Cloud,
  Compass,
  Target,
  Globe2,
  ShieldCheck,
  Sparkles,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = registry[name] ?? Sparkles;
  return <Cmp className={className} aria-hidden />;
}
