'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const Partners = () => (
    <div className="relative flex w-full flex-col gap-y-8 bg-neutral-900/70 py-8 md:py-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />
        <motion.h2
            className="text-center font-semibold text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
        >
            Satisfied Partners
        </motion.h2>
        <div className="flex flex-col items-center justify-center gap-y-8 md:flex-row md:flex-wrap md:gap-x-16">
            {Array.from({ length: 5 }).map((_, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.35, delay: index * 0.07 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                >
                    <Image
                        src={`/assets/partners/partner-${index + 1}.png`}
                        alt={`Partner ${index + 1}`}
                        width={120}
                        height={40}
                    />
                </motion.div>
            ))}
        </div>
    </div>
);

export default Partners;
