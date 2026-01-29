import { motion } from "framer-motion";
import { NavBar } from "@/components/NavBar";
import { ProjectCard } from "@/components/ProjectCard";
import { ExperienceItem } from "@/components/ExperienceItem";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link as ScrollLink } from "react-scroll";
import { Github, Linkedin, Mail, Code2, Terminal, Cpu, Database, Award } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-background to-background">
        {/* Neon Grid Background */}
        <div className="absolute inset-0 bg-grid-neon opacity-20 pointer-events-none" />

        {/* Animated Background Blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full mix-blend-screen filter blur-[120px] animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/30 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/50 text-primary text-sm font-bold mb-8 neon-glow backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              Developer • AI Engineer • Agentic AI Specialist
            </div>

            <h1 className="text-6xl md:text-9xl font-black font-display tracking-tighter leading-none mb-8">
              <span className="text-white">HI, I'M</span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x drop-shadow-[0_0_15px_rgba(168,85,247,0.5)] glitch-text cursor-pointer animate-text-glow">NANDA GOPAL D</span>
            </h1>

            <p className="text-xl md:text-3xl text-muted-foreground max-w-4xl mb-12 font-light tracking-tight leading-relaxed">
              Full-Stack <span className="text-white font-semibold">Developer</span> & <span className="text-primary font-semibold">AI Engineer</span>.
              <br className="hidden md:block" />
              Specializing in <span className="text-accent font-semibold neon-text">Agentic AI</span> & <span className="text-white font-semibold">Intelligent Automations</span>.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <Button size="lg" className="text-lg h-14 px-10 bg-primary hover:bg-primary/80 neon-glow transition-all duration-300" asChild>
                <ScrollLink to="projects" smooth={true} duration={500} className="cursor-pointer">
                  Explore Work
                </ScrollLink>
              </Button>
              <Button size="lg" variant="outline" className="text-lg h-14 px-10 border-accent text-accent hover:bg-accent/10 neon-glow-cyan transition-all duration-300" asChild>
                <ScrollLink to="contact" smooth={true} duration={500} className="cursor-pointer">
                  Get in Touch
                </ScrollLink>
              </Button>
            </div>

            <div className="mt-16 flex gap-8">
              <a href="https://github.com/NANDAGOPALNG" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-secondary border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300 hover:scale-110 neon-glow">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/nanda-gopal-d-1b623229b/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-secondary border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300 hover:scale-110 neon-glow">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://leetcode.com/u/NANDAGOPALNG/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-secondary border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300 hover:scale-110 neon-glow">
                <SiLeetcode className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-secondary/20 relative">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="About Me" subtitle="My Journey" />

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am a final-year Computer Science Engineering student passionate about building practical AI systems. My work focuses on developing Agentic AI workflows and implementing Retrieval-Augmented Generation (RAG) to solve real-world automation challenges.
              </p>
              <p>
                Currently, I'm developing intelligent automations using LangChain and n8n, ensuring robust and scalable GenAI deployments. I thrive in environments that bridge the gap between AI models and functional applications.
              </p>

              <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl flex items-start gap-4 mt-8">
                <Award className="w-8 h-8 text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="text-foreground font-bold text-lg">Hackathon Winner</h4>
                  <p className="text-sm mt-1">Winner of the Cosmocloud Low-Code Hackathon 2024</p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
              <h3 className="text-xl font-bold font-display mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded-full" />
                Education
              </h3>

              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-lg">Bachelor of Engineering, CSE (AI & ML)</h4>
                    <span className="text-xs font-mono bg-secondary px-2 py-1 rounded text-muted-foreground">2023–2027</span>
                  </div>
                  <p className="text-primary font-medium">Maharaja Institute of Technology</p>
                  <p className="text-sm text-muted-foreground mt-2">Specializing in Deep Learning and Neural Networks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 relative overflow-hidden">
        <div className="absolute -right-20 top-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionHeading title="Featured Projects" subtitle="What I've Built" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="LawLite"
              description="A Generative AI legal assistant capable of drafting summaries and answering legal queries. Fine-tuned LLaMA-2-7B using LoRA for domain adaptation."
              tags={["LLaMA-2", "LoRA", "Semantic Search", "Python"]}
              metrics="Legal Assistant"
              delay={0}
            />
            <ProjectCard
              title="ViT Paper Replication"
              description="Implementation of the Vision Transformer (ViT) architecture from scratch. Achieved 93% accuracy on benchmark datasets using transfer learning."
              tags={["PyTorch", "Computer Vision", "Transformers", "Research"]}
              metrics="93% Accuracy"
              delay={0.2}
            />
            <ProjectCard
              title="Food Vision 101"
              description="End-to-end food classification system deploying EfficientNet models. Handles 101 food classes with high precision and cloud-native deployment."
              tags={["EfficientNet", "TensorFlow", "Cloud Deployment", "API"]}
              metrics="95% Accuracy"
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Experience" subtitle="My Career Path" />

          <div className="max-w-3xl">
            <ExperienceItem
              role="AI Intern"
              company="Polygnan Foundation"
              period="Jan 2026 – Present"
              description="Working on developing educational AI tools and optimizing model inference pipelines for low-resource devices."
              index={0}
            />
            <ExperienceItem
              role="Open Source Contributor"
              company="Hacktoberfest 2025"
              period="Oct 2025"
              description="Contributed to major ML repositories, focusing on documentation and bug fixes in transformer libraries."
              index={1}
            />
            <ExperienceItem
              role="Contributor"
              company="Social Winter of Code"
              period="Jan 2025 – Mar 2025"
              description="Collaborated with a global team to build community-driven software solutions."
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Technical Skills" subtitle="My Toolkit" align="center" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mt-12">
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-card p-6 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-all"
            >
              <Terminal className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-4">Core Tech</h3>
              <div className="flex flex-wrap gap-2">
                {["Python", "Git", "SQL", "TypeScript", "N8N"].map(s => (
                  <Badge key={s} variant="secondary">{s}</Badge>
                ))}
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-card p-6 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-all"
            >
              <Cpu className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-4">Agentic AI & LLMs</h3>
              <div className="flex flex-wrap gap-2">
                {["Agentic AI", "LangChain", "RAG", "LLaMA-2", "HuggingFace"].map(s => (
                  <Badge key={s} variant="secondary">{s}</Badge>
                ))}
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-card p-6 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-all"
            >
              <Database className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-4">ML Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {["PyTorch", "TensorFlow", "Scikit-learn", "OpenCV"].map(s => (
                  <Badge key={s} variant="secondary">{s}</Badge>
                ))}
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-card p-6 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-all"
            >
              <Code2 className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-4">Infrastructure</h3>
              <div className="flex flex-wrap gap-2">
                {["AWS SageMaker", "Docker", "CI/CD", "Vector DBs"].map(s => (
                  <Badge key={s} variant="secondary">{s}</Badge>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Get In Touch" subtitle="Let's Collaborate" align="center" />

          <div className="max-w-2xl mx-auto mt-12">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />

              <h3 className="text-xl font-medium mb-6 text-center">
                Have a project in mind or want to discuss AI research?
                <br /> <span className="text-muted-foreground text-base">Drop me a message below.</span>
              </h3>

              <ContactForm />

              <div className="mt-12 flex justify-center gap-8 pt-8 border-t border-border/50">
                <a href="#" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
                  <div className="p-3 bg-secondary rounded-full group-hover:bg-primary/10 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-xs">Email</span>
                </a>
                <a href="https://www.linkedin.com/in/nanda-gopal-d-1b623229b/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
                  <div className="p-3 bg-secondary rounded-full group-hover:bg-primary/10 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <span className="text-xs">LinkedIn</span>
                </a>
                <a href="https://github.com/NANDAGOPALNG" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
                  <div className="p-3 bg-secondary rounded-full group-hover:bg-primary/10 transition-colors">
                    <Github className="w-5 h-5" />
                  </div>
                  <span className="text-xs">GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-background text-center text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2025 Nanda Gopal D. All rights reserved.</p>
          <p className="font-mono text-xs">Built with React, Tailwind & Framer Motion</p>
        </div>
      </footer>
    </div>
  );
}
