# Portfolio de Agustín Purici

Soy Agustín Purici, **Full Stack Developer**. En este portfolio presento mi experiencia, mi formación y una selección de proyectos web, desde sitios institucionales hasta un agente de IA para gestionar inventarios.

## Proyectos destacados

| Proyecto | Funcionalidad | Tecnologías |
| --- | --- | --- |
| [Nexo — AI Inventory Agent](https://github.com/aguspurici/nexo-ai-inventory) | Permite consultar el stock en lenguaje natural y pide confirmación antes de crear, editar o eliminar productos. | React, TypeScript, Python, FastAPI y MongoDB |
| Sistema de Gestión de Libros | Permite a usuarios autenticados consultar, agregar, editar y eliminar libros del catálogo. | React, TypeScript, FastAPI y PostgreSQL |
| SMP Alarmas | Sitio institucional para una empresa de seguridad, diseñado primero para dispositivos móviles. | React, TypeScript y CSS |

## Secciones del portfolio

Inicio · Sobre mí · Habilidades · Proyectos · Experiencia · Educación · Contacto

## Funcionalidades

- Selector de idioma con contenido en español (`/`) e inglés (`/en`) y CV en PDF en ambos idiomas.
- Diseño responsive con menú compacto en pantallas pequeñas e indicador de la sección activa.
- Tema claro y oscuro con la preferencia guardada en el navegador.
- Contacto directo por correo electrónico y WhatsApp.
- Metadatos por idioma, imágenes para compartir en redes y mapa del sitio.

## Tecnologías del portfolio

- **Aplicación** — Next.js 16 con App Router, React 19 y TypeScript.
- **Interfaz** — Tailwind CSS 4, Lucide React y Framer Motion.
- **Calidad de código** — ESLint y comprobación de tipos con TypeScript en modo estricto.

## Instalación y ejecución local

Necesitás Git, Node.js 20.9.0 o superior y npm.

```bash
git clone https://github.com/aguspurici/mi-portafolio.git
cd mi-portafolio
npm ci
npm run dev
```

Abrí el portfolio en [español](http://localhost:3000) o en [inglés](http://localhost:3000/en).

Para revisar el código, ejecutá `npm run lint` y `npm run typecheck`. Para probar la versión de producción, ejecutá `npm run build` y luego `npm start`.

## Estructura del proyecto

```text
public/             Imágenes, íconos, identidad visual y archivos del CV
scripts/            Verificación del sitio compilado
src/
├── app/            Rutas por idioma, API y metadatos
├── components/     Secciones, navegación, efectos y componentes de interfaz
├── data/           Perfil, proyectos, habilidades y trayectoria
├── dictionaries/   Textos en español e inglés
├── lib/            Utilidades de rutas y configuración del sitio
├── types/          Tipos de TypeScript
└── proxy.ts        Reglas de redirección y reescritura por idioma
```

## Autor

**Agustín Purici** · [GitHub](https://github.com/aguspurici) · [LinkedIn](https://www.linkedin.com/in/agustin-purici-059953244)

## Licencia

Este repositorio no tiene una licencia definida.
