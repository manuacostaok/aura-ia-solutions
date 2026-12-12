# DESIGN.md — Aura Soft Solutions

Fuente de verdad del estilo: [AURA-estilo-2027.md](AURA-estilo-2027.md) (Aqua Splash), más las reglas
que Aura aplica en las webs de sus clientes (skills `diseno-web-sin-tics-ia` y `web-cliente-aura`).

## Concepto y momento firma
- **Concepto:** la web es una señal. Los anillos del logo se completan a medida que se baja, y lo que
  se cuenta es cómo un mensaje se vuelve un pedido.
- **Momento firma:** el logo en 3D del que salen las webs reales y orbitan con el scroll (ver Hero).

## Navbar: se encoge al bajar (+ menú a pantalla completa en celular)
Web larga con hero de marca grande. Aparece completa al salir de la presentación y se vuelve una
píldora sólida al seguir bajando. El logo de la barra es el indicador de progreso. En celular los
links van en un menú a pantalla completa (`aria-expanded`, Escape, foco, sin links cortados).

## Técnicas de scroll
1. Sección anclada contada con el scroll: "Cómo trabajamos" (la web se arma) y "Momento".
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

## Trabajos reales como protagonista
- `components/SiteViewer.tsx`: una notebook que recorre sola la web real de arriba hacia abajo (captura de
  página completa en `public/screenshots/full/*.webp`, 1000 px de ancho) más la misma web en un celular.
  Se pausa al pasar o enfocar; con movimiento reducido queda quieta arriba. Alto de cada captura en
  `FULL_PAGE_HEIGHTS` (`data/projects.ts`).
- Hero: abre con un trabajo real (Barby Jeans) con su descripción y el link, en vez de un carrusel.
- Trabajos: índice grande de los 10 casos reales; al elegir uno (pasar, foco o tocar) el visor cambia.
  En celular el detalle se abre debajo del caso elegido. Los otros 8 sitios van como "biblioteca".
- Para sumar un caso: agregarlo a `works` y `realCaseIds`, capturar PC completa y celular, y anotar su alto.

## Fondo propio: la señal
Los anillos del logo, repetidos hacia afuera como línea fina, grandes y cortados por el borde, con un
ángulo distinto en cada sección (`components/Signal.tsx`). En la presentación nacen del logo.

## Galaxia y aurora (la versión 2027 de lo que tenía la web anterior)
La web anterior tenía una galaxia 3D de puntos y un fondo de auroras difuso. El estilo 2027 prohíbe
degradés, brillos y partículas, así que se reinterpretaron en líneas finas aqua:
- **Galaxia = órbitas del logo** (`Signal` con `orbit`): los anillos del logo con un punto que gira
  muy lento sobre cada anillo alterno. En la presentación (16 anillos) y en el hero.
- **Aurora = cintas de líneas finas** (`components/Aurora.tsx`): ondulan y se desplazan despacio; el
  "brillo" sale de que las líneas del centro de la cinta son más visibles que las del borde. En la
  presentación y en "El aura es lo que hace que te noten" (con `subtle` por el texto).
- Sin degradé de color, desenfoque ni resplandor. Con movimiento reducido quedan quietas.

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

## Presentación 3D: las webs orbitando (`OrbitHero`)

