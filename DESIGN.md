# DESIGN.md — Aura Soft Solutions

Fuente de verdad del estilo: [AURA-estilo-2027.md](AURA-estilo-2027.md) (Aqua Splash), más las reglas
que Aura aplica en las webs de sus clientes (skills `diseno-web-sin-tics-ia` y `web-cliente-aura`).

## Concepto y momento firma
- **Concepto:** la web es una señal. Los anillos del logo se completan a medida que se baja, y lo que
  se cuenta es cómo un mensaje se vuelve un pedido.
- **Momento firma:** "Cómo atiende un agente": una conversación que se arma sola mientras se baja
  (entrada → decisión → acción → control humano), con el panel fijo a la vista.

## Navbar: se encoge al bajar (+ menú a pantalla completa en celular)
Web larga con hero de marca grande. Aparece completa al salir de la presentación y se vuelve una
píldora sólida al seguir bajando. El logo de la barra es el indicador de progreso. En celular los
links van en un menú a pantalla completa (`aria-expanded`, Escape, foco, sin links cortados).

## Técnicas de scroll
1. Sección anclada contada con el scroll: "Cómo trabajamos" (la web se arma) y "Cómo atiende un agente".
2. Texto que se enciende palabra por palabra (Por qué Aura).
3. Capturas que se destapan de arriba hacia abajo (Trabajos).
4. Contadores con datos reales (Trabajos).
5. Paralaje del celular sobre la notebook (hero) y franja de promesas en movimiento continuo.
6. Indicador de progreso: anillos del logo.
Todo en CSS (`animation-timeline`) salvo los dos anclados y los contadores; sin soporte o con
"reducir movimiento" el contenido se ve completo.

## Color: el aqua es protagonista (decisión de Manu, se aparta de la guía 70/30)
- Bloques enteros en aqua `#87CED2` con texto `#0B1318` (nunca blanco): franja de promesas + "Hoy es
  indispensable" (un solo bloque continuo) y el cierre con el formulario. Dentro, paneles oscuros.
- Oscuro (`#0B1318`) para la presentación, el hero, servicios, trabajos y "Por qué Aura"; claro para
  el proceso y "Más que webs". Para volver al 70% oscuro basta con cambiar el fondo de esas 3 secciones.
- Contraste medido: `#0B1318` sobre aqua 10,6:1; `#34444A` sobre aqua 5,7:1.

## Fondo propio: la señal
Los anillos del logo, repetidos hacia afuera como línea fina, grandes y cortados por el borde, con un
ángulo distinto en cada sección (`components/Signal.tsx`). En la presentación nacen del logo.

## Tono de la página
- Título de cada sección sin etiqueta mono repetida ni palabra resaltada en cada una.
- Argumento central: tener web propia hoy es indispensable ("Hoy, antes de elegirte, te buscan").
- Trabajos: el primer caso va destacado y ancho, sin cajas redondeadas, con la columna del medio escalonada.

## Reglas aplicadas
- Sin degradés, brillos, vidrio ni puntos que laten. Sombras solo neutras y cortas.
- Contraste: texto sobre oscuro ≥ 7:1 (mínimo medido 9,3:1), sobre claro ≥ 4,5:1.
- Tipografías OFL embebidas en `app/fonts` (Space Grotesk, Inter, JetBrains Mono); nada de Google.
- Sin filas de pasos numerados: el proceso se muestra con el producto.
- Favicon 512, apple-touch-icon, og:image, JSON-LD, 404 propio.
- Tokens en `app/globals.css`. El fondo oscuro se llama `night` (no `base`: chocaría con `text-base`).
- Capturas de PC en `public/screenshots/` y de celular en `public/screenshots/mobile/` (casos reales).
- El chat de ejemplo está rotulado como ejemplo; no es una conversación real.

## Pendiente si se aprueba
- Pasar `public/formulario.html` al mismo estilo (sigue con el violeta).
- Quitar las dependencias `three`, `@types/three` y `animejs`, que ya no se usan.
- No probado en un celular real: solo simulación a 390 px.
