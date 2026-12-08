# DESIGN.md — Aura Soft Solutions

Fuente de verdad del estilo: [AURA-estilo-2027.md](AURA-estilo-2027.md) (Aqua Splash).
Reemplaza a la identidad violeta/azul anterior (auroras, galaxia, brillos).

## Decisiones al aplicarlo
- **Orden:** presentación animada → promesa y capturas reales → franja → cómo trabajamos (claro) →
  tipos de web → trabajos → más que webs (claro) → por qué Aura → presupuesto → footer.
- **Contacto al bajar:** la barra y el botón de WhatsApp no aparecen sobre la presentación.
- **Tokens:** en `app/globals.css`. El fondo oscuro se llama `night` (no `base`: chocaría con `text-base`).
- **Fuentes:** `next/font` las descarga en el build; el sitio no pide nada a Google en vivo.
- **Capturas:** PC en `public/screenshots/`, celular en `public/screenshots/mobile/` (casos reales).
- **Aparición al bajar:** solo CSS; el contenido nunca queda oculto con "reducir movimiento".
- **Chat de ejemplo:** está rotulado como ejemplo; no es una conversación real.

## Pendiente si se aprueba
- Pasar `public/formulario.html` al mismo estilo (sigue con el violeta).
- Quitar las dependencias `three`, `@types/three` y `animejs`, que ya no se usan.
