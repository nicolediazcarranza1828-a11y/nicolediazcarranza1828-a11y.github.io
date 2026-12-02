# Web de Merqa — guía de uso

Sitio estático para GitHub Pages: no hay que instalar nada.



## 1. Publicar en GitHub (usa **Chrome**, no Safari)

Estructura:
```
/                     páginas .html, merqa.css, merqa.js, logos, sitemap, CNAME
/assets/images/       las 20 fotos (WebP) y luego foto-moshoqueque.jpg
```
1. Descomprime `merqa-web-final.zip`.
2. En GitHub entra a **Add file → Upload files**.
3. Abre la carpeta `subir-a-github`, selecciona todo (**Cmd + A**), arrastra y haz **Commit changes**.
4. **Comprueba la carpeta:** en el repo debe aparecer `assets` → `images` con **20 archivos**. Si las fotos quedaron sueltas en la raíz, Safari aplanó la carpeta. Bórralas y repite el paso 3 con Chrome.
5. Espera 1–2 minutos y abre `https://merqa.pe/assets/images/foto-hero.webp`. Si se ve la foto, las rutas están bien.
6. Abre merqa.pe con **Cmd + Shift + R**.
7. No borres `CNAME` ni `privacidad.html`.

### Archivos viejos (ninguna página nueva los usa; lo verifiqué)
Después de comprobar merqa.pe, puedes borrar estos archivos viejos:
- `styles.css`, `app.js`
- `bodega.svg`, `mercado.svg`, `minimarket.svg`, `mayorista.svg`
- `LEEME.txt`, `merqa-web.zip`
- `LEEME.md`: hoy está publicado y cualquiera puede leerlo en merqa.pe/LEEME.md.

## 2. Configuración (solo un bloque en `merqa.js`)

Abre `merqa.js` y edita el bloque `CONFIG` que está al inicio.

- **redes:** pega el enlace real de cada perfil (Instagram, Facebook, TikTok, LinkedIn, YouTube, WhatsApp). Los íconos vacíos no se muestran.
- **ga4:** pega tu ID de Google Analytics 4 (por ejemplo, `G-XXXXXXX`).
  - Si lo dejas vacío, no se mide nada.
  - Con ID, aparece un aviso de cookies y solo se mide si la persona acepta.
- **ab:** las variantes de textos para pruebas A/B. Hoy prueba el titular principal y el botón principal.
- **form:** la conexión con tu Google Form.
  - Las opciones del Form deben seguir siendo exactamente `Si`, `No` y `No se`.

## 3. Fotos

Todas las fotos van en `assets/images/`. Están en formato WebP: la versión grande y una `-760` para el celular. Son imágenes **generadas con IA e ilustrativas**, y el pie de la web lo dice.

| Archivo | Dónde aparece |
|---|---|
| `foto-hero` | Portada |
| `foto-mercados`, `foto-bodegas`, `foto-minimarkets`, `foto-mayoristas`, `foto-distribuidores`, `foto-contadores` | ¿Qué negocio tienes? y la página de cada solución |
| `foto-impacto` | El futuro del comercio (inicio y Nosotros) |
| `foto-academy-*` | Portadas de las guías |
| **`foto-moshoqueque.jpg`** | **Falta.** Nuestra historia (mitad izquierda) y la portada de Nosotros. Debe ser una foto **real** del Mercado Moshoqueque. Mientras no exista, esas secciones se ven solo con texto, sin espacios vacíos. |

Para cambiar una foto, entra a `assets/images/` en GitHub y sube otra con el mismo nombre.

## 4. SEO

- Cada página tiene su título, descripción, enlace canónico y Open Graph (`og-merqa.png`).
- Datos estructurados:
  - Organización y aplicación en el inicio.
  - Preguntas frecuentes en `ayuda.html`.
  - Artículos en las guías.
  - Rutas de navegación en productos y soluciones.
- Incluye `sitemap.xml` y `robots.txt`.
- **Pendiente tuyo:** registra `merqa.pe` en Google Search Console, que es gratis, y envía `https://merqa.pe/sitemap.xml`.

## 5. Plan de medición

Eventos que ya se envían (a `dataLayer`, y a GA4 si está configurado y la persona aceptó):

| Evento | Cuándo |
|---|---|
| `cta_click` | Clic en "Empieza gratis", "Probar Merqa" y similares |
| `cta_demo` | Clic en "Mira cómo funciona" |
| `menu_open` / `menu_click` | Uso del menú |
| `segment_select` | Elegir tipo de negocio |
| `demo_tab` / `demo_interaction` | Uso de la demo, el catálogo y la simulación |
| `tool_use` | Uso de una calculadora |
| `form_start` / `form_error` / `form_submit` / `form_abandon` | Formulario de prueba |
| `contact_click` | Clic en correo o contacto |
| `waitlist_click` | "Avísame" del plan Todo incluido |
| `ab_exposure` | Qué variante A/B vio cada visitante |

Objetivos principales: solicitudes de prueba válidas (`form_submit`), uso de la demo y visitas a páginas de producto.

Revisa cada mes:
- Qué titular A/B convierte mejor.
- Dónde abandonan el formulario.
- Qué tipo de negocio eligen más.

## 6. Qué funciona y qué no (para que la web diga siempre la verdad)

Los estados que muestra la web son "Disponible", "En piloto" y "Próximamente". Si algo cambia, edítalo en `pages.py` del generador o pídeme que lo actualice.

- **Disponible:**
  - Ventas por WhatsApp (captura, texto, audio).
  - Confirmación de pagos de clientes.
  - Boletas con Mifact, con borrador y PDF.
  - Catálogo con precio, unidad e impuesto.
- **En piloto:**
  - Inventario calculado.
  - Carga de facturas de compra.
  - Reporte mensual en Excel.
  - Información ordenada para el contador.
  - Resumen del día.
- **Próximamente:**
  - Facturas.
  - Otros sistemas de facturación.
  - Panel web, gráficos y alertas de stock.
  - Catálogo para compartir.
  - Gastos y fiado.
  - Plan Todo incluido.

## 7. Pendientes

- Foto real del Mercado Moshoqueque para la historia (sección 3).
- Enlaces de redes sociales cuando existan las cuentas.
- ID de Google Analytics 4, si quieres medir.
- **Política de privacidad:**
  - Revisar el correo de contacto (hoy dice tu correo personal).
  - Actualizar que ya no se usa empresa de demostración cuando se active el modo real.
- Términos y condiciones y Libro de Reclamaciones: cuando exista la SAC, con revisión legal.
- Revisar con tu contador las guías de Academy que tocan temas tributarios.
- Verificar que la historia de Moshoqueque sea exacta.
