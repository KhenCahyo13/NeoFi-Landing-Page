import './globals.css';
import Navigation from '@/components/layouts/navigation';
import Footer from '@/components/layouts/footer';
import { alexandria, inter } from '@/lib/fonts';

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
