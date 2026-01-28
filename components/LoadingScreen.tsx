import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen: React.FC<{ onLoadingComplete: () => void }> = ({ onLoadingComplete }) => {
    const [progress, setProgress] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        // Smooth loading progress
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsComplete(true);
                    // Wait for zoom animation then hide
                    setTimeout(() => {
                        onLoadingComplete();
                    }, 1400);
                    return 100;
                }
                // Smooth increment
                return prev + Math.random() * 10;
            });
        }, 90);

        return () => clearInterval(interval);
    }, [onLoadingComplete]);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
                className="fixed inset-0 z-[10000] bg-slate-50 dark:bg-slate-950 flex items-center justify-center overflow-hidden"
            >
                {/* Main ALTAREEQ text */}
                <div className="relative">
                    <motion.h1
                        animate={
                            isComplete
                                ? {
                                    scale: 18,
                                    opacity: 0,
                                    filter: 'blur(30px)',
                                }
                                : {
                                    scale: 1,
                                    opacity: 1,
                                    filter: 'blur(0px)',
                                }
                        }
                        transition={{
                            duration: 1.4,
                            ease: [0.76, 0, 0.24, 1],
                        }}
                        className="text-[14vw] md:text-[11vw] font-black tracking-tighter select-none"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                        {/* Letter by letter reveal */}
                        {['A', 'L', 'T', 'A', 'R', 'E', 'E', 'Q'].map((letter, index) => {
                            const letterProgress = (progress / 100) * 8;
                            const isRevealed = letterProgress > index;

                            return (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{
                                        opacity: isRevealed ? 1 : 0.12,
                                        color: isRevealed ? '#6366f1' : '#cbd5e1',
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        ease: [0.76, 0, 0.24, 1],
                                    }}
                                    className="inline-block dark:text-white"
                                    style={{
                                        textShadow: isRevealed
                                            ? '0 0 60px rgba(99, 102, 241, 0.3)'
                                            : 'none',
                                    }}
                                >
                                    {letter}
                                </motion.span>
                            );
                        })}
                    </motion.h1>

                    {/* Minimal loading percentage */}
                    {!isComplete && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                            className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-slate-400 dark:text-slate-600 text-base font-semibold tracking-[0.3em]"
                        >
                            {Math.floor(progress)}%
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default LoadingScreen;
