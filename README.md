# Portfolio de Andrea Braojos

**Autora:** Andrea Braojos  
**URL:** https://andreabraojos.github.io/andreabraojos/

Portfolio personal desarrollado en HTML5 y CSS para la asignatura Desarrollo de Web y de Apps.

## Páginas

- **index.html:** presentación personal, habilidades, formación y proyectos destacados.
- **proyectos.html:** proyectos de desarrollo web, programación y análisis de datos.
- **contacto.html:** formulario de contacto en HTML, correo y enlaces profesionales.
- **sobre-mi.html:** trayectoria, cita, línea de tiempo, vídeo, preguntas frecuentes e indicadores de nivel.

## Recursos y fuentes

- **Vídeo:** *The Psychology of People Who Want to Do Everything*, incrustado desde YouTube: https://www.youtube.com/watch?v=3NGL3K6_iEk
- **Audio:** no se ha incluido una canción.
- **Tipografía:** Nunito, de Google Fonts, enlazada con `display=swap`.
- **Logo y favicon:** monograma AB creado en SVG y exportado a PNG para el favicon.
- **Portada e imagen Open Graph:** imagen creada para este portfolio con asistencia de generación de imágenes por IA.
- **Capturas de proyectos:** materiales de los proyectos y prácticas presentados en el portfolio.
- **Iconos de correo, GitHub y LinkedIn:** [Tabler Icons](https://github.com/tabler/tabler-icons), distribuidos con licencia MIT.

## Características

HTML semántico, navegación con teclado, enlace para saltar al contenido, imágenes con dimensiones declaradas y carga diferida donde corresponde, portada WebP con respaldo PNG y metadatos para buscadores y redes sociales.

JavaScript carga seis proyectos desde `data/proyectos.json` y genera las tarjetas.
Los filtros por tecnología actualizan las tarjetas y el contador.
El tema claro u oscuro se conserva al recargar y al cambiar de página.
El formulario muestra errores al salir del campo y al enviar, sin enviar datos a un servidor.

## Estilos

La hoja de estilos se organiza en cinco bloques comentados: variables, base, maquetación, componentes y responsive y preferencias. Se utiliza `border-box`, un contenedor centrado de hasta `75rem`, Flexbox para la cabecera, el pie y las tarjetas, y Grid para los proyectos y la distribución de Sobre mí. Los colores se declaran como variables en `:root` y se redefinen para el modo oscuro.

### Paleta

| Variable | Tema claro | Tema oscuro |
| --- | --- | --- |
| `--color-fondo` | `#f5f7fb` | `#0f172a` |
| `--color-texto` | `#182238` | `#e2e8f0` |
| `--color-primario` | `#2448a5` | `#93c5fd` |
| `--color-primario-hover` | `#183477` | `#bfdbfe` |
| `--color-acento` | `#825b17` | `#fbbf24` |
| `--color-superficie` | `#ffffff` | `#1e293b` |
| `--color-borde` | `#d2d9e7` | `#64748b` |
| `--color-sombra` | `#18223814` | `#0000004d` |
| `--color-error` | `#b42318` | `#fda4af` |
| `--color-fondo-error` | `#fff1f0` | `#451a23` |

### Contraste

Ratios calculadas a partir de la luminancia relativa sRGB, redondeadas a dos decimales. Estos cálculos no sustituyen las capturas del comprobador WebAIM exigidas en la actividad.

| Uso y combinación | Claro | Oscuro |
| --- | --- | --- |
| Texto / fondo | 14,78:1 | 14,48:1 |
| Texto / superficie | 15,85:1 | 11,87:1 |
| Enlace primario / fondo | 7,69:1 | 9,90:1 |
| Enlace primario / superficie | 8,25:1 | 8,11:1 |
| Enlace hover / superficie | 11,69:1 | 10,30:1 |
| Texto de botón (superficie) / primario | 8,25:1 | 8,11:1 |
| Texto de botón hover (superficie) / primario-hover | 11,69:1 | 10,30:1 |
| Texto de insignia (superficie) / acento | 6,07:1 | 8,76:1 |
| Texto / fondo de error | 14,41:1 | 11,95:1 |

Todas estas combinaciones superan 4,5:1 para texto normal. Los bordes y las sombras se utilizan como elementos decorativos, sin transmitir información por sí solos.

### Tipografía y medidas

Se utiliza Nunito con pesos 400 y 700 desde Google Fonts y `sans-serif` como alternativa. El cuerpo mantiene interlineado `1.6`, el texto de párrafo mide `1rem` y su longitud se limita a `65ch` salvo grupos de formulario y componentes que necesitan otro ancho. Los títulos de página utilizan `clamp()`. Los espacios y la tipografía utilizan unidades relativas; los píxeles se reservan para bordes y sombras.

### Breakpoints y preferencias

- Base móvil: una columna de proyectos y de secciones en Sobre mí.
- Desde `48rem` (768px con tamaño raíz de 16px): Sobre mí pasa a dos columnas. La rejilla adaptable permite dos columnas de proyectos.
- Desde `64rem` (1024px con tamaño raíz de 16px): la rejilla de proyectos dispone de tres columnas. EPANET destacado ocupa la fila completa.
- Las imágenes se adaptan al contenedor. El vídeo mantiene una proporción `16 / 9` y ancho `100%`.
- `prefers-color-scheme: dark` aplica el tema oscuro y `color-scheme: light dark` adapta los controles nativos.
- Las transiciones de `180ms` se activan únicamente con `prefers-reduced-motion: no-preference`.
- Los enlaces, botones, campos y desplegables de preguntas tienen estados visibles de interacción y foco. El formulario distingue los datos inválidos con `:user-invalid`.


## Licencia de los iconos de Tabler

MIT License

Copyright (c) 2020-2026 Paweł Kuna

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.