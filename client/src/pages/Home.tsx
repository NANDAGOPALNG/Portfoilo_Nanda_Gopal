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
      <section id="hero" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

        {/* Floating Design Elements for Left Side */}
        <div className="absolute left-10 top-1/4 hidden lg:block opacity-20">
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 border-2 border-primary rounded-lg rotate-12"
          />
        </div>
        <div className="absolute left-20 bottom-1/4 hidden lg:block opacity-20">
          <motion.div 
            animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-12 h-12 border-2 border-accent rounded-full"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-primary/20 text-primary text-sm font-medium mb-6 hover:bg-primary/10 transition-colors cursor-default">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Architecting Agentic AI & RAG Solutions
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-purple-400 animate-gradient-x">Nanda Gopal D</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light">
              AI Engineer specializing in <span className="text-foreground font-medium">Agentic AI</span> & <span className="text-foreground font-medium">RAG Systems</span>.
              Building intelligent automations and scalable GenAI solutions with LangChain & n8n.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="text-base h-12 px-8" asChild>
                <ScrollLink to="projects" smooth={true} duration={500} className="cursor-pointer">
                  View Projects
                </ScrollLink>
              </Button>
              <Button size="lg" variant="outline" className="text-base h-12 px-8" asChild>
                <ScrollLink to="contact" smooth={true} duration={500} className="cursor-pointer">
                  Contact Me
                </ScrollLink>
              </Button>
            </div>

            <div className="mt-12 flex gap-6">
               <a href="https://github.com/nandagopal" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                 <Github className="w-6 h-6" />
               </a>
               <a href="https://linkedin.com/in/nandagopal" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                 <Linkedin className="w-6 h-6" />
               </a>
               <a href="https://leetcode.com/nandagopal" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                 <SiLeetcode className="w-6 h-6" />
               </a>
               <a href="mailto:nandagopal@example.com" className="text-muted-foreground hover:text-primary transition-colors">
                 <Mail className="w-6 h-6" />
               </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="aspect-square rounded-full bg-gradient-to-tr from-primary/20 to-transparent border border-white/10 p-12 relative">
               {/* Abstract geometric representation of AI/Neural Network */}
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="grid grid-cols-3 gap-8 opacity-50">
                   {[...Array(9)].map((_, i) => (
                     <motion.div 
                       key={i}
                       className="w-4 h-4 rounded-full bg-primary"
                       animate={{ 
                         scale: [1, 1.5, 1],
                         opacity: [0.5, 1, 0.5]
                       }}
                       transition={{
                         duration: 3,
                         repeat: Infinity,
                         delay: i * 0.2
                       }}
                     />
                   ))}
                 </div>
               </div>
               <div className="absolute inset-0 border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]" />
               <div className="absolute inset-4 border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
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
                  <a href="#" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
                    <div className="p-3 bg-secondary rounded-full group-hover:bg-primary/10 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <span className="text-xs">LinkedIn</span>
                  </a>
                  <a href="#" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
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
