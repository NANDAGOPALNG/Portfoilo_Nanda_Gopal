import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({ title, subtitle, align = "left" }: SectionHeadingProps) {
  return (
    <div className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}>
      <motion.div
        initial={{ opacity: 0, x: align === "center" ? 0 : -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-accent font-mono text-sm tracking-widest uppercase mb-4 block drop-shadow-[0_0_8px_hsl(var(--accent))]">
          {subtitle}
        </span>
        <h2 className="text-4xl md:text-6xl font-black font-display text-white mb-4 tracking-tighter uppercase italic">
          {title}
        </h2>
        <div className={`h-1.5 w-24 bg-gradient-to-r from-primary to-accent rounded-full ${align === "center" ? "mx-auto" : ""} neon-glow`} />
      </motion.div>
    </div>
  );
}
