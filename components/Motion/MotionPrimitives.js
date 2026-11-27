import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const EASE_SMOOTH = [0.22, 1, 0.36, 1];
export const VIEWPORT_ONCE = { once: true, amount: 0.15 };

/** Subtle 2px top progress indicator synced with page scroll depth. */
export const ScrollProgressBar = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 24,
        restDelta: 0.001,
    });

    return (
        <motion.div
            aria-hidden="true"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: '#FF5E14',
                transformOrigin: '0% 50%',
                scaleX,
                zIndex: 9999,
                pointerEvents: 'none',
            }}
        />
    );
};

/** Smooth scroll-triggered reveal wrapper for blocks, cards, and Bootstrap columns. */
export const FadeInView = ({
    children,
    className = '',
    style,
    delay = 0,
    duration = 0.65,
    x = 0,
    y = 24,
    scale = 1,
}) => (
    <motion.div
        className={className}
        style={style}
        initial={{ opacity: 0, x, y, scale }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration, delay, ease: EASE_SMOOTH }}
    >
        {children}
    </motion.div>
);

export const staggerContainerVariants = (staggerChildren = 0.08, delayChildren = 0) => ({
    hidden: {},
    visible: {
        transition: {
            staggerChildren,
            delayChildren,
        },
    },
});

export const staggerItemVariants = (y = 18, x = 0, duration = 0.55) => ({
    hidden: { opacity: 0, y, x },
    visible: {
        opacity: 1,
        y: 0,
        x: 0,
        transition: { duration, ease: EASE_SMOOTH },
    },
});
