import { motion } from "framer-motion";

interface ExperienceItemProps {
  role: string;
  company: string;
  period: string;
  description?: string;
  index: number;
}

export function ExperienceItem({ role, company, period, description, index }: ExperienceItemProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{ x: 10, transition: { duration: 0.2 } }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative pl-8 pb-8 border-l border-border last:pb-0"
    >
      <div className="absolute left-[-5px] top-0 h-2.5 w-2.5 rounded-full bg-primary group-hover:scale-150 transition-transform" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
        <h3 className="text-xl font-bold font-display">{role}</h3>
        <span className="text-sm font-mono text-muted-foreground bg-secondary px-2 py-1 rounded">
          {period}
        </span>
      </div>
      <div className="text-lg text-primary/80 font-medium mb-2">{company}</div>
      {description && (
        <p className="text-muted-foreground">{description}</p>
      )}
    </motion.div>
  );
}
