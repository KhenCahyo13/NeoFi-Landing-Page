import Image from 'next/image';
import { ContentLayout } from '../content-layout';
import { helps, quickLinks, socialLinks } from './data';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { IconSend2 } from '@tabler/icons-react';
import { Separator } from '@/components/ui/separator';

const FooterView = () => (
    <footer className="border-t border-white/10 bg-neutral-950/60 backdrop-blur-xl">
        <ContentLayout className="py-8 md:pt-16 md:pb-8 lg:pt-24">
            <div className="grid gap-8 md:gap-0 md:grid-cols-3 lg:grid-cols-5">
                <div className="flex items-center gap-x-3 h-fit">
                    <Image
                        src="/assets/logos/logo-green.svg"
                        alt="Neofi Logo"
                        width={32}
                        height={32}
                    />
                    <span className="font-semibold font-mono text-lg">
                        NeoFi
                    </span>
                </div>
                <div className="flex flex-col gap-y-4 h-fit">
                    <h3 className="font-medium">Quick Links</h3>
                    <div className="flex flex-col gap-y-3">
                        {quickLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-muted-foreground text-sm"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-y-4 h-fit">
                    <h3 className="font-medium">Help</h3>
                    <div className="flex flex-col gap-y-3">
                        {helps.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-muted-foreground text-sm"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-y-4 h-fit">
                    <h3 className="font-medium">Social Media</h3>
                    <div className="flex flex-col gap-y-3">
                        {socialLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-muted-foreground text-sm"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-y-4 h-fit">
                    <h3 className="font-medium">
                        Join our mailing list for updates
                    </h3>
                    <div className="flex items-center gap-x-2">
                        <Input
                            type="email"
                            placeholder="Enter your email address"
                        />
                        <Button size="icon">
                            <IconSend2 />
                        </Button>
                    </div>
                </div>
            </div>
            <Separator className="my-4 md:my-12" />
            <p className="text-muted-foreground text-sm text-center">
                © {new Date().getFullYear()} NeoFi. All rights reserved.
            </p>
        </ContentLayout>
    </footer>
);

export default FooterView;
