'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { future } from '../data';

const Future = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <ContentLayout className="py-8 md:py-16 lg:py-24">
            <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
                <motion.div
                    className="flex flex-col items-center gap-y-2"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                    <Badge variant="outline" className="mb-2 text-primary">
                        Future
                    </Badge>
                    <h2 className="text-center text-3xl font-mono font-semibold md:text-4xl">
                        The Future Of Blockchain Technology
                    </h2>
                    <p className="text-center leading-relaxed text-muted-foreground md:max-w-lg">
                        Leading the way in blockchain innovation, we are
                        redefining how the world connects, secures, and
                        transacts and bringing a new era of decentralized
                        technology.
                    </p>
                </motion.div>
                <div className="grid gap-8 md:grid-cols-2 md:items-center">
                    <motion.div
                        className="justify-self-center md:justify-self-start"
                        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                    >
                        <motion.div
                            animate={
                                shouldReduceMotion
                                    ? undefined
                                    : { y: [0, -12, 0], rotate: [0, -1.5, 0] }
                            }
                            transition={
                                shouldReduceMotion
                                    ? undefined
                                    : {
                                          y: {
                                              duration: 5.5,
                                              repeat: Infinity,
                                              ease: 'easeInOut',
                                          },
                                          rotate: {
                                              duration: 6.2,
                                              repeat: Infinity,
                                              ease: 'easeInOut',
                                          },
                                      }
                            }
                        >
                            <Image
                                src="/assets/3d/shape-2.png"
                                alt="Future Shape"
                                width={500}
                                height={500}
                                className="w-64 md:w-full"
                            />
                        </motion.div>
                    </motion.div>
                    <div className="grid gap-4 md:gap-8">
                        {future.map((item, index) => (
                            <motion.div
                                key={item.title}
                                className="rounded-2xl bg-linear-to-r from-cyan-200/20 via-white/10 to-primary/45 p-[1px]"
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.35 }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.08,
                                    ease: 'easeOut',
                                }}
                                whileHover={{ x: 6 }}
                            >
                                <Card className="glass-panel rounded-2xl border-none">
                                    <CardContent className="flex flex-col gap-y-3">
                                        <div className="flex items-center gap-x-4">
                                            <div className="rounded-xl border border-primary/30 bg-primary/10 p-2.5">
                                                <item.icon className="size-6 text-primary" />
                                            </div>
                                            <h3 className="text-lg font-semibold">
                                                {item.title}
                                            </h3>
                                        </div>
                                        <p className="leading-relaxed text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </ContentLayout>
    );
};

export default Future;
