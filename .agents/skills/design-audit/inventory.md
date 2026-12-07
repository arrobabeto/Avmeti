# Inventario de páginas

Estado de la auditoría de fidelidad contra el canvas de website del archivo Figma (`FIGMA_FILE_KEY` en `.env`). Actualizar la fila al cerrar una página. El ancho del frame y el id del canvas se escriben en `defaults.json` en la primera sesión, después de `get_metadata`.

Estados: **auditada** (comparada sección por sección y dentro de ±2 px, o diferencia explicada), **medida** (captura y comparación hechas, sin cerrar las correcciones), **pendiente**.

## Páginas

| Ruta           | Frame Figma                           | Estado    | Notas                                                                                                                                       |
| -------------- | ------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`            | `6:294` HomePage, contenido `45:2367` | auditada  | 2026-12-07. Alturas en 0 px. Nav no es sticky. Títulos con «Unternehmen». El hero conserva el titular del CMS.                              |
| `/leistungen`  | `45:970` Leistungen, 1512×7222        | medida    | 2026-12-07. Pase de chrome. Alturas abiertas: el CMS no publica el FAQ ni las 9 tarjetas. Nav 105 px a propósito.                           |
| `/uber-uns`    | `53:2368` Über uns, 1512×5692         | auditada  | 2026-12-07. Pase de chrome. Nav 105 px. Valores −6 px (fotos). Sin ceja `.section-pill`.                                                    |
| `/impressum`   | `60:3855` Impresum, 1512×2658         | medida    | 2026-12-07, pase de chrome. Info en 0 px. Hero +80 por meta del CMS. Texto más corto que el frame. Nav 105 px. El banner no está en el CMS. |
| `/datenschutz` | —                                     | pendiente | No hay frame en el canvas `6:65`. No inventar uno.                                                                                          |
| `/agb`         | `60:4299` AGB, 1512×2541              | medida    | 2026-12-07, pase de chrome. Alturas abiertas: el CMS trae otro texto y no publica el banner. Nav 105 px.                                    |
| `/posts`       | —                                     | pendiente | Listado de código. Confirmar si hay frame.                                                                                                  |
| `/de`          | —                                     | pendiente | Misma home con locale `de`. Auditar solo si el frame alemán difiere.                                                                        |

## Frames excluidos

- Página `0:1` "00. Design system".
- Canvas de website: `6:65` "01. Website".
- Dentro de `6:294` HomePage, los nodos fuera de `45:2367` (marcas y tarjetas sueltas con x negativo o mayor que 1512).
- Comentario abierto en el frame del home: "Unternehmen".
