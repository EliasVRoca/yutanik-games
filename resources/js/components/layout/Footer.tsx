import { site, socials } from '../../data/site';
import Icon from '../ui/Icon';
import Logo from './Logo';

const footerLinks = [
    { label: 'El estudio', href: '#estudio' },
    { label: 'Juegos insignia', href: '#juegos' },
    { label: 'Noticias', href: '#noticias' },
    { label: 'Comunidad', href: '#comunidad' },
    { label: 'Soporte', href: '#soporte' },
    { label: 'Contacto', href: '#contacto' },
];

const studioLinks = [
    { label: 'Sobre nosotros', href: '#estudio' },
    { label: 'Sala de prensa', href: `mailto:${site.pressEmail}` },
    { label: 'Trabaja con nosotros', href: `mailto:${site.email}?subject=Trabaja%20en%20Yutanik` },
    { label: 'Comunidad', href: '#comunidad' },
    { label: 'Soporte', href: '#soporte' },
];

export default function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-chalk/10 bg-abyss">
            <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/40 to-transparent"
                aria-hidden
            />

            <div className="shell relative z-10 pt-20">
                <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr_0.6fr_1fr] lg:gap-10">
                    <div>
                        <a
                            href="#inicio"
                            className="inline-flex items-center gap-3"
                            aria-label="Yutanik Games — inicio"
                        >
                            <Logo className="size-10 text-chalk" />
                            <span className="flex flex-col leading-none">
                                <span className="font-display text-lg font-semibold tracking-[0.18em] text-chalk">
                                    YUTANIK
                                </span>
                                <span className="mt-1.5 font-mono text-[8px] tracking-[0.46em] text-mist">GAMES</span>
                            </span>
                        </a>
                        <p className="mt-6 max-w-xs text-sm leading-relaxed text-mist">
                            Estudio independiente de videojuegos. Construimos mundos que rompen la órbita desde Santa
                            Cruz de la Sierra, Bolivia.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-2">
                            {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${social.label} de Yutanik Games`}
                                    className="flex size-10 items-center justify-center border border-chalk/10 text-mist transition-colors duration-300 hover:border-signal/45 hover:text-signal"
                                >
                                    <Icon name={social.icon} className="size-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="eyebrow text-chalk/60">Explorar</h2>
                        <ul className="mt-5 space-y-3">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-mist transition-colors duration-300 hover:text-chalk"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className="eyebrow text-chalk/60">Estudio</h2>
                        <ul className="mt-5 space-y-3">
                            {studioLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-mist transition-colors duration-300 hover:text-chalk"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className="eyebrow text-chalk/60">Contacto</h2>
                        <ul className="mt-5 space-y-4 text-sm">
                            <li>
                                <a
                                    href={`mailto:${site.email}`}
                                    className="text-chalk transition-colors duration-300 hover:text-signal"
                                >
                                    {site.email}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${site.supportEmail}`}
                                    className="text-mist transition-colors duration-300 hover:text-signal"
                                >
                                    {site.supportEmail}
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-mist">
                                <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-signal/70" />
                                <span>
                                    {site.city}
                                    <br />
                                    {site.country}
                                </span>
                            </li>
                            <li className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
                                <span className="size-1.5 rounded-full bg-signal" />
                                Todos los servicios operativos
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 flex flex-col gap-5 border-t border-chalk/10 py-6 md:flex-row md:items-center md:justify-between">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
                        © 2026 Yutanik Games. Todos los derechos reservados.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
                        <span>Hecho en Santa Cruz de la Sierra, Bolivia</span>
                        <span className="hidden h-3 w-px bg-chalk/15 sm:block" aria-hidden />
                        <a
                            href="https://unsplash.com"
                            target="_blank"
                            rel="noreferrer"
                            className="transition-colors hover:text-signal"
                        >
                            Imágenes: Unsplash / NASA
                        </a>
                    </div>
                    <a
                        href="#inicio"
                        className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-signal"
                    >
                        Volver arriba
                        <Icon
                            name="arrowDown"
                            className="size-4 rotate-180 transition-transform duration-300 group-hover:-translate-y-1"
                        />
                    </a>
                </div>
            </div>

            <div aria-hidden className="relative -mt-2 select-none overflow-hidden">
                <span className="display block whitespace-nowrap text-center text-[clamp(5.5rem,21vw,21rem)] leading-[0.7] tracking-[-0.06em] text-chalk/5">
                    YUTANIK
                </span>
            </div>
        </footer>
    );
}
