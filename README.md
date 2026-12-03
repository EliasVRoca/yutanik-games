# Yutanik Games

Landing page del estudio de videojuegos Yutanik Games (Santa Cruz de la Sierra, Bolivia). Presenta los juegos insignia del estudio, sus últimos lanzamientos, sus comunidades y los canales de soporte y contacto.

## Stack

- **Backend:** Laravel for Rust + Inertia v3, una única ruta `GET /` que renderiza la página `Home`.
- **Frontend:** React 19 + TypeScript + Tailwind CSS v4 sobre Vite Plus.
- **Datos:** contenido de ejemplo tipado en `resources/js/data/` (juegos, noticias, comunidades, soporte y datos del estudio).
- **Animación:** sin librerías externas; se resuelve con CSS, IntersectionObserver y transiciones nativas.

## Secciones

1. **Inicio:** hero a pantalla completa con crossfade de imágenes espaciales, HUD, retícula, destellos y navegación por escenas.
2. **Estudio:** manifiesto, ficha del estudio y métricas.
3. **Juegos:** selector interactivo con arte, descripción y enlaces a tiendas oficiales.
4. **Noticias:** nota destacada y lista de lanzamientos y actualizaciones.
5. **Comunidad:** panel de Discord y comunidades por juego.
6. **Soporte:** canales directos, estado del servicio y preguntas frecuentes en acordeón.
7. **Contacto:** correo corporativo con copiado al portapapeles, redes y ubicación.

## Estructura

```
src/routes/web.rs                  Ruta Inertia "/" -> Home
tests/home.rs                      Test de render de la página
resources/css/app.css              Tokens, base y animaciones globales
resources/js/pages/Home.tsx        Composición de la landing
resources/js/components/layout/    Header, Footer, Logo
resources/js/components/home/      Secciones de la landing
resources/js/components/ui/        Componentes reutilizables (Icon, Reveal, etc.)
resources/js/data/                 Datos de ejemplo tipados
resources/images/                  Imágenes locales (hero, juegos, noticias, estudio)
```

## Comandos

```sh
npm run dev          # Servidor Laravel + Vite + queue
npm run build        # Assets de producción
npm run build:ssr    # Build de cliente + SSR
npm run types:check  # TypeScript
npm run check        # Lint / formato / tipos
cargo test           # Tests del backend
cargo clippy --all-targets
```

## Recursos

- Fotografía espacial: [Unsplash](https://unsplash.com) (incluye material de dominio público de NASA).
- Tipografías: [Bunny Fonts](https://fonts.bunny.net) — Space Grotesk, Instrument Sans y JetBrains Mono.
- Los juegos, correos y métricas son datos de ejemplo para la demostración. Los enlaces de tiendas y redes apuntan a las plataformas reales.
# yutanik-games
