'use client';

import { motion } from 'motion/react';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const Testimonial = () => (
    <ContentLayout className="bg-neutral-900/70 py-8 md:py-16 lg:py-24">
        <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
            <motion.div
                className="flex flex-col items-center gap-y-2"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
            >
                <Badge variant="outline" className="mb-2 text-primary">
                    Testimonial
                </Badge>
                <h2 className="text-center text-3xl font-mono font-semibold md:text-4xl">
                    Trusted by Innovators
                </h2>
                <p className="text-center leading-relaxed text-muted-foreground md:max-w-lg">
                    Secure your digital assets with the peace of mind that comes
                    from knowing you are protected by the best technology in the
                    blockchain space.
                </p>
            </motion.div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 9 }).map((_, index) => (
                    <motion.div
                        key={index}
                        className="rounded-2xl bg-linear-to-r from-cyan-300/20 via-white/10 to-primary/35 p-[1px]"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.4,
                            delay: (index % 3) * 0.09,
                            ease: 'easeOut',
                        }}
                        whileHover={{ y: -6, scale: 1.015 }}
                    >
                        <Card className="glass-panel rounded-2xl border-none">
                            <CardContent className="flex flex-col gap-y-4">
                                <p className="leading-relaxed text-muted-foreground">
                                    &quot;Lorem ipsum dolor sit amet consectetur
                                    adipisicing elit. Nihil, accusamus ipsum
                                    distinctio quis.&quot;
                                </p>
                                <div className="flex items-center gap-x-4">
                                    <Avatar>
                                        <AvatarImage src="https://pbs.twimg.com/profile_images/1593304942210478080/TUYae5z7_400x400.jpg" />
                                    </Avatar>
                                    <div className="flex flex-col">
                                        <h3 className="text-sm font-semibold">
                                            John Doe
                                        </h3>
                                        <p className="text-xs text-muted-foreground">
                                            CEO of Company
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    </ContentLayout>
);

export default Testimonial;
