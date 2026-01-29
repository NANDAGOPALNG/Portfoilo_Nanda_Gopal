import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
  metrics?: string;
  delay?: number;
}

export function ProjectCard({ title, description, tags, metrics, delay = 0 }: ProjectProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <Card className="h-full flex flex-col hover:border-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] bg-card/40 backdrop-blur-md border-primary/20 relative group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        <CardHeader>
          <div className="flex justify-between items-start mb-2">
            <CardTitle className="text-xl font-display">{title}</CardTitle>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                <Github className="h-4 w-4" />
              </Button>
            </div>
          </div>
          {metrics && (
             <Badge variant="secondary" className="w-fit mb-2 text-primary bg-primary/10 hover:bg-primary/20">
               {metrics}
             </Badge>
          )}
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription className="text-base text-muted-foreground mb-6">
            {description}
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline" className="font-mono text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
