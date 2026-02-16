'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { statistics } from '../data';

const CountUpValue = ({ value }: { value: string }) => {
    const ref = useRef<HTMLHeadingElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.6 });
    const parsedValue = useMemo(() => {
        const match = value.match(/^(\d+)(.*)$/);
        if (!match) return null;
        return {
            target: Number(match[1]),
            suffix: match[2],
        };
    }, [value]);
    const [displayValue, setDisplayValue] = useState(parsedValue ? '0' : value);

    useEffect(() => {
        if (!isInView || !parsedValue) return;
        const duration = 1000;
        const start = performance.now();
        let frameId: number;

        const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.max(1, Math.round(parsedValue.target * eased));
            setDisplayValue(`${current}${parsedValue.suffix}`);

            if (progress < 1) {
                frameId = requestAnimationFrame(tick);
            }
        };

        frameId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frameId);
    }, [isInView, parsedValue]);

    return (
        <h3 ref={ref} className="text-4xl font-bold text-primary md:text-5xl">
            {parsedValue ? displayValue : value}
        </h3>
    );
};

const Statistics = () => (
    <ContentLayout className="bg-neutral-900/70 py-8 md:py-16 lg:py-24">
        <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
            <motion.div
                className="flex flex-col items-center gap-y-2"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
            >
                <Badge variant="outline" className="mb-2 text-primary">
                    Statistics
                </Badge>
                <h2 className="text-center text-3xl font-mono font-semibold md:text-4xl">
                    Completely Leverage Product
                </h2>
                <p className="text-center leading-relaxed text-muted-foreground md:max-w-lg">
                    Leading the way in blockchain innovation, we are redefining
                    how the world connects, secures, and transacts and bringing
                    a new era of decentralized technology.
                </p>
            </motion.div>
            <div className="flex flex-col items-center gap-y-8 md:flex-row md:justify-center md:gap-x-16 lg:gap-x-32">
                {statistics.map((statistic, index) => (
                    <motion.div
                        key={statistic.label}
                        className="glass-panel flex min-w-44 flex-col items-center gap-y-4 rounded-2xl px-7 py-6"
                        initial={{ opacity: 0, y: 20, scale: 0.94 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.45 }}
                        transition={{
                            duration: 0.45,
                            delay: index * 0.1,
                            ease: 'easeOut',
                        }}
                    >
                        <CountUpValue value={statistic.value} />
                        <p className="text-center leading-relaxed text-muted-foreground">
                            {statistic.label}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    </ContentLayout>
);

export default Statistics;
