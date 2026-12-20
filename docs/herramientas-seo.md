# Herramientas SEO gratuitas y de código abierto

Investigación del 20 de diciembre de 2026. Las estrellas y fechas son las de GitHub ese día; las demás cifras vienen de listas de terceros y son orientativas.
Fuente principal: https://github.com/ZensInk/awesome-open-source-seo

## Estado en el proyecto

| Herramienta | Para qué | Estado |
|---|---|---|
| Google Search Console | Consultas, páginas, países, posiciones reales | En uso |
| Lighthouse (CLI) | Rendimiento, accesibilidad, SEO | Usado en auditorías puntuales |
| linkinator | Enlaces rotos | Usado |
| OpenSEO (every-app/open-seo) | Auditoría de sitio | Instalado en `C:\Users\CHRISTIAN\tools\open-seo`. Solo la auditoría funciona gratis |
| SerpBear | Seguimiento de posiciones por palabra clave | Pendiente de instalar |
| Lighthouse CI | Medir rendimiento en cada cambio | Pendiente |
| Google Trends | Temas populares por país | Pendiente de usar |

## Candidatas

| Herramienta | Uso | Datos del 20/12/2026 | Nota |
|---|---|---|---|
| [SerpBear](https://github.com/towfiqi/serpbear) | Posiciones por palabra clave y país | 2.2k estrellas, MIT, último cambio 30 oct | Docker. Necesita una API de resultados (serper.dev tiene plan gratuito) |
| [SEOnaut](https://github.com/StJudeWasHere/seonaut) | Auditoría con interfaz web | 891 estrellas, MIT, último cambio 8 oct | Repite lo que ya hace OpenSEO |
| [crawlseo](https://github.com/crawlseo/crawlseo) | Search Console + rastreo + Core Web Vitals | 725 estrellas, MIT | Sin revisar a fondo |
| [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Presupuestos de rendimiento en cada commit | Oficial de Google, Apache-2.0 | Conviene antes del rediseño 3D |
| [LibreCrawl](https://github.com/PhialsBasement/LibreCrawl) | Rastreador de escritorio | MIT | Alternativa a Screaming Frog |
| [Plausible](https://github.com/plausible/analytics) | Analítica sin cookies | Autohospedable | Opcional |
| [open-seo](https://github.com/every-app/open-seo) | Suite tipo Semrush | MIT | Investigación de palabras clave requiere DataForSEO: depósito mínimo de 50 USD para verificar la cuenta |
| [duckduckdeploy/openseo](https://github.com/duckduckdeploy/openseo) | Igual, con YepAPI | Pago por consulta | No es gratis |
| All-In-One-Free-SEO-Tool | Varias funciones | Sin volumen de búsqueda gratuito | Instalar solo con Docker; el `.exe` y `curl \| bash` no se recomiendan |

## Datos que ninguna herramienta gratuita da

- Volumen de búsqueda exacto por país: usar Google Keyword Planner (cuenta de Ads, sin gastar) y Google Trends para tendencias relativas.
- Backlinks de la competencia: no hay opción gratuita seria. Ahrefs Webmaster Tools da los de tu propio sitio.

## Notas para internacionalización (Astro)

- Astro enruta idiomas pero no genera `hreflang`: hay que emitirlo en el HTML del servidor, solo cuando la traducción existe.
- Subdirectorios (`/en/`, `/pt/`) en lugar de subdominios.
- Guía oficial: https://developers.google.com/search/docs/advanced/crawling/localized-versions

## Google Trends: primera lectura (20 dic 2026, últimos 12 meses)

Valores relativos (100 = pico de la comparación), no son volumen de búsquedas.

**Estados Unidos (inglés), promedio:** software development company 38, custom software development 17, business process automation 11, AI chatbot for business 4, custom CRM development 1.
La demanda bajó desde julio de 2026: de ~100 en junio a ~7-10 en diciembre para "software development company". Puede ser estacional; conviene repetir en enero.

**Brasil (portugués), promedio:** empresa de software 70, automação de processos 34, sistema personalizado 2, desenvolvimento de software sob medida 1, chatbot para empresas 0.
La frase literal "software sob medida" casi no se busca; hay que probar otras variantes antes de escribir contenido.

Limitación: Trends da interés relativo y las consultas relacionadas "en ascenso" salen con mucho ruido.

## Google Keyword Planner: Perú (20 dic 2026, dic 2025-nov 2026)

Google solo da rangos porque la cuenta de Ads no tiene gasto. Búsquedas mensuales promedio en Perú.

**De 1.000 a 10.000:** desarrollo de software, diseño de páginas web, tienda virtual, sistema erp.
**De 100 a 1.000:** desarrollo de software a medida (+900 % interanual), empresa de software, desarrollo de páginas web, sd wan, telefonía ip, sistema crm, automatización de procesos, sistema de facturación electrónica, desarrollo de aplicaciones móviles (-90 %).
**De 10 a 100:** software a medida, desarrollo de software cusco, backup empresarial, ciberseguridad para empresas, wifi empresarial, chatbot para empresas, software para agencias de turismo.
**Sin datos (muy poco volumen):** empresa de software cusco, desarrollo de páginas web cusco, auditoría de vulnerabilidades, página web para agencia de turismo.

Lectura: lo genérico de Perú (sin "Cusco") tiene 10 veces más búsquedas que lo local. "Empresa de software cusco" ya es posición 6 pero casi no tiene volumen; el volumen está en "desarrollo de software", "sistema erp", "tienda virtual" y "diseño de páginas web".
