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

## 2026-12-07 — Leistungen, pase de chrome

Frame `45:970` Leistungen, 1512×7222. Ruta `http://localhost:3000/leistungen`. Sin comentarios en el frame. El CMS pinta hero, grilla de 3 servicios, promesa y contacto. El frame además tiene un portafolio de 9 tarjetas y un FAQ (`45:2365`); no se publicó contenido nuevo.

Chrome aplicado desde `get_design_context`: píldora `.section-pill` en hero y contacto; ceja roja de 18 px (no es píldora) en servicios y promesa; tarjetas de servicio con borde `#101010` y radio 20; iconos del frame (escoba, herramientas, estrella, check rojo); promesa sobre `#ededed` con tarjetas `white/20` y sombra `0 4px 35.8px rgba(0,0,0,0.13)`; barra de cifras con el gradiente de tres paradas; contacto con relleno `rgba(206,193,193,0.2)`, borde `white/80`, sombra `0 4px 35.2px rgba(0,0,0,0.4)` y formulario `h-fit`.

| Sección   |    Δ | mismatch |
| --------- | ---: | -------: |
| Nav       |  −26 |     9.4% |
| Hero      |  −50 |    16.3% |
| Servicios | −934 |     8.3% |
| Promesa   |  −60 |    19.3% |
| Contacto  |  −58 |    32.5% |
| Footer    |    0 |     5.4% |

Queda fuera: la altura del nav (105 px), los glifos de la promesa (el CMS pide calendario, documento y llave, no medalla, escudo y hoja) y el FAQ, que no está en la página.

## 2026-12-07 — Leistungen, secciones que faltaban

Frame `45:970`. La ruta ya no pinta el CMS: `LeistungenSections` arma el hero, las 9 tarjetas, la promesa de 4, el FAQ (las seis respuestas abiertas) y el contacto de home. «KMU» del lead queda en «Unternehmen». El nav sigue en 105 px.

| Sección   |   Δ | mismatch |
| --------- | --: | -------: |
| Nav       | −26 |     9.4% |
| Hero      |   0 |    19.8% |
| Servicios |   0 |     6.4% |
| Promesa   |   0 |     3.0% |
| FAQ       |   0 |     7.2% |
| Contacto  |   0 |    14.4% |
| Footer    |   0 |     5.4% |

El 19.8% del hero es el salto de línea de «Unternehmen» y el gradiente de la página. El 14.4% del contacto es el mapa (foto contra el dibujo del frame) y el mismo bloque ya cerrado en home. En 390 px las secciones crecen con el contenido; no heredan la altura de escritorio.

## 2026-12-07 — AGB, pase de chrome

Frame `60:4299` AGB, 1512×2541. Ruta `http://localhost:3000/agb`. Sin comentarios en el frame. El CMS pinta `SectionLegalHero` y `SectionLegalText`. No hay ceja. No se tocó el contenido de Orbitype ni `assets/css/style.css`.

Chrome desde `get_design_context`: título 60 px `text-brand-blue` con leading 1; regla roja 138.5×7 px; meta 18 px regular, leading 1.2, color según `tone`; columna a 230 px; cláusulas en 24/36 bold y cuerpo 20/36 `text-brand-ink` con `capitalize` (el frame pone cada palabra en mayúscula). El panel de contacto (`about-gradient-horizontal`, radio 20, padding 40×39, texto 24 px bold) quedó en `SectionLegalBanner`, que esta ruta no monta.

En 390 px la captura es idéntica a la de antes (0 píxeles distintos).

| Sección |    Δ | mismatch |
| ------- | ---: | -------: |
| Nav     |  −26 |     9.4% |
| Hero    |  −44 |     6.9% |
| Texto   | −472 |     8.3% |
| Footer  |   −1 |     5.4% |

