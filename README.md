# Enlace Operativo · Seguridad Privada

Landing page estática de **Enlace Operativo de Seguridad Privada, E.O.S.P., S.A. de C.V.**

Empresa 100% mexicana con más de 10 años de experiencia y permiso federal
`DGSP/193-16/3178` para todo el territorio nacional.

## Contenido

Un único `index.html` (HTML + CSS + JS en línea, sin build ni dependencias) y la
carpeta `img/` con el logo, las fotografías del personal, los uniformes, la
flotilla, el mapa de cobertura y los logos de clientes.

Secciones: hero, cifras, quiénes somos, pilares, servicios, servicios
especializados, personal y perfil del guardia, uniformes, equipo y tecnología,
unidades de supervisión, autorizaciones, cobertura nacional, vínculo comercial y
contacto.

## Cómo verlo

Abrí `index.html` en el navegador, o levantá un servidor estático:

```bash
python3 -m http.server 4321
```

Y entrá a http://localhost:4321

## Notas técnicas

- Tipografía **Quantico** (400 / 700) desde Google Fonts, con fallback
  `Arial Narrow, sans-serif`.
- Acento `#15BCDF`, base `#F2F1F0` y una escalera de grises para las secciones.
- Los dos videos de fondo se sirven desde un CDN externo. Están en silencio, en
  loop, con `playsinline` y un reintento de `play()` cada segundo y al primer
  click o touch, para sobrevivir a las políticas de autoplay.
- Punto de quiebre móvil en 700px: el video pasa arriba sin recorte y el
  titular arranca justo debajo.
- La aparición al hacer scroll usa `IntersectionObserver` con red de seguridad:
  si el observador no responde, el contenido queda visible igual.
