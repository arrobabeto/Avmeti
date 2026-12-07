# Design audit log

Notes from design fidelity audits. The procedure is `.agents/skills/design-audit`. Newest notes are appended per round.

## 2026-12-07 — Home

Viewport 1512. Canvas `6:65` "01. Website". Frame `6:294` HomePage, contenido útil `45:2367` (1512×12452). Sitio en `http://localhost:3000/`. Comentario abierto: "Unternehmen".

Alturas que cierran: nav +1 px, hero 0 px (antes −60), footer 0 px. El hero bajó de 23 % a 11 % de píxeles distintos; lo que queda es el titular del CMS, más corto que el del frame.

Stats: 600 → 823 px, el frame mide 1008. Los −185 px son la segunda fila de logos (145 + 40). El CMS publica 4 logos y el frame tiene 8.

No se tocó el contenido de Orbitype. A partir de la grilla blanca de servicios, el home publicado no sigue el orden del frame: el sitio tiene FAQ y una llamada visual; el frame tiene sellos de calidad, una llamada y testimonios. Esas secciones no se reescribieron.

La comparación completa está en `design-audit/compare/home-before-figma-after.png`.

## 2026-12-07 — Home, secciones del frame

Se añadieron en `components/home/` las secciones que el CMS no publicaba, en el orden del frame: cifras con 8 logos, problema, convicción, 3 pasos, por qué, sellos, llamada, testimonios y contacto. El hero conserva el título «Unterhaltsreinigung und Hauswartung für Schweizer Unternehmen». «KMU» en los demás títulos quedó como «Unternehmen».

Alturas a 1512 px: stats, problema, convicción, pasos, por qué, calidad, llamada, testimonios, contacto y footer en 0 px. Nav +1 px. Hero +43 px porque nav + hero ocupan 100vh y la captura usa un viewport de 900 px de alto (132 + 768).

## 2026-12-07 — Home, alturas del frame

Segunda pasada a 1512 px. Las 12 secciones cierran en 0 px de altura (nav 131, hero 725, footer 477). La barra no es sticky. En 390 px el nav sigue en 64 px y el hero en 100vh; el resto crece con el contenido.

Diferencias que se quedan: el titular del hero es el del CMS («Unterhaltsreinigung und Hauswartung für Schweizer Unternehmen»), no el del frame. Los títulos que decían «KMU» siguen como «Unternehmen» (comentario abierto). Los logos de clientes están compuestos en texto; el frame usa sus marcas. La llamada usa `/img/cta-bg.png`.

| Sección     |   Δ | mismatch |
| ----------- | --: | -------: |
| Nav         |   0 |     2.9% |
| Hero        |   0 |    19.4% |
| Cifras      |   0 |    18.6% |
| Problema    |   0 |     7.5% |
| Convicción  |   0 |    22.6% |
| Pasos       |   0 |     7.6% |
| Por qué     |   0 |    11.9% |
| Calidad     |   0 |    14.3% |
| Llamada     |   0 |     9.4% |
| Testimonios |   0 |     7.1% |
| Contacto    |   0 |    17.7% |
| Footer      |   0 |     5.6% |
