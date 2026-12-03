import type { IconName } from '../components/ui/icons';

export interface CommunitySpace {
    id: string;
    game: string;
    platform: string;
    icon: IconName;
    members: string;
    description: string;
    href: string;
}

export const community = {
    title: 'La comunidad es el quinto jugador.',
    body: 'Cada mundo que construimos tiene su propia tripulación. Encuentra la tuya, comparte estrategias, organiza partidas y ayuda a dar forma a lo que viene.',
    discord: {
        members: '24.8K',
        online: '3.1K',
        href: 'https://discord.com',
    },
};

export const communitySpaces: CommunitySpace[] = [
    {
        id: 'orbital',
        game: 'Orbital Vanguard',
        platform: 'Discord',
        icon: 'discord',
        members: '11.2K miembros',
        description: 'Escuadrones, torneos semanales y canales de voz para coordinar la próxima incursión.',
        href: 'https://discord.com',
    },
    {
        id: 'umbral',
        game: 'Umbral Protocol',
        platform: 'Discord',
        icon: 'discord',
        members: '6.4K miembros',
        description: 'Teorías, rutas de sigilo y grupos para misiones cooperativas de cuatro operativos.',
        href: 'https://discord.com',
    },
    {
        id: 'kaira',
        game: 'Kaira: Última Señal',
        platform: 'Reddit',
        icon: 'reddit',
        members: '38K lectores',
        description: 'Análisis, arte de fans y conversaciones sobre la historia, sin miedo a los spoilers.',
        href: 'https://www.reddit.com/',
    },
    {
        id: 'void',
        game: 'Void Runners',
        platform: 'Steam',
        icon: 'steam',
        members: '2.2K en el hub',
        description: 'Récords de circuitos, repeticiones imposibles y pruebas abiertas de la temporada.',
        href: 'https://store.steampowered.com/',
    },
];