- **Momento firma.** El logo de Aura se dibuja en 3D (WebGL, three.js cargado aparte con `import()`), de una sola tinta aqua y sin luces. Al bajar, las 10 webs reales salen de su centro y orbitan sobre anillos como los del isotipo; el carrusel da una vuelta completa con el scroll y termina en la web principal (la primera de `realCaseIds`: hoy Alma Mates, la más fina), con las demás apagadas. No hay cartel pegado: el nombre y el link van debajo del carrusel. La página se vende con lo que ya hicimos.
- **Interacción.** Arrastrar gira la órbita (con inercia); el mouse frena la órbita sobre una web, muestra su etiqueta y el click abre el sitio real; en celular el toque marca la web y muestra la etiqueta con el link. El scroll vertical sigue funcionando en celular (`touch-action: pan-y`).
- **Escena en scroll.** Sección de ~4 pantallas con escenario fijo: presentación → promesa con las webs a un costado del texto → una vuelta completa del carrusel que cierra en la web principal (sin zoom de cámara ni cartel pegado) → la tira aqua de la sección siguiente. Un riel fino a la derecha marca el avance.
- **Estilo.** Sin degradés ni brillos: logo plano, planos con captura real y marco fino aqua, niebla del color de fondo para la profundidad, polvo estelar chico en espiral (la galaxia) y la aurora de líneas detrás.
- **Respaldo.** Sin WebGL o con `prefers-reduced-motion`, se muestra la versión estática (`Intro` + `Hero`, con una web real en notebook). Mientras carga el 3D se ve el isotipo CSS. Las mismas webs están como lista de links para lectores de pantalla.
- **Rendimiento.** En pantallas chicas: menos polvo, 2 anillos, sin antialias y pixel ratio máx. 1.5. El render se pausa fuera de pantalla y con la pestaña oculta. No probado en un celular real.
- **Inclinación 3D** (`Tilt`) en el visor de trabajos de la sección Trabajos (solo mouse).

### Ajuste: carrusel en vez de órbitas

Las 10 webs flotando en tres órbitas se veían chicas y apretadas. Ahora el logo se acuesta y se vuelve el piso de anillos de la galaxia, y las webs giran **de pie** sobre ese piso como un carrusel: la de adelante se lee entera, con su nombre debajo, y las de los costados se acomodan en perspectiva. Click en la de adelante abre el sitio; click en una de costado la trae al frente; arrastrar gira. El texto va arriba en dos columnas (título / promesa y botones). Al final no hay zoom ni cartel: el carrusel vuelve a la web principal, las demás se apagan y la escena se va con el scroll. (Se sacaron el zoom que se metía dentro de la web y, después, la franja aqua fija con el nombre, que era redundante con el pie del carrusel y se sentía pegada.) La principal se elige moviendo el primer id de `realCaseIds` en `data/projects.ts`; si la persona gira o toca el carrusel, el final respeta su elección.

### Botones

Rectángulos de borde casi recto, letra mono en mayúsculas y una base dura que se aplasta al apretar (como una tecla). El relleno entra de costado. Reemplaza las píldoras con flecha, que se veían de plantilla.

### 3D en el resto de la página

- **Notebook que se abre** al entrar en pantalla (visor de Trabajos, Tipos de web y la web que se arma en "Cómo trabajamos"): solo CSS (`lid`, `animation-timeline: view()`).
- **Panel "Con web propia"** que gira hacia vos al entrar (`rise-3d`).
- **Inclinación con el mouse** (`Tilt`) en el visor de Trabajos y en la notebook de Tipos de web.
- **Isotipo astrolabio** (`Logo3D`, three.js) en "El aura es lo que hace que te noten": los tres anillos giran en ejes distintos, siguen al puntero y se abren con el scroll. Sin WebGL queda el isotipo plano.

### Orden y más 3D

- **"El aura" sube al tercer lugar**, justo después del argumento "web indispensable": primero se convence de que necesita una web, enseguida ve quién la hace y por qué con nosotros, y recién después cómo se trabaja. Al principio del todo no va: la primera pantalla ya tiene el gancho y las webs reales.
- **Anillos de fondo acostados** (`signal-floor`): las texturas de señal de cada sección se ven como el piso de la galaxia del hero y se van parando al bajar.
- **Entradas 3D** al bajar: tarjetas que se abren hacia vos (`flip-3d`) en la franja, Tipos de web, biblioteca de Trabajos y servicios; paneles que giran (`rise-3d` / `rise-3d-r`) en "El aura" y en el formulario. La notebook de "Cómo trabajamos" gira un poco con cada etapa. Inclinación con el mouse en la biblioteca de Trabajos y las plataformas.

### Formulario (/formulario)

