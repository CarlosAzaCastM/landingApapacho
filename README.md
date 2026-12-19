<p align="center"><img src="public/LogoApapacho.jpg" alt="Apapacho" width="120"></p>

# Apapacho — landingApapacho

Sitio web oficial de Restaurante Apapacho ([restauranteapapacho.com](https://restauranteapapacho.com)): página principal, menús digitales y experiencias del restaurante.

![Astro](https://img.shields.io/badge/Astro-FF5D01?style=flat-square&logo=astro&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![daisyUI](https://img.shields.io/badge/daisyUI-5A0EF8?style=flat-square&logo=daisyui&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)

## Características principales

- Página principal con hero, experiencias (con carrusel), ubicación y horarios, y botón flotante de WhatsApp.
- Menús digitales en `/desayunos`, `/comidas` y `/legado-hidrocalido` (también `/menu-hidrocalido`), alimentados desde un único archivo de datos (`src/data/menus.ts`) con buscador y filtros por categoría.
- Selector de idioma ES/EN/JA/FR/ZH en Comidas, Desayunos y Legado Hidrocálido, con diccionarios estáticos pre-traducidos.
- Tarjetas de platillo con fotografía real, imagen ilustrativa etiquetada o diseño tipográfico editorial cuando aún no hay foto.
- Sitemap generado con `@astrojs/sitemap` y `robots.txt` en `public/`.
- Identidad visual propia: paleta oficial (arena, adobe, ladrillo, oro, verde mayólico) y tipografía EB Garamond, definidas en `tailwind.config.mjs`.

## Tech Stack

- **Frontend:** Astro 7, Tailwind CSS 3, daisyUI 4, TypeScript (datos e i18n en `src/data/` y `src/i18n/`).
- **Despliegue:** sitio estático en producción en restauranteapapacho.com (Cloudflare Pages).

## Instalación y uso

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run preview  # vista previa del build
```

## Actualizar los menús

Los menús de **Desayunos**, **Comidas** y **Legado Hidrocálido** están centralizados en `src/data/menus.ts`; las fotografías optimizadas (`.webp`) viven en `public/menus/desayunos/`, `public/menus/comidas/` y `public/menus/legado-hidrocalido/`. No es necesario tocar componentes ni páginas `.astro` para cambiar precios, descripciones o fotos, ni para agregar u ocultar platillos (`activo: false`). La guía completa, con la estructura de cada platillo y las operaciones frecuentes, está en [ACTUALIZAR_MENUS.md](ACTUALIZAR_MENUS.md). Antes de publicar, verifica con `npm run dev` y `npm run build`.
