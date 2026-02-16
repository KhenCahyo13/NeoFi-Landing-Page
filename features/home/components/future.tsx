import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { future } from '../data';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

const Future = () => (
    <ContentLayout className="py-8 md:py-16 lg:py-24">
        <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
            <div className="flex flex-col items-center gap-y-2">
                <Badge variant="outline" className="text-primary mb-2">
                    Future
                </Badge>
                <h2 className="text-3xl font-semibold font-mono text-center">
                    The Future Of Blockchain Technology
                </h2>
                <p className="text-muted-foreground text-center leading-relaxed md:max-w-lg">
                    Leading the way in blockchain innovation, we are redefining
                    how the world connects, secures, and transacts, bringing a
                    new era of decentralized technology.
                </p>
            </div>
            <div className="grid md:grid-cols-2 md:items-center">
                <Image
                    src="/assets/3d/shape-2.png"
                    alt="Future Shape"
                    width={500}
                    height={500}
                    className="w-64 justify-self-center md:justify-self-start"
                />
                <div className="grid gap-4 md:gap-8">
                    {future.map((item) => (
                        <div
                            key={item.title}
                            className="p-0.5 rounded-md bg-linear-to-r from-neutral-600 to-secondary"
                        >
                            <Card className="rounded-md bg-neutral-950 border-none">
                                <CardContent className="flex flex-col gap-y-3">
                                    <div className="flex items-center gap-x-4">
                                        <item.icon className="size-8 text-primary" />
                                        <h3 className="text-lg font-semibold">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {item.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </ContentLayout>
);

export default Future;
