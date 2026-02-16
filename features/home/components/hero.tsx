import { ContentLayout } from '@/components/layouts/content-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { IconPlayerPlay } from '@tabler/icons-react';
import Image from 'next/image';

const Hero = () => (
    <ContentLayout>
        <div className="min-h-screen flex items-center justify-center">
            <div className="grid gap-y-20 md:items-center md:grid-cols-2 md:gap-8 lg:gap-12">
                <div className="flex flex-col gap-y-6">
                    <Badge variant="outline" className="text-primary">
                        <div className="rounded-full size-2 bg-primary"></div>
                        Decentralized
                    </Badge>
                    <h1 className="text-3xl font-mono font-bold leading-tight md:text-4xl lg:text-5xl">
                        Revolutionizing Web3 Finance
                    </h1>
                    <p className="leading-relaxed text-muted-foreground">
                        Secure, scalable, and decentralized solutions for your
                        digital assets—experience the future of financial
                        freedom.
                    </p>
                    <div className="flex items-center gap-x-4">
                        <Button>Get Started</Button>
                        <Button variant="outline">
                            <IconPlayerPlay />
                            Watch Video
                        </Button>
                    </div>
                </div>
                <Image
                    src="/assets/3d/shape-1.png"
                    alt="Hero Shape"
                    width={500}
                    height={500}
                    className="w-64 justify-self-center md:justify-self-end"
                />
            </div>
        </div>
    </ContentLayout>
);

export default Hero;
