# Aura Soft Solutions — Estilo 2027 (Aqua Splash)

Guía de estilo para rediseñar aurasoftsolutions.com.ar. Es la misma estética que el Instagram nuevo de Aura (@aura.soft.solutions).

## Concepto
- Color del año Pantone 2027: **Aqua Splash (14-4812)**. En pantalla: `#87CED2`.
- Estética técnica, clara y sin adornos: tiene que leerse como software, sistemas y automatización, no como spa ni clínica.
- Nada de degradés, manchas radiales, neones, robots ni cerebros brillantes. Para explicar los agentes, mostrar el flujo real: **trigger → decisión → acción → control humano**.

## Paleta
| Rol | Hex | Uso |
|---|---|---|
| Base oscura | `#0B1318` | Hero, secciones principales, footer |
| Superficie / tarjeta | `#132028` | Tarjetas, bloques de UI, nodos de flujos |
| Borde | `#2A3B44` | Bordes de 1,5 px sobre oscuro |
| Base clara | `#F2F5F6` | Secciones explicativas (cómo funciona, precios, preguntas) |
| Tarjeta sobre claro | `#FFFFFF`, borde `#C9D3D6` | |
| Acento único | `#87CED2` | Una palabra o cifra resaltada por bloque, paso activo de un flujo, conectores de 1,5 px, etiquetas, botones |
| Texto sobre oscuro | `#EDF4F5`, secundario `#B9C8CB` | |
| Texto sobre claro o sobre aqua | `#0B1318`, secundario `#34444A` / `#4A5A60` | |

Reglas:
- **Nunca texto blanco sobre el aqua.** Encima del aqua, siempre `#0B1318`.
- Nunca usar el aqua para párrafos.
- Alternar más o menos 70% de secciones oscuras y 30% claras.

## Tipografía (Google Fonts)
- Títulos: **Space Grotesk** 700, tracking negativo (-2 a -4 px en tamaños grandes).
- Texto: **Inter** 400/500.
- Etiquetas cortas: **JetBrains Mono** 500, en mayúsculas y con tracking (WEB · PANEL · AGENTES, TRIGGER, 01 · ENTRADA). Nunca párrafos en mono.

## Logo
El logo es el de siempre (anillos de señal + AURA con las A sin travesaño), pero en un solo color: `#87CED2` sobre oscuro y `#0B1318` sobre claro. No usar el violeta/azul viejo. Reemplazar `C` por el color.

Isotipo (anillos):
```html
<svg width="56" height="56" viewBox="260 140 560 560" fill="none" stroke="C" stroke-linecap="round" stroke-width="22" aria-hidden="true"><path d="M 501.7 312.8 A 115 115 0 1 0 578.3 312.8"/><path d="M 470.1 245.6 A 190 190 0 1 0 609.9 245.6"/><path d="M 440.8 175.7 A 265 265 0 1 0 639.2 175.7"/><circle cx="540" cy="420" r="42" fill="C" stroke="none"/></svg>
```

Palabra AURA:
```html
<svg width="118" height="29" viewBox="190 710 700 170" fill="none" stroke="C" stroke-linecap="round" stroke-linejoin="round" stroke-width="26" aria-hidden="true"><path d="M 208 860 L 268 742 Q 276 726 284 742 L 344 860"/><path d="M 394 738 L 394 812 Q 394 860 442 860 L 470 860 Q 518 860 518 812 L 518 738"/><path d="M 572 860 L 572 738 L 646 738 Q 690 738 690 776 Q 690 812 646 812 L 586 812 M 646 812 L 694 860"/><path d="M 736 860 L 796 742 Q 804 726 812 742 L 872 860"/></svg>
```

En el header van uno al lado del otro (`display:flex; gap:14px`), con `role="img" aria-label="Aura Soft Solutions"` en el contenedor. En el hero, apilados y grandes.

## Componentes de referencia (tomados de los posts)
- **Gancho del hero:** pregunta corta y concreta, con una sola palabra en aqua. Ejemplo: «¿Cuántos clientes perdiste por responder **tarde**?». Debajo, una bajada en `#B9C8CB`: «Webs con panel propio, agentes de WhatsApp y sistemas a medida para que tu negocio responda aunque no estés mirando.»
- **Mini flujo:** `MENSAJE ──── AGENTE ──── PEDIDO`. Nodos en mono con fondo `#132028`, borde `#2A3B44` y radio 12; el nodo activo con fondo aqua y texto oscuro; las líneas que los unen de 1,5 px en aqua.
- **Flujo en pasos** (sección clara): tarjetas apiladas con etiqueta mono (01 · ENTRADA, 02 · AGENTE, 03 · SISTEMA, 04 · RESULTADO), unidas por líneas verticales de 2 px. El paso del agente va en aqua y el resultado en oscuro. Al final: «Si algo se sale de lo normal, el agente te lo pasa a vos.»
- **Chat con log:** panel `#132028` con globos (cliente `#1E2F38`, agente aqua con texto oscuro) y líneas mono de log como «02:14 · TRIGGER · mensaje entrante» y «02:14 · ACCIÓN · catálogo enviado».
- **Botón principal:** píldora aqua con texto `#0B1318`. **Botón secundario:** borde de 1,5 px, sin relleno.
- **Separadores:** línea de 1,5 px `#2A3B44`. Radios: 12 (chips), 20–28 (tarjetas), 999 (botones).

## Reglas para el rediseño
- Mantener todo el contenido y las secciones actuales de la web (servicios, casos, contacto, links). Lo que cambia es el estilo, no la información.
- No inventar cifras, clientes ni testimonios.
- Mostrar capturas reales de las webs entregadas dentro de un marco de celular o notebook, no mockups 3D flotando.
- Mobile first: que se vea perfecto en el celular, con márgenes generosos y botones de al menos 44 px.
- El hero no tiene que ser «directo»: primero una presentación animada sobria (por ejemplo, los anillos del logo apareciendo uno por uno) y el contacto recién al bajar.
