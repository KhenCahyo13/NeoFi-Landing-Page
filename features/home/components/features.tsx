import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { features } from '../data';
import { Card, CardContent } from '@/components/ui/card';

const Features = () => (
    <ContentLayout className="py-8 md:py-16 lg:py-24">
        <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
            <div className="flex flex-col items-center gap-y-2">
                <Badge variant="outline" className="text-primary mb-2">
                    Features
                </Badge>
                <h2 className="text-3xl font-semibold font-mono text-center">
                    Future Breakdown
                </h2>
                <p className="text-muted-foreground text-center leading-relaxed md:max-w-lg">
                    Secure, scalable, and decentralized solutions for your
                    digital assets—experience the future of financial freedom.
                </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3 md:gap-6">
                {features.map((feature) => (
                    <div
                        key={feature.title}
                        className="p-0.5 rounded-md bg-linear-to-r from-neutral-600 to-secondary"
                    >
                        <Card className="rounded-md bg-neutral-950 h-full border-none md:py-8 lg:py-12">
                            <CardContent className="flex flex-col items-center gap-y-2">
                                <feature.icon className="size-8 text-primary" />
                                <h3 className="text-lg font-semibold mt-4">
                                    {feature.title}
                                </h3>
                                <p className="text-muted-foreground text-center leading-relaxed">
                                    {feature.description}
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                ))}
            </div>
        </div>
    </ContentLayout>
);

export default Features;
