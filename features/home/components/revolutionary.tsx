import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const Revolutionary = () => (
    <ContentLayout className="py-8 bg-neutral-900/70 md:py-16 lg:py-24">
        <div className="flex flex-col gap-y-4 md:gap-y-8">
            <div className="flex flex-col items-center gap-y-2">
                <Badge variant="outline" className="text-primary mb-2">
                    Revolutionary
                </Badge>
                <h2 className="text-3xl font-semibold font-mono text-center">
                    Revolutionary Blockchain Solutions
                </h2>
                <p className="text-muted-foreground text-center leading-relaxed md:max-w-lg">
                    Leading the way in blockchain innovation, we are redefining
                    how the world connects, secures, and transacts, bringing a
                    new era of decentralized technology.
                </p>
            </div>
            <Button className="mx-auto">Learn More</Button>
        </div>
    </ContentLayout>
);

export default Revolutionary;
