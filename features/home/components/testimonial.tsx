import { ContentLayout } from '@/components/layouts/content-layout';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const Testimonial = () => (
    <ContentLayout className="py-8 bg-neutral-900/70 md:py-16 lg:py-24">
        <div className="flex flex-col gap-y-8 md:gap-y-12 lg:gap-y-16">
            <div className="flex flex-col items-center gap-y-2">
                <Badge variant="outline" className="text-primary mb-2">
                    Testimonial
                </Badge>
                <h2 className="text-3xl font-semibold font-mono text-center">
                    Trusted by Innovators
                </h2>
                <p className="text-muted-foreground text-center leading-relaxed md:max-w-lg">
                    Secure your digital assets with the peace of mind that comes
                    from knowing you are protected by the best technology in the
                    blockchain space.
                </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 9 }).map((_, index) => (
                    <div
                        key={index}
                        className="p-0.5 rounded-md bg-linear-to-r from-neutral-600 to-secondary"
                    >
                        <Card className="rounded-md bg-neutral-950 border-none">
                            <CardContent className="flex flex-col gap-y-4">
                                <p className="text-muted-foreground leading-relaxed">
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
                    </div>
                ))}
            </div>
        </div>
    </ContentLayout>
);

export default Testimonial;
