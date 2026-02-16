'use client';

import { motion } from 'motion/react';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const Revolutionary = () => (
    <ContentLayout className="py-8 bg-neutral-900/70 md:py-16 lg:py-24">
        <motion.div
            className="glass-panel relative mx-auto flex max-w-4xl flex-col gap-y-6 overflow-hidden rounded-3xl px-6 py-10 md:px-12 md:py-14"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
        >
            <div className="absolute -left-10 top-6 h-28 w-28 rounded-full bg-primary/20 blur-2xl" />
            <div className="absolute -right-8 bottom-4 h-28 w-28 rounded-full bg-cyan-400/20 blur-2xl" />
            <div className="flex flex-col items-center gap-y-2">
                <Badge variant="outline" className="text-primary mb-2">
                    Revolutionary
                </Badge>
                <h2 className="text-3xl font-semibold font-mono text-center md:text-4xl">
                    Revolutionary Blockchain Solutions
                </h2>
                <p className="text-muted-foreground text-center leading-relaxed md:max-w-xl">
                    Leading the way in blockchain innovation, we are redefining
                    how the world connects, secures, and transacts, bringing a
                    new era of decentralized technology.
                </p>
            </div>
            <motion.div
                className="mx-auto"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
            >
                <Button className="mx-auto">Learn More</Button>
            </motion.div>
        </motion.div>
    </ContentLayout>
);

export default Revolutionary;
