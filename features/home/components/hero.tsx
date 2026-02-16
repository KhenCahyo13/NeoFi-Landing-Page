'use client';

import { motion, useReducedMotion } from 'motion/react';
import { IconPlayerPlay } from '@tabler/icons-react';
import Image from 'next/image';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const Hero = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <ContentLayout className="relative">
            <div className="relative flex min-h-screen items-center justify-center pt-20">
                <div className="pointer-events-none absolute -left-8 top-32 h-24 w-24 rounded-full border border-primary/40 bg-primary/8 blur-md" />
                <div className="pointer-events-none absolute right-0 top-24 h-44 w-44 rounded-full border border-cyan-400/30 bg-cyan-400/10 blur-xl" />
                <div className="grid gap-y-20 md:grid-cols-2 md:items-center md:gap-8 lg:gap-12">
                    <motion.div
                        className="flex flex-col gap-y-6"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, ease: 'easeOut' }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.1 }}
                        >
                            <Badge variant="outline" className="text-primary">
                                <div className="size-2 rounded-full bg-primary"></div>
                                Decentralized
                            </Badge>
                        </motion.div>
                        <motion.h1
                            className="text-4xl font-mono font-bold leading-tight md:text-5xl lg:text-6xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.15 }}
                        >
                            <span className="bg-linear-to-r from-white via-cyan-200 to-primary bg-clip-text text-transparent">
                                Revolutionizing
                            </span>{' '}
                            Web3 Finance
                        </motion.h1>
                        <motion.p
                            className="max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.2 }}
                        >
                            Secure, scalable, and decentralized solutions for
                            your digital assets and experience the future of
                            financial freedom.
                        </motion.p>
                        <motion.div
                            className="flex flex-wrap items-center gap-3"
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.25 }}
                        >
                            <Button>Get Started</Button>
                            <Button variant="outline">
                                <IconPlayerPlay />
                                Watch Video
                            </Button>
                        </motion.div>
                        <motion.div
                            className="flex flex-wrap items-center gap-3"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.35, duration: 0.5 }}
                        >
                            {[
                                'Audited Smart Contracts',
                                'Zero-Knowledge Ready',
                                '24/7 On-chain',
                            ].map((tag, index) => (
                                <motion.span
                                    key={tag}
                                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-muted-foreground"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: 0.4 + index * 0.08,
                                        duration: 0.35,
                                    }}
                                >
                                    {tag}
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="relative justify-self-center md:justify-self-end"
                        initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{
                            duration: 0.85,
                            delay: 0.1,
                            ease: 'easeOut',
                        }}
                    >
                        <div className="glass-panel pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-3xl" />
                        <div className="glass-panel pointer-events-none absolute -bottom-8 -left-6 h-20 w-20 rounded-2xl" />
                        <motion.div
                            animate={
                                shouldReduceMotion
                                    ? undefined
                                    : { y: [0, -14, 0], rotate: [0, 1.8, 0] }
                            }
                            transition={
                                shouldReduceMotion
                                    ? undefined
                                    : {
                                          y: {
                                              duration: 5,
                                              repeat: Infinity,
                                              ease: 'easeInOut',
                                          },
                                          rotate: {
                                              duration: 6,
                                              repeat: Infinity,
                                              ease: 'easeInOut',
                                          },
                                      }
                            }
                        >
                            <Image
                                src="/assets/3d/shape-1.png"
                                alt="Hero Shape"
                                width={500}
                                height={500}
                                className="w-64 md:w-full"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </ContentLayout>
    );
};

export default Hero;
