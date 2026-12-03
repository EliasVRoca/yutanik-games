import type { IconName } from '../components/ui/icons';

export interface FaqItem {
    question: string;
    answer: string;
}

export interface SupportChannel {
    title: string;
    description: string;
    action: string;
    href: string;
    icon: IconName;
    meta?: string;
}

export const support = {
    title: 'Soporte en línea directa.',
    body: 'Algo se rompió, una misión no carga o simplemente necesitas una mano. Nuestro equipo responde desde Santa Cruz, en español y en inglés.',
    hours: 'Lun–Vie · 09:00–18:00 (GMT-4)',
    response: 'Respuesta promedio: 6 horas',
};

export const supportChannels: SupportChannel[] = [
    {
        title: 'Soporte técnico',
        description: 'Problemas de instalación, rendimiento o acceso a tu cuenta.',
        action: 'Escribir al equipo',
        href: 'mailto:soporte@yutanik.games',
        icon: 'headset',
        meta: 'soporte@yutanik.games',
    },
    {
        title: 'Centro de ayuda',
        description: 'Guías, requisitos y soluciones rápidas para cada uno de nuestros juegos.',
        action: 'Pedir una guía',
        href: 'mailto:soporte@yutanik.games?subject=Consulta%20al%20centro%20de%20ayuda',
        icon: 'shield',
        meta: 'Base de conocimiento',
    },
    {
        title: 'Estado del servicio',
        description: 'Disponibilidad de servidores y mantenimientos programados.',
        action: 'Consultar estado',
        href: 'mailto:soporte@yutanik.games?subject=Estado%20del%20servicio',
        icon: 'globe',
        meta: 'Servicios en línea',
    },
];

export const faqs: FaqItem[] = [
    {
        question: '¿En qué plataformas puedo jugar los títulos de Yutanik?',
        answer: 'Nuestros juegos están disponibles en PC (Steam y Epic Games Store), PlayStation 5, Xbox Series X|S y, en el caso de Kaira, también en Nintendo Switch. Cada ficha en la sección Juegos indica las tiendas exactas.',
    },
    {
        question: '¿Orbital Vanguard y Umbral Protocol tienen cross-play?',
        answer: 'Sí. Ambos títulos admiten cross-play y progresión compartida entre PC, PlayStation y Xbox. Solo necesitas vincular tu cuenta de Yutanik desde el menú del juego para mantener tu progreso en todas las plataformas.',
    },
    {
        question: '¿Cómo reporto un error o un problema de rendimiento?',
        answer: 'Escríbenos a soporte@yutanik.games con tu plataforma, la versión del juego y una descripción del problema. Si es posible, adjunta una captura o el archivo de registro; eso nos ayuda a reproducirlo mucho más rápido.',
    },
    {
        question: '¿Puedo pedir un reembolso directamente a Yutanik?',
        answer: 'Las compras se gestionan a través de la tienda donde adquiriste el juego, así que el reembolso debe solicitarse en Steam, PlayStation Store, Microsoft Store o Epic Games Store según corresponda. Podemos ayudarte a preparar la solicitud si lo necesitas.',
    },
];
