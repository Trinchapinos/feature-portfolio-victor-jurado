# Portfolio de Víctor Jurado Beltrán

Mi portfolio personal como estudiante de Desarrollo Web Full Stack en The Bridge. Es una web multipágina hecha con HTML, CSS y JavaScript, con contenido generado dinámicamente, modo claro y oscuro, un widget del clima y un formulario de contacto.

🌐 **Web publicada:** https://trinchapinos.github.io/feature-portfolio-victor-jurado/

## Qué incluye

- **Inicio:** presentación, habilidades, fichas de referencia rápida y proyectos en progreso.
- **Sobre mí:** biografía, experiencia, educación y valores personales.
- **Recursos:** enlaces útiles organizados en categorías con un sistema de pestañas (tabs).
- **Cheatsheets:** tres páginas de consulta rápida (HTML, CSS y JavaScript) con navegación lateral.
- **Contacto:** formulario que envía los mensajes por email.

## Funcionalidades

- **Modo oscuro y claro:** el botón del header cambia el tema y se guarda la preferencia en `localStorage`. El modo oscuro es el predeterminado.
- **Widget del clima:** usa la geolocalización del navegador y la API de [WeatherAPI.com](https://www.weatherapi.com/) para mostrar el icono, la temperatura y la ciudad en el header. Hay que aceptar el permiso de ubicación para que aparezca.
- **Contenido dinámico:** las habilidades, las cheatsheets y los recursos se generan con JavaScript (`filter`, `map` e `innerHTML`) a partir de archivos de datos.
- **Header y footer inyectados con JavaScript** mediante plantillas, para no repetirlos en cada página.
- **Menú responsive:** menú hamburguesa lateral con animación en pantallas pequeñas.
- **Formulario de contacto:** enviado con [FormSubmit](https://formsubmit.co/), sin necesidad de backend.
- **Proyectos en progreso:** tarjetas con descripción, tecnologías y enlaces a GitHub y a la demo.

## Tecnologías

- HTML5
- CSS3 (variables, Flexbox, Grid, media queries)
- JavaScript (módulos ES, `fetch`, `async/await`, `localStorage`)
- WeatherAPI.com
- FormSubmit
- Git y GitHub (GitHub Pages para publicarlo)

## Autor

**Víctor Jurado Beltrán**
- GitHub: [@Trinchapinos](https://github.com/Trinchapinos)
