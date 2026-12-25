# Enlace Operativo · Seguridad Privada

Landing page estática de **Enlace Operativo de Seguridad Privada, E.O.S.P., S.A. de C.V.**

Empresa 100% mexicana con más de 10 años de experiencia y permiso federal
`DGSP/193-16/3178` para todo el territorio nacional.

Publicada en https://www.enlaceoperativo.mx (Vercel). Lo que entra a `main` sale
en producción.

## Contenido

HTML, CSS y JavaScript sin build ni dependencias:

- `index.html`: todo el contenido, los íconos y el mapa de cobertura (SVG).
- `styles.css`: estilos. Los colores y medidas base están en `:root`.
- `main.js`: menú móvil, aparición al hacer scroll, videos, mapa y botón de WhatsApp.
- `img/`: logo, fotografías, uniformes, flotilla y logos de clientes, en WebP.
- `video/`: los dos videos y su imagen de portada.
- `fonts/`: tipografía Hanken Grotesk.

## Cómo verlo

Abrí `index.html` en el navegador, o levantá un servidor estático:

```bash
python3 -m http.server 4321
```

Y entrá a http://localhost:4321

## Notas técnicas

- Tipografía **Hanken Grotesk** (300 a 700) servida desde el propio sitio.
- Azul noche `#0A1124`, gris `#F3F5F9` y el azul del logo `#2F2FD3`, reservado
  para botones, enlaces y el mapa.
- Los videos están en silencio y en loop, y solo se reproducen cuando se ven.
- Puntos de quiebre en 1180, 960 y 680px. El menú móvil aparece desde 960px.
- Respeta `prefers-reduced-motion` y el contenido se lee aunque falle el
  JavaScript.