Rehecho con el mismo sistema: fondo oscuro, preguntas separadas por una línea fina (título a la izquierda, campos a la derecha en escritorio), opciones como botones rectangulares que se rellenan de aqua al marcarlas, y el cierre en un bloque aqua con el resumen en un panel oscuro. El progreso es el isotipo: los tres anillos se completan a medida que se responde. Tipografías propias servidas desde `/fonts` (sin Google Fonts), favicon, apple-touch-icon y crédito "Desarrollado por Aura Soft Solutions". Los 10 bloques de preguntas, el guardado local y el armado del mensaje de WhatsApp quedaron como estaban.

### Momento (eventos con QR)

Momento pasa a estar publicado: tarjeta en "Plataformas que ya construimos" (el contador sube a 6) y un bloque propio en "Más servicios" con una historia anclada en tres pasos (el QR en la mesa, el celular, la pantalla del salón), con capturas de la demo de fiesta. El caso real del casamiento aparece solo como cifras (13 mesas, más de 190 fotos), sin nombres, fotos ni link, porque la web de la fiesta es privada.

### La onda y "Tu web, armándose"

- **La onda** (`.wave`, `WaveRings`): las secciones claras (Cómo trabajamos, Productos, Presupuesto) no entran como un bloque que sube: se abren como un círculo desde el centro de su borde superior, como los anillos del logo. Es CSS puro con `animation-timeline: view()` (clip-path lineal) más tres anillos de eco que se apagan. Sin soporte o con `prefers-reduced-motion` la sección es un fondo liso. Las secciones oscuras no la llevan: sobre el fondo noche no se vería.
- **Un ejemplo: "Una forma de contar tu negocio"** (`SiteBuilder`, `data/builder.ts`, clases `.mk-*`): sección fijada de ~340svh. Al bajar, una web de ejemplo se arma en cuatro etapas (marca, catálogo, pedido, online) y el visitante puede cambiar de rubro (hamburguesería, gimnasio, inmobiliaria, ropa); cada rubro tiene su propia marca, color, tipografía y forma, para mostrar que cada web sale distinta. Es UN ejemplo, no nuestra firma: cada web se piensa distinta según el rubro y no todas llevan este scroll, y la sección lo dice. Las marcas son inventadas y también lo aclara ("Ejemplo ilustrativo · marcas inventadas"). La web de ejemplo es `aria-hidden` y se escala con unidades de contenedor; el texto de cada paso está al lado. Con movimiento reducido no se fija y queda armada del todo.

### Proporción áurea como sistema (decisión de Manu: el símbolo del logo es el aura)

El logo no se toca (sus anillos crecen de a 75 parejos, no en φ). La proporción se usa en la web, y se siente más que se ve. Nada de espirales dibujadas.

- **Tokens** (`:root` en `globals.css`): `--phi`, espacios `--sp-1…6` (0,4rem × φⁿ), tamaños `--step--1/3/5` (1rem × φ^(n/2)) y tiempos `--t-1…4` (0,146 / 0,236 / 0,382 / 0,618 s). `.shell`, `.section`, `.title`, `.label`, botones y la web de ejemplo del builder los usan.
- **Columnas** de dos lados en 1 : 1,618 (`lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)]`): Por qué Aura, Indispensable, Servicios, Trabajos, Tu web armándose y el formulario final (ahí el formulario toma el lado ancho, para que el botón entre). Al revés (1,618 : 1) donde el lado ancho es la imagen o el panel: canchas y ScrollStory.
- **La onda:** los tres anillos de eco tienen radios r, r/φ, r/φ² (90 / 55,6 / 34,4).
- **Tu web, armándose:** las etapas cortan en 6,18% / 23,6% / 38,2% / 61,8% del recorrido, y la web de ejemplo entra con retrasos 0,146 → 0,236 → 0,382 s.
- **No se aplicó:** el hero 3D (composición propia), ni mover cortes de sección al 61,8% de la pantalla.

### Orden de secciones (decisión de Manu)

