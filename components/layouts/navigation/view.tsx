import { Button } from '@/components/ui/button';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@/components/ui/navigation-menu';
import Image from 'next/image';
import Link from 'next/link';
import { navItems } from './data';

const NavigationView = () => (
    <div className='w-full fixed top-0 z-50 bg-neutral-950'>
        <div className='flex items-center justify-between px-4 py-4 md:px-16 lg:px-28'>
            {/* Logo */}
            <div className='flex items-center gap-x-3'>
                <Image
                    src='/assets/logos/logo-green.svg'
                    alt='Neofi Logo'
                    width={32}
                    height={32}
                />
                <span className='font-semibold font-mono text-lg'>NeoFi</span>
            </div>
            <NavigationMenu>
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
            <div className='flex items-center gap-x-2'>
                <Button variant='ghost'>Log In</Button>
                <Button>Try For Free</Button>
            </div>
        </div>
    </div>
);

export default NavigationView;