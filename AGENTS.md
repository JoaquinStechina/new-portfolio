# new-portfolio: portfolio personal en Next.js

Sitio de una sola página (Next.js 16, React 19, Tailwind 4) que se despliega como imagen Docker en un VPS compartido.

## Dónde vive cada cosa

| Ruta | Qué tiene |
|---|---|
| `src/app/` | `layout.tsx` (metadata, fuentes, TopBar), `page.tsx` (orden de las secciones), `globals.css` (colores y tokens), `fonts/` (Lilita One para títulos, Rubik para texto) |
| `components/` | una carpeta por sección: `TopBar`, `MainTitle`, `Projects`, `Skills`, `Experiences`, `Contact` |
| `components/Projects/` | el mazo: `Hand.tsx` (abanico, arrastre, teclado, vista de mesa), `ProjectCard/` (una carta), `useFoil.ts` (inclinación) y `foil.ts` (brillo en WebGL) |
| `components/Suits/` | los tres palos (frontend, backend, design) que marcan cartas y expertise |
| `components/ui/` | componentes base estilo shadcn (config en `components.json`) |
| `components/Icons/` | íconos SVG como componentes, exportados en `index.ts` |
| `src/types/` | tipos de los datos de proyectos y experiencia |
| `lib/utils.ts` | `cn()` para combinar clases |
| `public/ProjectImages/` | capturas de los proyectos en `.webp` |
| `__tests__/` | tests con Vitest y Testing Library |

`components/` está en la raíz, no dentro de `src/`; el alias `@/` apunta a la raíz.

## Según la tarea

| Si vas a… | Abrí |
|---|---|
| agregar o editar un proyecto | `components/Projects/projects.json` (campos en `src/types/ProjectProps.ts`); la imagen va en `public/ProjectImages/` como `.webp`. `link: null` muestra "The code is private.": usalo si el repo no es público. `color` tiene que ser claro o medio, porque encima va tinta oscura |
| agregar o editar experiencia | `components/Experiences/experience.json`. Una empresa nueva necesita además su ícono en `components/Icons/`, el export en `components/Icons/index.ts` y su entrada en `iconMap` de `components/Experiences/Experiences.tsx` |
| cambiar las tecnologías de Skills | `components/Skills/Skills.tsx` |
| cambiar título, metadata o fuente | `src/app/layout.tsx` |
| cambiar colores, tipografía o estilo | `DESIGN.md` primero: explica el sistema visual y sus reglas; los tokens están en `src/app/globals.css` |
| cambiar links de la barra o redes | `components/TopBar/TopBar.tsx` |
| tocar el formulario de contacto | `components/Contact/Contact.tsx` (EmailJS; ver Entorno) |
| revisar rendimiento | `PERFORMANCE.md`: análisis anterior; sus 12 puntos se trabajaron en el commit `b7f0b70` |
| desplegar | sección Deploy, abajo |

## Comandos

- `npm run dev`: servidor local en http://localhost:3000
- `npm run test:run`: corre los tests una vez (`npm test` queda en modo watch)
- `npm run lint`
- `npm run build`: build standalone (`output: "standalone"` en `next.config.ts`)

## Entorno

`.env` (ignorado por git) define `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` y `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`. Como son `NEXT_PUBLIC_*`, se incrustan al compilar: cambiarlos exige volver a hacer el build, no alcanza con reiniciar.

## Deploy

- `Dockerfile` (multi-stage, Node 24, arranca con `node server.js`) y `docker-compose.yml` (proyecto `portfolio`, servicio `portfolio:3000`).
- En el VPS: subir los archivos y el `.env` a `/opt/portfolio` y correr `docker compose up -d --build`.
- El contenedor no publica puertos. Lo alcanzan los proxies de **otros proyectos** del mismo VPS por la red externa `biblia_internal`: el HTTPS (443) lo sirve el Caddy de biblia y el HTTP (80) el nginx de lubricentro, que redirige a HTTPS.
- Esos proxies no están en este repo: cambiar o redesplegar biblia o lubricentro puede borrar los bloques del portfolio. Respaldá su configuración antes de tocarla.
- El DNS está en Cloudflare en modo "DNS only", porque Caddy valida el certificado por TLS-ALPN.
