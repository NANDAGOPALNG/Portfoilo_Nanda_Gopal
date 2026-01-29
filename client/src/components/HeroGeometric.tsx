import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function ElegantShape({ className, delay = 0, width = 400, height = 100, rotate = 0, gradient = "from-white/5" }: { className?: string, delay?: number, width?: number, height?: number, rotate?: number, gradient?: string }) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
            }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{
                    y: [0, 15, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                style={{
                    width,
                    height,
                }}
                className="relative"
            >
                <div className={cn("absolute inset-0 rounded-full", "bg-gradient-to-r to-transparent", gradient, "backdrop-blur-[2px] border-2 border-white/15 shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] after:absolute after:inset-0 after:rounded-full after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]")} />
            </motion.div>
        </motion.div>
    );
}

export function HeroGeometric({ badge = "Developer" }: { badge?: string }) {
    return (
        <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center overflow-visible">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-transparent blur-3xl pointer-events-none" />

            {/* Main Rotating Sphere - Neon Core */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full border border-cyan-500/30 shadow-[0_0_50px_-10px_rgba(6,182,212,0.3)]"
            >
                <div className="absolute inset-0 rounded-full border border-white/10 border-dashed animate-[spin_60s_linear_infinite_reverse]" />
                <div className="absolute inset-8 rounded-full border border-purple-500/30 animate-[spin_40s_linear_infinite] shadow-[0_0_30px_-5px_rgba(168,85,247,0.3)]" />
                <div className="absolute inset-20 rounded-full border border-pink-500/30 animate-[spin_20s_linear_infinite_reverse]" />
            </motion.div>

            {/* Floating Shapes - Vivid Neon */}
            <ElegantShape
                delay={0.3}
                width={300}
                height={70}
                rotate={12}
                gradient="from-cyan-500/40"
                className="left-[-10%] md:left-[-5%] top-[20%] md:top-[15%]"
            />
            <ElegantShape
                delay={0.5}
                width={250}
                height={60}
                rotate={-15}
                gradient="from-pink-500/40"
                className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
            />
            <ElegantShape
                delay={0.4}
                width={150}
                height={40}
                rotate={-8}
                gradient="from-purple-500/40"
                className="left-[5%] md:left-[10%] bottom-[10%] md:bottom-[5%]"
            />
            <ElegantShape
                delay={0.6}
                width={100}
                height={30}
                rotate={20}
                gradient="from-amber-400/40"
                className="right-[15%] md:right-[20%] top-[10%] md:top-[15%]"
            />

            {/* Central Badge */}
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute z-10 p-6 glass-card rounded-2xl border-white/20 shadow-[0_0_30px_-5px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
            >
                <div className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-white to-pink-300 font-display glow-text tracking-wider">
                    {badge}
                </div>
            </motion.div>
        </div>
    );
}
