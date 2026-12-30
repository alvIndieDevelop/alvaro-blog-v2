# Archivo histórico · ALVINDIE_OS V6.1

Snapshot de páginas antiguas y prototipos anteriores, conservado fuera de `src/app` para evitar rutas públicas. No contiene datos privados nuevos. Las rutas públicas existentes se mantienen como redirecciones a las aplicaciones equivalentes del escritorio. No se eliminan los artículos MDX, proyectos, personajes ni otros recursos. El código archivado conserva sus rutas de importación originales como referencia; no forma parte de la compilación activa.

## Rutas activas y compatibilidad en V6.2

| Ruta anterior | Aplicación o ruta actual |
|---|---|
| /forge | /projects |
| /library y /library/:slug | /blog y /blog/:slug |
| /workshop | /lab |
| /tavern y /tavern/tales/:slug | /blog y /blog/:slug |
| /services | /about |
| /map, /redisenio, /os-3d | / |
| /os | /web |

El prefijo de idioma permanece. Las redirecciones son HTTP 308, definidas en next.config.mjs, con stubs de compatibilidad como respaldo. Las rutas /, /about, /projects, /blog, /shop, /team, /lab y /terminal abren la misma interfaz CRT; /web es exactamente el mismo escritorio en modo plano inicial, no la antigua web RPG. Artículos y proyectos tienen enlaces directos. El sitemap lista solo rutas canónicas. Los contenidos históricos MDX permanecen en content, incluida la historia de Tekken que ahora se lee en Blog. Los prototipos archivados quedan excluidos del typecheck y no se sirven públicamente.
