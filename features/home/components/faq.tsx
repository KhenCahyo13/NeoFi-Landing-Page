'use client';

import { motion } from 'motion/react';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { faqs } from '../data';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

const Faq = () => (
    <ContentLayout className="py-8 md:py-16 lg:py-24">
        <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
            <motion.div
                className="flex flex-col items-center gap-y-2"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            >
                <Badge variant="outline" className="text-primary mb-2">
                    FAQ
                </Badge>
                <h2 className="text-3xl font-semibold font-mono text-center md:text-4xl">
                    Get Answers to Common Questions
                </h2>
                <p className="text-muted-foreground text-center leading-relaxed md:max-w-lg">
                    From basics to advanced topics, find everything you need to
                    know right here. Let us help you simplify the process and
                    find the clarity you&apos;re looking
                </p>
            </motion.div>
            <Accordion
                collapsible
                type="single"
                className="flex flex-col items-center gap-y-4"
            >
                {faqs.map((faq, index) => (
                    <motion.div
                        key={faq.question}
                        className="w-full md:max-w-lg lg:max-w-2xl"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{
                            duration: 0.35,
                            delay: index * 0.05,
                            ease: 'easeOut',
                        }}
                    >
                        <AccordionItem
                            value={faq.question}
                            className="glass-panel w-full rounded-xl border px-4"
                        >
                            <AccordionTrigger>{faq.question}</AccordionTrigger>
                            <AccordionContent>{faq.answer}</AccordionContent>
                        </AccordionItem>
                    </motion.div>
                ))}
            </Accordion>
        </div>
    </ContentLayout>
);

export default Faq;
