import rosette from '../../../images/studio/rosette.webp';
import { stats, studio } from '../../data/site';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const ticker = [
    'Santa Cruz de la Sierra',
    'Bolivia',
    'Estudio independiente',
    'Desde 2016',
    'Juegos originales',
    'PC · Consolas',
];

export default function Studio() {
    return (
        <section id="estudio" className="relative overflow-hidden bg-void">
            <div className="border-y border-chalk/10 py-4" aria-hidden>
                <div className="marquee">
                    <div className="marquee-track items-center gap-10 pr-10">
                        {[0, 1].map((copy) => (
                            <div key={copy} className="flex items-center gap-10 pr-10" aria-hidden={copy === 1}>
                                {ticker.map((item) => (
                                    <span key={item} className="flex items-center gap-10 whitespace-nowrap">
                                        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-mist">
                                            {item}
                                        </span>
                                        <span className="size-1 rotate-45 bg-signal/70" />
                                    </span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative overflow-hidden py-24 lg:py-32">
                <div
                    aria-hidden
                    className="absolute inset-y-0 right-0 hidden w-[52%] opacity-30 lg:block [mask-image:linear-gradient(to_left,black_20%,transparent_92%)]"
                >
                    <img src={rosette} alt="" className="size-full object-cover" loading="lazy" decoding="async" />
                    <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
                </div>
                <div aria-hidden className="grid-lines absolute inset-y-0 left-0 hidden w-1/2 opacity-60 lg:block" />

                <div className="shell relative">
                    <Reveal>
                        <SectionHeading
                            index="01"
                            label={studio.eyebrow}
                            title={studio.title}
                            description="Un estudio independiente que diseña, programa y pule cada detalle en casa. Sin atajos, sin fórmulas prestadas."
                        />
                    </Reveal>

                    <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
                        <Reveal className="lg:col-span-7" delay={80}>
                            <p className="max-w-2xl text-[1.0625rem] leading-[1.8] text-mist">{studio.body}</p>
                            <blockquote className="mt-10 max-w-xl border-l border-signal/50 pl-6">
                                <p className="font-display text-[1.45rem] leading-snug tracking-[-0.02em] text-chalk">
                                    «No hacemos juegos para escapar del mundo. Los hacemos para volver a él con otra
                                    perspectiva.»
                                </p>
                                <footer className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
                                    Dirección creativa · Yutanik Games
                                </footer>
                            </blockquote>
                        </Reveal>

                        <Reveal className="lg:col-span-4 lg:col-start-9" delay={160}>
                            <dl className="divide-y divide-chalk/10 border-y border-chalk/10">
                                {studio.facts.map((fact) => (
                                    <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4">
                                        <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                                            {fact.label}
                                        </dt>
                                        <dd className="text-right text-sm font-medium text-chalk">{fact.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </Reveal>
                    </div>

                    <div className="mt-16 grid grid-cols-2 gap-y-8 border-t border-chalk/10 pt-10 lg:mt-24 lg:grid-cols-4">
                        {stats.map((stat, index) => (
                            <Reveal key={stat.label} delay={index * 70}>
                                <div className="lg:border-r lg:border-chalk/10 lg:pr-8">
                                    <span className="block font-display text-[clamp(2.1rem,3.4vw,3.4rem)] font-semibold leading-none tracking-[-0.04em] text-chalk">
                                        {stat.value}
                                    </span>
                                    <span className="mt-3 block max-w-[14rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-mist">
                                        {stat.label}
                                    </span>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
