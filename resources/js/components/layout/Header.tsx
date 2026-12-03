import { useEffect, useRef, useState } from 'react';

import { nav, site, socials } from '../../data/site';
import ActionLink from '../ui/ActionLink';
import Icon from '../ui/Icon';
import Logo from './Logo';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('inicio');
    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 32);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const sectionIds = [...nav.map((item) => item.id), 'estudio', 'contacto'];
        const sections = sectionIds
            .map((id) => document.getElementById(id))
            .filter((section): section is HTMLElement => section !== null);

        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

                if (visible) setActive(visible.target.id);
            },
            { rootMargin: '-42% 0px -50% 0px', threshold: [0, 0.15, 0.5, 1] },
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const media = window.matchMedia('(min-width: 1024px)');
        const onChange = () => {
            if (media.matches) setOpen(false);
        };

        onChange();
        media.addEventListener('change', onChange);

        return () => media.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        if (!open) return;

        const previousOverflow = document.body.style.overflow;
        const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

        document.body.style.overflow = 'hidden';

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
                return;
            }

            if (event.key !== 'Tab') return;

            const focusable = menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
            if (!focusable || focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        window.addEventListener('keydown', onKeyDown);

        return () => {
            window.cancelAnimationFrame(focusFrame);
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
            toggleRef.current?.focus({ preventScroll: true });
        };
    }, [open]);

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
                    scrolled || open
                        ? 'border-b border-chalk/10 bg-void/95 backdrop-blur-xl'
                        : 'border-b border-transparent bg-transparent'
                }`}
            >
                <div className="shell flex h-20 items-center justify-between gap-6">
                    <a
                        href="#inicio"
                        aria-label="Yutanik Games — volver al inicio"
                        className="group flex shrink-0 items-center gap-3 py-2"
                        onClick={() => setOpen(false)}
                    >
                        <Logo className="size-8 text-chalk transition-colors duration-300 group-hover:text-signal" />
                        <span className="flex flex-col leading-none">
                            <span className="font-display text-[15px] font-semibold tracking-[0.2em] text-chalk">
                                YUTANIK
                            </span>
                            <span className="mt-1 font-mono text-[8px] tracking-[0.46em] text-mist">GAMES</span>
                        </span>
                    </a>

                    <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
                        {nav.map((item) => {
                            const isActive = active === item.id;

                            return (
                                <a
                                    key={item.id}
                                    href={item.href}
                                    aria-current={isActive ? 'location' : undefined}
                                    className={`group relative px-3 py-3 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                                        isActive ? 'text-chalk' : 'text-mist hover:text-chalk'
                                    }`}
                                >
                                    {item.label}
                                    <span
                                        aria-hidden
                                        className={`absolute inset-x-3 bottom-1 h-px bg-signal transition-transform duration-300 ${
                                            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                                        } origin-left`}
                                    />
                                </a>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-3">
                        <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mist xl:flex">
                            <span className="relative flex size-1.5">
                                <span className="absolute inset-0 animate-ping rounded-full bg-signal/70" />
                                <span className="relative size-1.5 rounded-full bg-signal" />
                            </span>
                            SCZ · BO
                        </span>
                        <ActionLink href="#contacto" small className="hidden sm:inline-flex" icon="arrowUpRight">
                            Contacto
                        </ActionLink>
                        <button
                            ref={toggleRef}
                            type="button"
                            onClick={() => setOpen((value) => !value)}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                            className="flex size-11 items-center justify-center border border-chalk/15 text-chalk transition-colors duration-300 hover:border-signal/50 hover:text-signal lg:hidden"
                        >
                            <Icon name={open ? 'close' : 'menu'} className="size-5" />
                        </button>
                    </div>
                </div>
            </header>

            {open ? (
                <div
                    id="mobile-menu"
                    ref={menuRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menú de navegación"
                    className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-void/95 backdrop-blur-2xl lg:hidden"
                >
                    <div className="pointer-events-none absolute -right-32 top-24 size-96 rounded-full border border-signal/10" />
                    <div className="pointer-events-none absolute -right-20 top-36 size-64 rounded-full border border-chalk/5" />

                    <div className="shell sticky top-0 z-10 flex h-20 shrink-0 items-center justify-between border-b border-chalk/10 bg-void/95 backdrop-blur-xl">
                        <a
                            href="#inicio"
                            onClick={() => setOpen(false)}
                            aria-label="Yutanik Games — volver al inicio"
                            className="flex items-center gap-3 py-2"
                        >
                            <Logo className="size-8 text-chalk" />
                            <span className="flex flex-col leading-none">
                                <span className="font-display text-[15px] font-semibold tracking-[0.2em] text-chalk">
                                    YUTANIK
                                </span>
                                <span className="mt-1 font-mono text-[8px] tracking-[0.46em] text-mist">GAMES</span>
                            </span>
                        </a>

                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Cerrar menú"
                            className="flex size-11 items-center justify-center border border-chalk/15 text-chalk transition-colors duration-300 hover:border-signal/50 hover:text-signal"
                        >
                            <Icon name="close" className="size-5" />
                        </button>
                    </div>

                    <nav className="shell relative my-auto flex flex-col gap-1 py-8" aria-label="Navegación móvil">
                        {nav.map((item, index) => (
                            <a
                                key={item.id}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="group flex items-baseline gap-5 border-b border-chalk/10 py-4"
                            >
                                <span className="font-mono text-[10px] tracking-[0.2em] text-signal">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className="display text-[clamp(2rem,9vw,3rem)] text-chalk transition-colors duration-300 group-hover:text-signal">
                                    {item.label}
                                </span>
                                <Icon
                                    name="arrowUpRight"
                                    className="ml-auto size-5 text-mist transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-signal"
                                />
                            </a>
                        ))}
                        <a
                            href="#contacto"
                            onClick={() => setOpen(false)}
                            className="group flex items-baseline gap-5 border-b border-chalk/10 py-4"
                        >
                            <span className="font-mono text-[10px] tracking-[0.2em] text-signal">06</span>
                            <span className="display text-[clamp(2rem,9vw,3rem)] text-chalk transition-colors duration-300 group-hover:text-signal">
                                Contacto
                            </span>
                            <Icon
                                name="arrowUpRight"
                                className="ml-auto size-5 text-mist transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-signal"
                            />
                        </a>
                    </nav>

                    <div className="shell relative mt-auto pb-10">
                        <a
                            href={`mailto:${site.email}`}
                            className="font-mono text-[11px] tracking-[0.12em] text-mist transition-colors hover:text-signal"
                        >
                            {site.email}
                        </a>
                        <div className="mt-5 flex items-center gap-2">
                            {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.label}
                                    className="flex size-11 items-center justify-center border border-chalk/10 text-mist transition-colors hover:border-signal/50 hover:text-signal"
                                >
                                    <Icon name={social.icon} className="size-4" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            ) : null}
        </>
    );
}
