# Portfolio de Gastón Reynoso

Mi portfolio personal: una sola página con mi presentación en video, proyectos, stack, formación y contacto. Está en español e inglés, tiene modo claro y oscuro y está pensada primero para celular.

Demo: https://gaston-reynoso.vercel.app

## Tecnologías

- React
- TypeScript
- Vite
- CSS propio, sin librerías de estilos

## Cómo correrlo

```bash
npm install
npm run dev
```

El proyecto queda en `http://localhost:5173`.

Para generar la versión de producción: `npm run build`. Para revisar el código: `npm run lint`.

## Estructura

```
public/          foto, CV, íconos y el script del tema
src/
├── components/  secciones de la página, con su CSS
├── data/        proyectos, stack, formación y perfil
├── hooks/       hooks propios
├── i18n/        idioma (español e inglés)
├── App.tsx
├── index.css    variables de color y estilos globales
└── main.tsx
vercel.json      encabezados de seguridad para el deploy
```
