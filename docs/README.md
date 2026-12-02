# AlertaVibra. — Landing Page

Landing page de **AlertaVibra.**, tecnología de alertas inclusivas (vibración y señales visuales) para personas con discapacidad auditiva, con simulador interactivo de alertas y formulario de inscripción.

## Estructura del repositorio

```
landing-page-solucion/
├── assets/
│   ├── images/
│   ├── icons/        (logo.svg)
│   ├── fonts/        (Inter .woff + licencia)
│   └── videos/
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── pages/
│   ├── index.html
│   └── confirmacion.html
├── docs/
│   └── README.md
├── favicon.ico
└── .gitignore
```

## Cómo ejecutarla

Abrir `pages/index.html` en el navegador (doble clic o Live Server de VS Code).
El formulario de inscripción redirige a `pages/confirmacion.html`.

## Notas

- La fuente **Inter** (400, 500, 600, 700) está incluida localmente en `assets/fonts/` y se declara con `@font-face` en `css/styles.css` (licencia OFL en `assets/fonts/LICENSE-Inter.txt`).
- `js/main.js` contiene el JavaScript de ambas páginas (simulador y resumen de confirmación).
- Íconos de la interfaz: SVG integrados en el HTML; `assets/icons/logo.svg` es el logo de marca.

## Créditos

Proyecto académico — HCI for UX Design (UPC).
