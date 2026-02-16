import Image from 'next/image';
import { ContentLayout } from '../content-layout';
import { helps, quickLinks, socialLinks } from './data';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { IconSend2 } from '@tabler/icons-react';

const FooterView = () => (
    <footer className="border-t border-white/10 bg-neutral-950/60 backdrop-blur-xl">
        <ContentLayout className="pt-8 md:pt-16 lg:pt-24">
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
            <div className="relative left-1/2 mt-6 h-20 w-screen -translate-x-1/2 overflow-hidden md:mt-8 md:h-28 lg:h-32">
                {Array.from({ length: 11 }).map((_, index) => (
                    <div
                        key={index}
                        className="pointer-events-none absolute inset-x-0 top-1/2 flex justify-center select-none"
                        style={{
                            transform: `translateY(calc(-62% + ${index * 4}px))`,
                            opacity: 0.9 - index * 0.06,
                        }}
                    >
                        <span
                            className="w-screen text-center whitespace-nowrap leading-none font-mono text-[clamp(7rem,31vw,24rem)] font-black tracking-[0.02em]"
                            style={{
                                WebkitTextFillColor: 'transparent',
                                WebkitTextStrokeWidth: '1px',
                                WebkitTextStrokeColor:
                                    index > 7
                                        ? 'color-mix(in oklab, var(--primary) 78%, var(--foreground) 22%)'
                                        : 'color-mix(in oklab, var(--muted-foreground) 58%, var(--primary) 42%)',
                            }}
                        >
                            NEOFI
                        </span>
                    </div>
                ))}
            </div>
        </ContentLayout>
    </footer>
);

export default FooterView;
