# Quimicatys — sitio web

Catálogo de vidriera de Quimicatys (mayorista de limpieza, Zona Oeste GBA).
Sin precios ni carrito: todos los caminos terminan en un único botón de WhatsApp.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS v4. Pensado para Vercel.

## Comandos

Node está en `D:\Creaciones Claude\.tools\node` (en Git Bash: `source "D:/Creaciones Claude/.tools/env.sh"`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
npm run lint
```

## Variables de entorno

Copiar `.env.example` a `.env.local`. Sin `NEXT_PUBLIC_META_PIXEL_ID` ni `NEXT_PUBLIC_GA4_ID` no se carga
ningún script de medición.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Productos | `src/data/productos.json` |
| Categorías y subcategorías | `src/data/categorias.json` |
| Locales (dirección, horarios, foto) | `src/data/locales.json` |
| WhatsApp, teléfono, redes | `src/data/empresa.json` |
| Acceso a los datos (punto de cambio para una API) | `src/lib/catalogo.ts` |
| Botón de WhatsApp único + medición | `src/components/whatsapp/`, `src/lib/whatsapp.ts`, `src/lib/tracking.ts` |
| Colores y tipografía | `src/app/globals.css`, `src/app/layout.tsx` |

## Fotos

- **Productos:** `public/productos/<slug>.webp` (cuadradas, fondo blanco). Para sumar la foto de un líquido,
  guardarla con su `slug` y completar `"imagen": "/productos/<slug>.webp"` en `productos.json`.
  Mientras `imagen` sea `null` se muestra el envase ilustrado con el color del producto.
- **Locales:** guardar en `public/locales/` y completar `"foto"` en `locales.json`.

## Medición

Cada clic en un botón de WhatsApp envía:

- Meta Pixel: evento estándar `Contact` con el parámetro `ubicacion`.
- GA4: evento `whatsapp_click` con `ubicacion` (marcarlo como evento clave en GA4).
