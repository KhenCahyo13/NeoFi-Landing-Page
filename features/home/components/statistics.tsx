import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { statistics } from '../data';

const Statistics = () => (
    <ContentLayout className="py-8 bg-neutral-900/70 md:py-16 lg:py-24">
        <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
            <div className="flex flex-col items-center gap-y-2">
                <Badge variant="outline" className="text-primary mb-2">
                    Statistics
                </Badge>
                <h2 className="text-3xl font-semibold font-mono text-center">
                    Completely Leverage Product
                </h2>
                <p className="text-muted-foreground text-center leading-relaxed md:max-w-lg">
                    Leading the way in blockchain innovation, we are redefining
                    how the world connects, secures, and transacts, bringing a
                    new era of decentralized technology.
                </p>
            </div>
            <div className="flex flex-col items-center gap-y-8 md:justify-center md:flex-row md:gap-x-16 lg:gap-x-32">
                {statistics.map((statistic) => (
                    <div
                        key={statistic.label}
                        className="flex flex-col items-center gap-y-4"
                    >
                        <h3 className="text-4xl font-bold text-primary">
                            {statistic.value}
                        </h3>
                        <p className="text-muted-foreground text-center leading-relaxed">
                            {statistic.label}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    </ContentLayout>
);

export default Statistics;
