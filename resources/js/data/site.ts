import type { IconName } from '../components/ui/icons';

export interface NavItem {
    label: string;
    href: string;
    id: string;
}

export interface SocialLink {
    label: string;
    handle: string;
    href: string;
    icon: IconName;
}

export const site = {
    name: 'Yutanik Games',
    shortName: 'Yutanik',
    tagline: 'Juegos que rompen la órbita.',
    city: 'Santa Cruz de la Sierra',
    country: 'Bolivia',
    coordinates: '17.7833° S · 63.1821° O',
    founded: 2016,
    email: 'hola@yutanik.games',
    supportEmail: 'soporte@yutanik.games',
    pressEmail: 'prensa@yutanik.games',
};

export const nav: NavItem[] = [
    { label: 'Inicio', href: '#inicio', id: 'inicio' },
    { label: 'Juegos', href: '#juegos', id: 'juegos' },
    { label: 'Noticias', href: '#noticias', id: 'noticias' },
    { label: 'Comunidad', href: '#comunidad', id: 'comunidad' },
    { label: 'Soporte', href: '#soporte', id: 'soporte' },
];

export const socials: SocialLink[] = [
    { label: 'Discord', handle: 'yutanikgames', href: 'https://discord.com', icon: 'discord' },
    { label: 'X', handle: '@yutanikgames', href: 'https://x.com', icon: 'x' },
    { label: 'Instagram', handle: '@yutanikgames', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'YouTube', handle: 'Yutanik Games', href: 'https://youtube.com', icon: 'youtube' },
    { label: 'Twitch', handle: 'yutanik', href: 'https://twitch.tv', icon: 'twitch' },
    { label: 'LinkedIn', handle: 'Yutanik Games', href: 'https://linkedin.com', icon: 'linkedin' },
];

export const stats = [
    { value: '12M+', label: 'Jugadores en todo el mundo' },
    { value: '04', label: 'Franquicias originales' },
    { value: '27', label: 'Premios y nominaciones' },
    { value: '10', label: 'Años creando mundos' },
];

export const studio = {
    eyebrow: 'El estudio',
    title: 'Nacidos en Santa Cruz. Entrenados para el vacío.',
    body: 'Somos un estudio independiente boliviano que diseña mundos imposibles desde 2016. Empezamos con tres personas, una oficina prestada y una idea fija: hacer juegos que se sientan tan grandes como el espacio que exploran. Hoy somos un equipo de 48 personas y seguimos construyendo desde el mismo lugar.',
    facts: [
        { label: 'Sede', value: 'Santa Cruz de la Sierra, Bolivia' },
        { label: 'Fundación', value: '2016' },
        { label: 'Equipo', value: '48 personas' },
        { label: 'Motor', value: 'Tecnología propia' },
    ],
};
