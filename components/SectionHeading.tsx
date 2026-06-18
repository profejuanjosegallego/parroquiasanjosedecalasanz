import { Cross } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const alignCls =
    align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col ${alignCls}`}>
      {eyebrow && (
        <span
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.3em] ${
            light ? "text-gold-400" : "text-gold-600"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl font-semibold sm:text-4xl ${
          light ? "text-champagne-50" : "text-coffee-700"
        }`}
      >
        {title}
      </h2>
      <div className={`divider-gold my-4 ${align === "left" ? "justify-start" : ""}`}>
        <Cross className="h-3.5 w-3.5" strokeWidth={2.5} />
      </div>
      {subtitle && (
        <p
          className={`max-w-2xl text-lg ${
            light ? "text-champagne-100/85" : "text-coffee-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
