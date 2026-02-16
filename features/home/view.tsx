import Faq from './components/faq';
import Features from './components/features';
import Future from './components/future';
import Hero from './components/hero';
import Partners from './components/partners';
import Revolutionary from './components/revolutionary';
import Statistics from './components/statistics';
import Testimonial from './components/testimonial';

const HomeView = () => (
    <main className="relative overflow-hidden">
        <div className="web3-grid absolute inset-0 -z-10 opacity-70" />
        <div className="web3-orb -left-24 top-28 -z-10 h-56 w-56 bg-primary/60" />
        <div
            className="web3-orb -right-20 top-[34rem] -z-10 h-72 w-72 bg-cyan-500/40"
            style={{ animationDelay: '2.2s' }}
        />
        <div
            className="web3-orb left-1/2 top-[72rem] -z-10 h-64 w-64 bg-emerald-400/40"
            style={{ animationDelay: '4.2s' }}
        />
        <Hero />
        <Partners />
        <Features />
        <Statistics />
        <Future />
        <Testimonial />
        <Faq />
        <Revolutionary />
    </main>
);

export default HomeView;
