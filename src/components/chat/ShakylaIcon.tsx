'use client';

import { motion } from 'framer-motion';

export default function ShakylaIcon({ className = "" }: { className?: string }) {
    return (
        <motion.svg
            viewBox="0 0 100 100"
            className={className}
            initial="initial"
            animate="animate"
        >
            {/* Straw */}
            <motion.path
                d="M65 5 L60 25 L50 25 L55 5 Z"
                fill="#00D4FF"
                animate={{
                    y: [0, -2, 0],
                    rotate: [0, 2, 0]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Cup Body - Gradient Purple */}
            <defs>
                <linearGradient id="cupGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8A2BE2" />
                    <stop offset="100%" stopColor="#4B0082" />
                </linearGradient>
            </defs>

            <path
                d="M25 35 L75 35 L68 90 C67 95, 33 95, 32 90 Z"
                fill="url(#cupGradient)"
            />

            {/* Milkshake Foam/Top */}
            <motion.path
                d="M20 35 C20 20, 35 15, 50 15 C65 15, 80 20, 80 35 L20 35"
                fill="#FF3DAA"
                animate={{ scaleY: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Eyes */}
            <motion.g animate={{ scaleY: [1, 0.1, 1] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.05, 0.1] }}>
                <circle cx="40" cy="55" r="4" fill="white" />
                <circle cx="60" cy="55" r="4" fill="white" />
            </motion.g>

            {/* Smile */}
            <motion.path
                d="M42 68 Q50 75 58 68"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                fill="transparent"
                animate={{ d: ["M42 68 Q50 75 58 68", "M40 68 Q50 82 60 68", "M42 68 Q50 75 58 68"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Magical Stars */}
            <motion.path
                d="M85 20 L87 25 L92 27 L87 29 L85 34 L83 29 L78 27 L83 25 Z"
                fill="#FFD600"
                animate={{
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.2, 0.8],
                    rotate: [0, 45, 0]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.path
                d="M15 45 L17 48 L20 49 L17 50 L15 53 L13 50 L10 49 L13 48 Z"
                fill="#FFD600"
                animate={{
                    opacity: [1, 0.3, 1],
                    scale: [1.2, 0.8, 1.2]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
        </motion.svg>
    );
}
