# Base de conocimiento – e Viajes

Centro de ayuda de e Viajes: artículos y soluciones para pasajeros, conductores y el equipo de soporte.

Sitio: https://jechev1.github.io/Base-de-conocimiento/

## Cómo funciona

1. La persona busca su problema o elige una categoría.
2. Abre el artículo y sigue la solución paso a paso.
3. Si no se resuelve, prepara un reporte. Antes de terminarlo se le sugieren artículos relacionados, y al final se genera un resumen para copiar y pegar en la app (Ayuda › Nuevo ticket).

El sitio no envía datos a ningún servidor: todo ocurre en el navegador.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Página y política de seguridad (CSP) |
| `styles.css` | Estilos |
| `app.js` | Navegación, buscador y flujo de reporte |
| `data.js` | Categorías y artículos |
| `logo.png` | Logo de e Viajes |

## Agregar o editar un artículo

Edita el arreglo `articles` en `data.js`. Cada artículo usa los campos estándar:

| Campo | Descripción |
|---|---|
| `id` | Identificador único, por ejemplo `KB-APP-018` |
| `title` | Título como pregunta o problema (máximo 80 caracteres) |
| `cat` / `sub` | Categoría (`app`, `ops`, `sec`, `tec`, `web`) y subcategoría |
| `level` | `Usuario` (pasajeros y conductores) o `Soporte` (equipo de e Viajes) |
| `module` | Parte de e Viajes involucrada |
| `priority` | `Baja`, `Media`, `Alta` o `Crítica` |
| `desc` | Descripción del problema |
| `prev` | Cómo identificarlo: síntomas y mensajes exactos |
| `steps` | Pasos de la solución |
| `evidence` | Evidencia útil para reportarlo |
| `related` | IDs de artículos relacionados |
| `tags` | Palabras clave para el buscador, incluidos sinónimos |
| `faq` | `true` si aparece en Preguntas frecuentes |

Responsable, estado, versión y fechas se definen en `meta`, dentro de `data.js`.

## Niveles y privacidad

- El sitio es público. Los artículos de nivel **Soporte** se muestran al elegir «Equipo de soporte», pero cualquier visitante puede verlos: el selector organiza el contenido, no controla el acceso. Por eso solo deben describir procedimientos del panel.
- El nivel técnico (endpoints, base de datos, detalles de servidores) no se publica aquí. Necesitaría un sitio con inicio de sesión.
- El borrador del reporte se guarda solo en la pestaña del navegador (`sessionStorage`) y se borra al cerrarla.
