import {
  Droplet,
  Wheat,
  Flame,
  HeartHandshake,
  Cross,
  HeartPulse,
  Church,
  type LucideProps,
} from "lucide-react";

const MAP: Record<string, React.ComponentType<LucideProps>> = {
  bautismo: Droplet,
  "primera-comunion": Wheat,
  confirmacion: Flame,
  matrimonio: HeartHandshake,
  reconciliacion: Cross,
  "uncion-enfermos": HeartPulse,
};

export default function SacramentIcon({
  slug,
  ...props
}: { slug: string } & LucideProps) {
  const Icon = MAP[slug] ?? Church;
  return <Icon {...props} />;
}
