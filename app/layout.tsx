import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navigation from '@/components/layouts/navigation';
import Footer from '@/components/layouts/footer';
import { alexandria, inter } from '@/lib/fonts';

const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
    'https://neofi.finance';

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: 'NeoFi | Modern Web3 Finance Platform',
        template: '%s | NeoFi',
    },
    description:
        'NeoFi is a modern Web3 finance platform for secure, scalable, and decentralized digital asset experiences.',
    applicationName: 'NeoFi',
    keywords: [
        'NeoFi',
        'Web3 finance',
        'DeFi',
        'blockchain',
        'decentralized finance',
        'crypto platform',
        'digital assets',
    ],
    alternates: {
        canonical: '/',
    },
    openGraph: {
        type: 'website',
        url: '/',
        title: 'NeoFi | Modern Web3 Finance Platform',
        description:
            'Secure, scalable, and decentralized solutions for digital assets. Experience Web3 finance with NeoFi.',
        siteName: 'NeoFi',
        locale: 'en_US',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'NeoFi | Modern Web3 Finance Platform',
        description:
            'Secure, scalable, and decentralized solutions for digital assets. Experience Web3 finance with NeoFi.',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    category: 'technology',
};

export const viewport: Viewport = {
    themeColor: '#0a0f1a',
    colorScheme: 'dark',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-theme="dark">
            <body
                className={`${inter.variable} ${alexandria.variable} dark antialiased`}
            >
                <Navigation />
                {children}
                <Footer />
            </body>
        </html>
    );
}
