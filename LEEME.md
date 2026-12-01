# Web de Merqa — guía de uso

Sitio estático para GitHub Pages: no hay que instalar nada.

Todo está en una sola carpeta, sin subcarpetas, porque GitHub aplana las carpetas cuando se sube arrastrando.

## 1. Publicar en GitHub

1. Descomprime `merqa-web-v2.zip`.
2. En GitHub, abre el repo `nicolediazcarranza1828-a11y.github.io` y entra a **Add file → Upload files**.
3. Arrastra **todos** los archivos de la carpeta y luego haz clic en **Commit changes**.
4. No borres `CNAME`: es el que conecta `merqa.pe`.
5. Opcional: borra los archivos viejos que ya no se usan:
   - `styles.css`, `app.js`, `LEEME.txt`, `merqa-web.zip`.
   - `mercado.svg`, `bodega.svg`, `minimarket.svg`, `mayorista.svg`.
6. Espera 1–2 minutos y abre `merqa.pe` con **Cmd + Shift + R**.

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

Cada espacio de foto ya está en el diseño. Mientras no haya foto, se ve una pantalla del producto, así que la web nunca se ve incompleta.

Para poner una foto:
- Usa **JPG horizontal**, de unos 1600 px de ancho y menos de 300 KB (puedes comprimirla en squoosh.app).
- Súbela con estos nombres exactos:

| Archivo | Escena | Dónde aparece |
|---|---|---|
| `foto-hero.jpg` | Comerciante peruana atendiendo su puesto de arroz y menestras, celular en mano, sonriendo | Inicio, arriba |
| `foto-mercados.jpg` | Puesto de mercado con sacos, balanza y productos | Inicio y página de Mercados |
| `foto-bodegas.jpg` | Dueño de bodega usando su celular en el mostrador | Inicio y página de Bodegas |
| `foto-minimarkets.jpg` | Administradora de minimarket ordenando estantes | Inicio y página de Minimarkets |
| `foto-mayoristas.jpg` | Comerciante revisando sacos de mercadería | Inicio y página de Mayoristas |
| `foto-distribuidores.jpg` | Distribuidor revisando cajas en su almacén | Inicio y página de Distribuidores |
| `foto-contadores.jpg` | Contador revisando un reporte en su laptop | Inicio y página de Contadores |
| `foto-familia.jpg` | Familia trabajando junta en su negocio | Impacto (inicio y nosotros) |
| `foto-historia.jpg` | El puesto de tu madrina en Moshoqueque, con su permiso | Historia (inicio y nosotros) |

**Texto base para generarlas con IA.** Cambia la escena en cada caso:

> Fotografía editorial realista, luz natural cálida de mañana, Mercado Moshoqueque en Chiclayo, Perú. [ESCENA]. Persona peruana real y natural, sin pose artificial, ropa de trabajo cotidiana. Colores cálidos, composición horizontal 16:9 con espacio libre a la derecha. Sin texto, sin logos, sin marcas visibles. Estilo campaña publicitaria contemporánea.

**Reglas para las fotos:**
- Las imágenes hechas con IA son **ilustrativas**. Nunca las presentes como clientes reales.
- Lo ideal es una sesión real en Moshoqueque, con permiso de cada persona y sin caras de clientes.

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

- Fotos reales (sección 3).
- Enlaces de redes sociales cuando existan las cuentas.
- ID de Google Analytics 4, si quieres medir.
- **Política de privacidad:**
  - Revisar el correo de contacto (hoy dice tu correo personal).
  - Actualizar que ya no se usa empresa de demostración cuando se active el modo real.
- Términos y condiciones y Libro de Reclamaciones: cuando exista la SAC, con revisión legal.
- Revisar con tu contador las guías de Academy que tocan temas tributarios.
- Verificar que la historia de Moshoqueque sea exacta.
