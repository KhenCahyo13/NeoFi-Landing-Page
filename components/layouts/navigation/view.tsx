'use client';

import { useState } from 'react';
import { IconMenu2, IconX } from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import { useMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { navItems } from './data';

const NavigationView = () => {
    const isMobile = useMobile();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="fixed top-0 z-50 w-full border-b border-white/10 bg-neutral-950/60 backdrop-blur-xl">
            <div className="px-4 py-4 md:px-16 lg:px-28">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-x-3">
                        <Image
                            src="/assets/logos/logo-green.svg"
                            alt="Neofi Logo"
                            width={32}
                            height={32}
                        />
                        <span className="text-lg font-mono font-semibold">
                            NeoFi
                        </span>
                    </div>

                    <NavigationMenu className="hidden md:flex">
                        <NavigationMenuList>
                            {navItems.map((nav) => (
                                <NavigationMenuItem key={nav.label}>
                                    <NavigationMenuLink asChild>
                                        <Link href={nav.href}>{nav.label}</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>

                    <div className="hidden items-center gap-x-2 md:flex">
                        <Button variant="ghost">Log In</Button>
                        <Button>Try For Free</Button>
                    </div>

                    <Button
                        size="icon"
                        variant="ghost"
                        className="md:hidden"
                        aria-label={
                            isMenuOpen
                                ? 'Close navigation menu'
                                : 'Open navigation menu'
                        }
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                    >
                        {isMenuOpen ? <IconX /> : <IconMenu2 />}
                    </Button>
                </div>

                {isMobile && isMenuOpen && (
                    <div className="mt-4 flex flex-col gap-y-4 border-t border-neutral-800 pt-4 md:hidden">
                        <div className="flex flex-col gap-y-1">
                            {navItems.map((nav) => (
                                <Link
                                    key={nav.label}
                                    href={nav.href}
                                    className="rounded-md px-3 py-2 text-sm transition-colors hover:bg-neutral-900"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {nav.label}
                                </Link>
                            ))}
                        </div>
                        <div className="flex flex-col gap-y-2">
                            <Button variant="ghost">Log In</Button>
                            <Button>Try For Free</Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NavigationView;