Hero → promesas → Indispensable (el problema) → Trabajos (la prueba) → Tipos de web (la oferta) → Cómo trabajamos (el proceso y los 7 días) → ejemplo del scroll → Por qué Aura → Productos → formulario. Primero el problema, después las pruebas, la oferta y el proceso; la marca y los extras al final. Los fondos alternan claro/oscuro donde se puede (la onda solo abre secciones claras que vienen después de una oscura) y las secciones oscuras seguidas se separan con una línea fina. El menú sigue el mismo orden.

### Geometría sagrada de fondo (`Geometry`)

Capa sutil, solo línea fina y del color de cada sección (aqua sobre oscuro, tinta sobre claro), con la intención del aura: Flor de la Vida (Tipos de web, Productos), Semilla de la Vida (Cómo trabajamos), Cubo de Metatrón (Por qué Aura, detrás del logo) y la espiral áurea sobre los cuadrados de Fibonacci 1, 1, 2, 3, 5, 8, 13, 21 (Trabajos y el ejemplo del scroll). Cada figura es distinta y ninguna se repite pegada a otra. Se dibuja sola al entrar en pantalla y gira unos grados con el scroll (CSS `animation-timeline`, con `prefers-reduced-motion` queda quieta y completa). Son decorativas (`aria-hidden`), van detrás del contenido y se generan con matemática (mallas hexagonales, arcos de cuarto de círculo), no con imágenes. Intensidad: 0,34 sobre oscuro, 0,2 sobre claro. No va en el hero 3D ni en las secciones aqua, que ya tienen los anillos de señal.

### Reseñas (`Testimonials`, `data/testimonials.ts`)

Sección oscura entre "Por qué Aura" y "Más servicios", con reseñas reales de clientes (ORLUX, Kawsay, Twister Seeds, Castelar Growshop, Jade Burbujas) tomadas de las historias destacadas de Instagram. Los textos son los originales: si se acortan, se corta entre oraciones y se marca con […]; no se corrigen. Una reseña grande (con `ScrollWords`) a 1 : φ con la comilla fija a la izquierda, y las otras cuatro en dos columnas separadas por línea, sin tarjetas. Cada una enlaza al sitio real del cliente. Sin marcado `Review` de schema.org a propósito: Google no admite reseñas sobre uno mismo y puede penalizar. Para sumar una, agregarla en `data/testimonials.ts`.

### Precio, pago y preguntas (`Faq`, `data/faq.ts`)

Sección oscura "Precios" antes del formulario (así la onda aqua sigue naciendo de un bloque oscuro): precio de entrada grande ("Tu web, desde US$ 280", constante `PRICE_FROM` en `data/site-config.ts`), las condiciones en cuatro líneas (50% al confirmar y 50% al entregar, menos de 7 días, rondas de cambios, toda Argentina) y ocho preguntas en `<details>` nativos (sin JS, con foco visible). Las mismas preguntas alimentan el `FAQPage` de schema.org en `app/page.tsx`, así que lo que se dice en pantalla y lo que lee Google no se desfasan. El alcance se declara como toda Argentina: en el título, la descripción, el subtítulo del hero, el pie y los datos estructurados (`areaServed`, `priceRange`). Lo que se promete en las preguntas (pago 50/50, dominio a nombre del cliente y a su cargo, panel aparte) tiene que coincidir con lo que se cotiza.

El precio se muestra en dólares (`PRICE_FROM_USD`) con un aproximado en pesos debajo, calculado en `data/dollar.ts` con el dólar oficial venta (dolarapi.com), redondeado a $5.000 y con la fecha de la cotización. Se vuelve a pedir cada hora. Si la cotización falla, se muestra solo el precio en dólares.

Orden de la sección de sistemas, de lo más visual a lo más abstracto: Momento, bares y restaurantes, canchas, WhatsApp y automatización, plataformas. La conversación de ejemplo se ve entera, sin etiquetas técnicas. El ejemplo "Una forma de contar tu negocio" arranca en Ropa porque la mayoría de los casos reales son tiendas.
