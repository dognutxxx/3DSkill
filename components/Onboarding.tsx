
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, MousePointer2, Rotate3d, Search, Layers, CheckCircle2, ChevronUp, ChevronDown } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface OnboardingProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface SpotlightRect {
    x: number;
    y: number;
    w: number;
    h: number;
}

const MouseIcon = ({ type, label }: { type: 'orbit' | 'zoom' | 'click', label: string }) => {
    return (
        <div className="flex flex-col items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10 w-full">
            <div className="relative w-10 h-14 border-2 border-gray-400 rounded-full bg-transparent">
                {/* Middle Line */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-gray-500" />
                
                {type === 'orbit' && (
                    <>
                        <div className="absolute top-[2px] left-[2px] w-[16px] h-[20px] bg-cyan-500 rounded-tl-[12px] opacity-80" />
                        <Rotate3d size={14} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-md" />
                    </>
                )}

                {type === 'zoom' && (
                    <>
                         <div className="absolute top-[6px] left-1/2 -translate-x-1/2 w-[6px] h-[10px] bg-yellow-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                         <div className="absolute -right-3 top-2 flex flex-col -space-y-1">
                            <ChevronUp size={12} className="text-yellow-500" />
                            <ChevronDown size={12} className="text-yellow-500" />
                         </div>
                    </>
                )}

                {type === 'click' && (
                    <>
                        <div className="absolute top-[2px] left-[2px] w-[16px] h-[20px] bg-green-500 rounded-tl-[12px] opacity-90 animate-pulse" />
                    </>
                )}
            </div>
            <span className="text-xs font-bold text-gray-300 text-center leading-tight whitespace-nowrap">{label}</span>
        </div>
    );
};

export const Onboarding: React.FC<OnboardingProps> = ({ isOpen, onClose, lang }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [spotlight, setSpotlight] = useState<SpotlightRect | null>(null);

  const t = TRANSLATIONS[lang];

  // Define steps dynamically based on language
  const steps = useMemo(() => [
    {
        id: 'welcome',
        title: t.tour_welcome_title,
        description: t.tour_welcome_desc,
        icon: <CheckCircle2 className="text-green-400" size={32} />,
        targetId: null,
        placement: 'center'
    },
    {
        id: 'navigation',
        title: t.tour_nav_title,
        description: null, // Using custom component for description
        icon: <Rotate3d className="text-blue-400" size={32} />,
        targetId: null,
        placement: 'center'
    },
    {
        id: 'scenario',
        title: t.tour_stack_title,
        description: t.tour_stack_desc,
        icon: <Layers className="text-purple-400" size={32} />,
        targetId: 'tour-stack-builder',
        placement: 'bottom'
    },
    {
        id: 'search',
        title: t.tour_search_title,
        description: t.tour_search_desc,
        icon: <Search className="text-yellow-400" size={32} />,
        targetId: 'tour-search-bar',
        placement: 'bottom'
    },
    {
        id: 'finish',
        title: t.tour_finish_title,
        description: t.tour_finish_desc,
        icon: <MousePointer2 className="text-cyan-400" size={32} />,
        targetId: null,
        placement: 'center'
    }
  ], [t]);

  // Reset step when opened
  useEffect(() => {
    if (isOpen) setCurrentStepIndex(0);
  }, [isOpen]);

  // Track target element position
  useEffect(() => {
    const updateSpotlight = () => {
        if (!isOpen) return;
        const step = steps[currentStepIndex];
        if (step.targetId) {
            const el = document.getElementById(step.targetId);
            if (el) {
                const rect = el.getBoundingClientRect();
                // Add a small padding
                setSpotlight({ 
                    x: rect.left - 4, 
                    y: rect.top - 4, 
                    w: rect.width + 8, 
                    h: rect.height + 8 
                });
                return;
            }
        }
        setSpotlight(null);
    };

    updateSpotlight();
    window.addEventListener('resize', updateSpotlight);
    return () => window.removeEventListener('resize', updateSpotlight);
  }, [currentStepIndex, isOpen, steps]);

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      onClose();
    }
  };

  const handleSkip = () => {
    onClose();
  };

  if (!isOpen) return null;

  const currentStep = steps[currentStepIndex];

  // Render 4 divs to create the spotlight hole
  const renderSpotlightOverlay = () => {
      if (!spotlight) {
          // Full screen overlay if no spotlight
          return (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
                onClick={handleSkip}
              />
          );
      }

      // 4-div masking technique
      const { x, y, w, h } = spotlight;
      const commonClass = "absolute bg-black/70 backdrop-blur-[2px] transition-all duration-300 ease-out";

      return (
          <>
            {/* Top */}
            <div className={commonClass} style={{ top: 0, left: 0, right: 0, height: y }} onClick={handleSkip} />
            {/* Bottom */}
            <div className={commonClass} style={{ top: y + h, left: 0, right: 0, bottom: 0 }} onClick={handleSkip} />
            {/* Left */}
            <div className={commonClass} style={{ top: y, left: 0, width: x, height: h }} onClick={handleSkip} />
            {/* Right */}
            <div className={commonClass} style={{ top: y, left: x + w, right: 0, height: h }} onClick={handleSkip} />
            
            {/* Highlight Border/Glow around the hole */}
            <div 
                className="absolute border-2 border-cyan-500/50 rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.3)] pointer-events-none transition-all duration-300 ease-out"
                style={{ top: y, left: x, width: w, height: h }}
            />
          </>
      );
  };

  // Determine modal position
  const getModalStyle = () => {
      if (!spotlight || currentStep.placement === 'center') {
          return {
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
          };
      }

      // Position relative to spotlight
      // Default to bottom-center of the spotlight
      let top = spotlight.y + spotlight.h + 20;
      let left = spotlight.x + (spotlight.w / 2) - 192; // 192 is roughly half of max-w-sm (384px)

      // Adjust if goes off screen
      if (left < 20) left = 20;
      if (left + 384 > window.innerWidth) left = window.innerWidth - 404;

      return {
          top: top,
          left: left,
          transform: 'none'
      };
  };

  // Nav labels based on language
  const navLabels = {
    en: { orbit: 'Orbit', zoom: 'Zoom', select: 'Select' },
    th: { orbit: 'หมุนมุมกล้อง', zoom: 'ซูมเข้า/ออก', select: 'เลือก' },
    ko: { orbit: '회전', zoom: '확대/축소', select: '선택' },
    zh: { orbit: '旋转', zoom: '缩放', select: '选择' }
  };

  const currentNavLabels = navLabels[lang as keyof typeof navLabels] || navLabels.en;

  return (
    <div className="fixed inset-0 z-[2000] pointer-events-auto">
      {renderSpotlightOverlay()}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -10 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="absolute w-[90%] max-w-sm"
          style={getModalStyle()}
        >
          <div className="bg-[#0f1218] border border-white/10 rounded-2xl shadow-2xl overflow-hidden relative ring-1 ring-white/10">
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-white/5">
                <motion.div 
                    className="h-full bg-cyan-500"
                    initial={{ width: `${(currentStepIndex / steps.length) * 100}%` }}
                    animate={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>

            <div className="p-6">
                <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 shadow-inner shrink-0">
                        {currentStep.icon}
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-2">{currentStep.title}</h3>
                        
                        {/* Custom Content for Navigation Step */}
                        {currentStep.id === 'navigation' ? (
                            <div className="grid grid-cols-3 gap-2 mt-2">
                                <MouseIcon type="orbit" label={currentNavLabels.orbit} />
                                <MouseIcon type="zoom" label={currentNavLabels.zoom} />
                                <MouseIcon type="click" label={currentNavLabels.select} />
                            </div>
                        ) : (
                            <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">
                                {currentStep.description}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                    <button 
                        onClick={handleSkip}
                        className="text-xs font-medium text-gray-500 hover:text-white transition-colors px-2 py-1"
                    >
                        {t.skip}
                    </button>
                    
                    <div className="flex gap-1">
                         {steps.map((_, idx) => (
                             <div 
                                key={idx} 
                                className={`w-1.5 h-1.5 rounded-full transition-colors ${idx === currentStepIndex ? 'bg-cyan-500' : 'bg-white/10'}`}
                             />
                         ))}
                    </div>

                    <button 
                        onClick={handleNext}
                        className="flex items-center gap-1 bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg text-sm font-bold transition-transform hover:scale-105 active:scale-95"
                    >
                        {currentStepIndex === steps.length - 1 ? t.finish : t.next}
                        {currentStepIndex < steps.length - 1 && <ChevronRight size={16} />}
                    </button>
                </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