Queda fuera: nav 105 px (override). El hero mide 44 px menos porque el CMS tiene una línea de meta y el frame tiene dos más una línea en blanco. El texto es más corto (5 cláusulas del CMS, 11 en el frame). El banner de contacto no está en `sections`.

## 2026-12-07 — Über uns, pase de chrome

Frame `53:2368` Über uns, 1512×5692. Ruta `http://localhost:3000/uber-uns` (`pages/uber-uns.vue`, no el slug CMS). Sin comentarios en el frame. No hay ceja: las pastillas de año son 233×57, radio 40, no `.section-pill`. No hay cita.

Chrome desde `get_design_context`: regla roja 138.5×7; tarjetas de historia con borde 1 px negro solo en las blancas; pastillas de año hacia el eje; tarjetas de valores blancas, borde `white/80`, radio 20, sombra `0 4px 17.6px rgba(0,0,0,0.4)`, iconos del frame (apretón, medalla, corazón); fotos radio 57 y rótulo radio 22; estadísticas 300×121, el «1» en rojo y la etiqueta en azul; CTA con smile 44 px sobre `rgba(217,217,217,0.2)`, botones radio 12, regla blanca 763.5 px, teléfono y sobre rojos en pastilla blanca.

| Sección  |   Δ | mismatch |
| -------- | --: | -------: |
| Nav      | −26 |     9.4% |
| Hero     |   0 |     1.7% |
| Historia |   0 |     2.4% |
| Valores  |  −6 |     8.2% |
| Llamada  |  −2 |     2.9% |
| Footer   |   0 |     5.6% |

Queda fuera: nav 105 px (override). El 8.2% de valores es el recorte de las dos fotos locales. Capas sueltas en el frame (tarjetas de español y «Referenzen») no están en Frame 601 y no se pintan. En 390 px la página sigue en columna; el timeline dejó de ser `display: contents`.

## 2026-12-07 — Impressum, pase de chrome

Frame `60:3855` Impresum, 1512×2658. Ruta `http://localhost:3000/impressum`. Sin comentarios en el frame. El CMS pinta `SectionLegalHero`, `SectionLegalInfo` y `SectionLegalText`. No hay ceja, así que no entra `.section-pill`. No se tocó el contenido de Orbitype, `assets/css/style.css`, el nav ni el footer.

El layout compartido con AGB sale de este frame. Columna a 229 px (el contenido del frame interior cae en x=229 del PNG de 1512). Título 60/60 `text-brand-blue` y regla roja 138.5×7 centrada a 32 px bajo el título. Ficha gris `#f4f4f4`, radio 26, etiquetas 24/32 y valores 20/24. Contacto con borde 1 px `#696161` (sombra interior, para no sumar 2 px), radio 20, filas de 56 px con hueco 44, iconos del frame en una caja de 52×49. El cuerpo legal va a 20/25 con `capitalize`: en el PNG las líneas miden ~25 px, no los 36 px del código generado. `SectionLegalBanner` usa `about-gradient-horizontal`, radio 20, padding 40×39 y texto 24/30. Esta ruta no lo monta.

En 390 px el nav sigue en 64 px y las secciones conservan las clases sin prefijo `xl:`.

| Sección |    Δ | mismatch |
| ------- | ---: | -------: |
| Nav     |  −26 |     9.4% |
| Hero    |  +80 |     1.8% |
| Info    |    0 |     1.9% |
| Texto   | −141 |     8.8% |
| Footer  |   −1 |     5.4% |

Queda fuera: nav 105 px (override). El hero suma 80 px por las dos líneas `meta` del CMS, que el frame no tiene. La ficha y el contacto usan los rótulos del CMS (Firma, Telefon, Adresse), no «Firmenname» ni «Rufen Sie uns an»; el tercer icono del CMS es un pin de dirección, el del frame es un globo. El texto legal es más corto y distinto al del frame. El banner «Website erstellt von» no está en `sections`. Los nodos sueltos del canvas (tarjetas de idiomas, referencias) no forman parte de la página.
