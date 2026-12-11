# Marcos Rodríguez — asistente para negocios en Canarias

Web estática en GitHub Pages: el asistente de citas y reservas (300 € de montaje y 30 € al mes, sin permanencia) y el Radar IA Canario.

La rama que publica es `cursor/web-marcos-tenerife-de82` (Pages en modo clásico, carpeta raíz). La dirección es https://marcosbotorb-beep.github.io/marcos-webs-tenerife./

## Radar y FormSubmit

Las altas del radar (nombre, negocio, correo, teléfono y el resumen) se envían a **marcos.botorb@gmail.com** con [FormSubmit](https://formsubmit.co). No hay servidor ni coste.

**La primera vez hay que confirmar el correo de activación.** FormSubmit manda un mensaje a marcos.botorb@gmail.com para activar la dirección. Hasta que pulses ese enlace, el aviso automático puede no llegar. El visitante sigue viendo el plan (hay un enlace de correo de respaldo), pero el alta no entra sola en la bandeja.

Si el correo de activación no aparece, mira el spam y vuelve a enviar el formulario una vez.

## Qué tienes que rellenar tú

En `js/config.js`:

| Campo | Estado | Para qué |
| --- | --- | --- |
| `WHATSAPP` | `34642032375` | Botón de WhatsApp y el flotante. Si lo dejas vacío, se ocultan. |
| `TELEFONO_TEL` | `+34642032375` | Enlace de llamada. |
| `GSC_VERIFICATION` | puesto | El mismo código está en el `<head>` de cada página, en HTML estático. |
| `NIF` | `78707729G` | NIF de Marcos Rodríguez. Ya figura en el aviso legal y en la privacidad. |
| `DIRECCION` | código postal y ciudad | Único sitio donde se cambia la dirección pública. Sin calle ni número. |

Sigue pendiente, si aplica:

- **Registro, colegio o nombre comercial**, en el aviso legal.

El teléfono ya está puesto. No hace falta volver a escribirlo salvo que cambie: si cambia, actualiza `js/config.js` (el script reescribe los enlaces `data-whatsapp` y `data-telefono`).

## Google Search Console

La etiqueta ya está en el HTML de cada página. En Search Console, añade la propiedad con el prefijo `https://marcosbotorb-beep.github.io/marcos-webs-tenerife./` (con el punto) y envía `sitemap.xml`.

## Páginas

- `index.html` — el asistente, con una reserva simulada a las 23:47.
- `servicios.html` — precio del asistente y, aparte, la web.
- `radar/` — estimación con los 88 municipios.
- `demo.html`, `ejemplos.html`, `contacto.html`.
- `aviso-legal.html`, `privacidad.html`.
- Una página por oficio y por isla (las enlaza la portada).
- `sitemap.xml` y `robots.txt`.

Para regenerar las páginas de oficio e isla: `node scripts/generar-landings.js`.
