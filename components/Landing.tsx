
import React from 'react';
import { motion } from 'framer-motion';
import { Play, Terminal, Cpu, ShieldCheck } from 'lucide-react';

interface LandingProps {
    onEnter: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onEnter }) => {
    return (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#020205] text-white">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" />
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center p-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-cyan-400 mb-6 backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                        </span>
                        SYSTEM ONLINE v2.0
                    </div>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-5xl md:text-8xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40"
                >
                    MY.STACK
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed"
                >
                    Interactive 3D Skill Matrix & Portfolio. <br/>
                    Visualize technologies in a new dimension.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                >
                    <button
                        onClick={onEnter}
                        className="group relative px-8 py-4 rounded-xl bg-white text-black font-bold text-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
                    >
                        <Play size={20} className="fill-black" />
                        INITIALIZE SYSTEM
                    </button>
                    
                    {/* Decorative Info */}
                    <div className="hidden sm:flex items-center gap-6 px-6 text-xs text-gray-500 font-mono border-l border-white/10 ml-4">
                        <div className="flex flex-col items-start gap-1">
                            <Terminal size={14} />
                            <span>REACT 18</span>
                        </div>
                        <div className="flex flex-col items-start gap-1">
                            <Cpu size={14} />
                            <span>THREE.JS</span>
                        </div>
                         <div className="flex flex-col items-start gap-1">
                            <ShieldCheck size={14} />
                            <span>SECURE</span>
                        </div>
                    </div>
                </motion.div>
            </div>
            
            {/* Footer */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-0 right-0 text-center text-[10px] text-gray-600 uppercase tracking-widest"
            >
                Restricted Access • Authorized Personnel Only
            </motion.div>
        </div>
    );
};
