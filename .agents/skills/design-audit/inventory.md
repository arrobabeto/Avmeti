# Inventario de páginas

Estado de la auditoría de fidelidad contra el canvas de website del archivo Figma (`FIGMA_FILE_KEY` en `.env`). Actualizar la fila al cerrar una página. El ancho del frame y el id del canvas se escriben en `defaults.json` en la primera sesión, después de `get_metadata`.

Estados: **auditada** (comparada sección por sección y dentro de ±2 px, o diferencia explicada), **medida** (captura y comparación hechas, sin cerrar las correcciones), **pendiente**.

## Páginas

| Ruta           | Frame Figma                           | Estado    | Notas                                                                                                          |
| -------------- | ------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------- |
| `/`            | `6:294` HomePage, contenido `45:2367` | auditada  | 2026-12-07. Alturas en 0 px. Nav no es sticky. Títulos con «Unternehmen». El hero conserva el titular del CMS. |
| `/leistungen`  | —                                     | pendiente | CMS.                                                                                                           |
| `/uber-uns`    | —                                     | pendiente | Página Vue (`pages/uber-uns.vue`), no el slug CMS.                                                             |
| `/impressum`   | —                                     | pendiente | CMS.                                                                                                           |
| `/datenschutz` | —                                     | pendiente | CMS.                                                                                                           |
| `/agb`         | —                                     | pendiente | CMS.                                                                                                           |
| `/posts`       | —                                     | pendiente | Listado de código. Confirmar si hay frame.                                                                     |
| `/de`          | —                                     | pendiente | Misma home con locale `de`. Auditar solo si el frame alemán difiere.                                           |

## Frames excluidos

- Página `0:1` "00. Design system".
- Canvas de website: `6:65` "01. Website".
- Dentro de `6:294` HomePage, los nodos fuera de `45:2367` (marcas y tarjetas sueltas con x negativo o mayor que 1512).
- Comentario abierto en el frame del home: "Unternehmen".
