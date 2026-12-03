import orbitalVanguard from '../../images/games/orbital-vanguard.webp';
import umbralProtocol from '../../images/games/umbral-protocol.webp';
import kaira from '../../images/games/kaira.webp';
import voidRunners from '../../images/games/void-runners.webp';

import type { IconName } from '../components/ui/icons';

export interface GamePlatform {
    name: string;
    icon: IconName;
    href: string;
}

export interface Game {
    id: string;
    index: string;
    title: string;
    subtitle: string;
    genre: string;
    year: string;
    status: string;
    description: string;
    image: string;
    accent: string;
    meta: string;
    players: string;
    platforms: GamePlatform[];
}

export const games: Game[] = [
    {
        id: 'orbital-vanguard',
        index: '01',
        title: 'Orbital Vanguard',
        subtitle: 'La guerra por la última órbita.',
        genre: 'Combate espacial 6v6',
        year: '2024',
        status: 'Disponible ahora',
        description:
            'Dogfights a velocidad de escape, destructores que se parten en dos y una flota que responde a cada decisión de tu escuadrón. Nuestro juego insignia y la razón por la que miles de pilotos se conectan cada noche.',
        image: orbitalVanguard,
        accent: '#6ff3ff',
        meta: '92% reseñas positivas',
        players: '8.4M jugadores',
        platforms: [
            { name: 'Steam', icon: 'steam', href: 'https://store.steampowered.com/' },
            { name: 'PlayStation', icon: 'playstation', href: 'https://store.playstation.com/' },
            { name: 'Xbox', icon: 'xbox', href: 'https://www.xbox.com/games' },
            { name: 'Epic Games', icon: 'epic', href: 'https://store.epicgames.com/' },
        ],
    },
    {
        id: 'umbral-protocol',
        index: '02',
        title: 'Umbral Protocol',
        subtitle: 'La oscuridad también obedece.',
        genre: 'Shooter táctico de infiltración',
        year: '2025',
        status: 'Disponible ahora',
        description:
            'Un operativo de cuatro. Una estación orbital a oscuras. Cero refuerzos. Sigilo, hackeo y decisiones que cambian el final de cada misión en un mundo que reacciona a tu rastro.',
        image: umbralProtocol,
        accent: '#ff6b3d',
        meta: '91% reseñas positivas',
        players: '3.1M jugadores',
        platforms: [
            { name: 'Steam', icon: 'steam', href: 'https://store.steampowered.com/' },
            { name: 'PlayStation', icon: 'playstation', href: 'https://store.playstation.com/' },
            { name: 'Xbox', icon: 'xbox', href: 'https://www.xbox.com/games' },
        ],
    },
    {
        id: 'kaira',
        index: '03',
        title: 'Kaira: Última Señal',
        subtitle: 'Una transmisión. Un planeta. Nadie más.',
        genre: 'Aventura narrativa',
        year: '2023',
        status: 'Disponible ahora',
        description:
            'La última operadora de una estación de escucha recibe una señal que no debería existir. Una historia sobre soledad, memoria y lo que elegimos transmitir cuando ya no queda nadie al otro lado.',
        image: kaira,
        accent: '#c9a7ff',
        meta: 'Premio a Mejor Narrativa',
        players: '1.7M jugadores',
        platforms: [
            { name: 'Steam', icon: 'steam', href: 'https://store.steampowered.com/' },
            { name: 'Nintendo Switch', icon: 'nintendoSwitch', href: 'https://www.nintendo.com/store/' },
            { name: 'PlayStation', icon: 'playstation', href: 'https://store.playstation.com/' },
        ],
    },
    {
        id: 'void-runners',
        index: '04',
        title: 'Void Runners',
        subtitle: 'Velocidad sin atmósfera.',
        genre: 'Carreras antigravedad',
        year: '2026',
        status: 'Nuevo lanzamiento',
        description:
            'Circuitos que atraviesan anillos planetarios a 900 km/h, música que sube contigo y Derrapes que desafían la física. Nuestro lanzamiento más reciente, ya disponible en todas las plataformas.',
        image: voidRunners,
        accent: '#6ff3ff',
        meta: 'Nuevo · Temporada 01',
        players: '2.2M jugadores',
        platforms: [
            { name: 'Steam', icon: 'steam', href: 'https://store.steampowered.com/' },
            { name: 'PlayStation', icon: 'playstation', href: 'https://store.playstation.com/' },
            { name: 'Xbox', icon: 'xbox', href: 'https://www.xbox.com/games' },
            { name: 'Epic Games', icon: 'epic', href: 'https://store.epicgames.com/' },
        ],
    },
];
