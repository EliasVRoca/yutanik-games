import fronteraHelada from '../../images/news/frontera-helada.webp';
import protocolo from '../../images/news/protocolo.webp';
import comunidad from '../../images/news/comunidad.webp';
import earth from '../../images/news/earth.webp';

export interface NewsItem {
    id: string;
    category: string;
    date: string;
    isoDate: string;
    title: string;
    excerpt: string;
    image: string;
    href: string;
    readTime: string;
}

export const featuredNews: NewsItem = {
    id: 'frontera-helada',
    category: 'Lanzamiento',
    date: '21 Nov 2026',
    isoDate: '2026-11-21',
    title: 'Frontera Helada: la expansión de Orbital Vanguard ya está aquí',
    excerpt:
        'Un nuevo sector, cuatro naves y una campaña cooperativa de ocho horas. El capítulo más ambicioso de nuestra franquicia insignia ya está disponible sin costo para quienes posean el juego base.',
    image: fronteraHelada,
    href: '#noticias',
    readTime: '4 min de lectura',
};

export const news: NewsItem[] = [
    {
        id: 'protocolo-24',
        category: 'Actualización',
        date: '06 Nov 2026',
        isoDate: '2026-11-06',
        title: 'Umbral Protocol 2.4: nuevo operativo y mapa orbital',
        excerpt: 'Sigilo mejorado, un mapa inédito y soporte para pantallas ultrawide.',
        image: protocolo,
        href: '#noticias',
        readTime: '3 min',
    },
    {
        id: 'estudio-sessions',
        category: 'Estudio',
        date: '18 Oct 2026',
        isoDate: '2026-10-18',
        title: 'Así diseñamos el sonido del vacío en Kaira',
        excerpt: 'Nuestro equipo de audio abre las sesiones de grabación del próximo parche.',
        image: comunidad,
        href: '#noticias',
        readTime: '6 min',
    },
    {
        id: 'copa-orbital',
        category: 'Esports',
        date: '30 Sep 2026',
        isoDate: '2026-09-30',
        title: 'La Copa Orbital 2026 ya tiene fecha y sedes',
        excerpt: 'Ocho equipos, tres continentes y una final en Santa Cruz de la Sierra.',
        image: earth,
        href: '#noticias',
        readTime: '2 min',
    },
];
