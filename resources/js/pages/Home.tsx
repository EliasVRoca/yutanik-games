import { Head } from '@inertiajs/react';

import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import Community from '../components/home/Community';
import Contact from '../components/home/Contact';
import GameShowcase from '../components/home/GameShowcase';
import Hero from '../components/home/Hero';
import News from '../components/home/News';
import Studio from '../components/home/Studio';
import Support from '../components/home/Support';

const description =
    'Yutanik Games es un estudio independiente de videojuegos en Santa Cruz de la Sierra, Bolivia. Cuatro franquicias originales, una comunidad global y una obsesión: juegos que rompen la órbita.';

export default function Home() {
    return (
        <div className="relative bg-void">
            <Head title="Yutanik Games — Juegos que rompen la órbita">
                <meta name="description" content={description} />
                <meta property="og:title" content="Yutanik Games — Juegos que rompen la órbita" />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
            </Head>

            <a
                href="#contenido"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-signal focus:bg-void focus:px-4 focus:py-3 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.16em] focus:text-chalk"
            >
                Saltar al contenido
            </a>

            <div className="grain" aria-hidden />
            <Header />

            <main id="contenido" tabIndex={-1}>
                <Hero />
                <Studio />
                <GameShowcase />
                <News />
                <Community />
                <Support />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}
