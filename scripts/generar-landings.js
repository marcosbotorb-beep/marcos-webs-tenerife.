const fs = require("fs");
const path = require("path");
const Radar = require("../js/radar.js");

const BASE = "https://marcosbotorb-beep.github.io/marcos-webs-tenerife.";
const ROOT = path.join(__dirname, "..");
const WA =
  "https://wa.me/34642032375?text=" +
  encodeURIComponent("Hola Marcos, he visto tu web y quiero información sobre el asistente");

function munis(isla) {
  const found = Radar.ISLAS.find((i) => i.nombre === isla);
  if (!found) return "";
  const nota = found.aparte
    ? "<p>La Graciosa no es un municipio. El municipio es Teguise, en Lanzarote. Quien tiene un negocio en Caleta de Sebo puede elegirla igual en el radar.</p>"
    : "";
  return (
    "<h2>Municipios</h2>" +
    nota +
    "<ul class=\"lista\">" +
    found.municipios.map((m) => "<li>" + m + "</li>").join("") +
    "</ul>"
  );
}

function render(p) {
  const url = BASE + "/" + p.slug + "/";
  const chat = p.chat
    .map(
      (linea, i) =>
        '<p class="' +
        (i % 2 ? "de-asistente" : "de-cliente") +
        '"><strong>' +
        (i % 2 ? "Asistente" : "Cliente") +
        ".</strong> " +
        linea +
        "</p>"
    )
    .join("");
  const faqs = p.faqs
    .map((f) => "<details><summary>" + f.q + "</summary><p>" + f.a + "</p></details>")
    .join("");
  const faqLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: BASE + "/" },
          { "@type": "ListItem", position: 2, name: p.h1, item: url }
        ]
      },
      {
        "@type": "Service",
        name: p.h1,
        serviceType: "Asistente de citas y reservas por WhatsApp",
        areaServed: p.zona,
        provider: {
          "@type": "ProfessionalService",
          name: "Marcos Rodríguez",
          telephone: "+34642032375",
          email: "marcos.botorb@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Tenerife",
            addressRegion: "Canarias",
            addressCountry: "ES"
          }
        },
        offers: [
          { "@type": "Offer", name: "Montaje", price: "300", priceCurrency: "EUR" },
          { "@type": "Offer", name: "Cuota mensual", price: "30", priceCurrency: "EUR" }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
      }
    ]
  });
  const relacionados = p.links
    .map((l) => '<li><a href="' + l.href + '">' + l.text + "</a></li>")
    .join("");
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="google-site-verification" content="d0Uwo0x4ByOygHBXGbzC3Yh1-quD5nXNQ9x-s6QCgdE" />
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${p.title}</title>
  <meta name="description" content="${p.description}">
  <meta name="theme-color" content="#f3efe4">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="es" href="${url}">
  <link rel="alternate" hreflang="x-default" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Marcos Rodríguez">
  <meta property="og:locale" content="es_ES">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${p.title}">
  <meta property="og:description" content="${p.description}">
  <meta property="og:image" content="${BASE}/img/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Asistente de citas por WhatsApp en Canarias. Marcos Rodríguez.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${p.title}">
  <meta name="twitter:description" content="${p.description}">
  <meta name="twitter:image" content="${BASE}/img/og.png">
  <link rel="icon" href="../favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="../apple-touch-icon.png">
  <link rel="stylesheet" href="../css/estilos.css">
  <script type="application/ld+json">${faqLd}</script>
</head>
<body>
  <a class="saltar" href="#contenido">Saltar al contenido</a>
  <header class="cabecera">
    <div class="envoltorio cabecera-interna">
      <a class="marca" href="../index.html"><span class="marca-pin"><img class="marca-cabeza" src="../img/barbabot-cabeza.webp" width="44" height="47" alt=""><svg class="pin-bandera" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="#16120f"/><clipPath id="pin-c"><circle cx="8" cy="8" r="6.2"/></clipPath><g clip-path="url(#pin-c)"><rect width="5.4" height="16" fill="#fff"/><rect x="5.4" width="5.3" height="16" fill="#0768A9"/><rect x="10.7" width="5.3" height="16" fill="#FFCC00"/></g></svg></span><img class="marca-nombre" src="../img/barbabot-nombre.webp" width="118" height="28" alt="BarbaBot"></a>
      <a class="btn btn-principal btn-pequeno cta-corto" data-whatsapp href="${WA}">WhatsApp</a>
      <input class="nav-check" type="checkbox" id="nav-check">
      <label class="nav-interruptor" for="nav-check"><span class="sr-only">Abrir el menú</span><span class="hamburguesa" aria-hidden="true"></span></label>
      <nav class="nav" aria-label="Principal">
        <a href="../index.html">Inicio</a>
        <a href="../index.html#detras">Quién soy</a>
        <a href="../index.html#horas">Horas</a>
        <a href="../index.html#memoria">Memoria</a>
        <a href="../index.html#faq-titulo">Preguntas</a>
        <a href="../servicios.html">Asistente</a>
        <a href="../radar/">Radar</a>
        <a href="../demo.html">Demo</a>
        <a href="../ejemplos.html">Ejemplos</a>
        <a href="../contacto.html">Contacto</a>
      </nav>
    </div>
  </header>
  <main id="contenido">
    <section class="hero">
      <div class="envoltorio">
        <nav aria-label="Migas"><ol class="migas"><li><a href="../index.html">Inicio</a></li><li aria-current="page">${p.kicker}</li></ol></nav>
        <p class="kicker">${p.kicker}</p>
        <h1>${p.h1}</h1>
        <p class="entradilla">${p.entradilla}</p>
        <ul class="franja-precio"><li><strong>300 €</strong> montaje</li><li><strong>30 € al mes</strong></li><li>Sin permanencia</li></ul>
        <div class="acciones">
          <a class="btn btn-principal" data-whatsapp href="${WA}">Quiero que me lo monten</a>
          <a class="btn btn-secundario" href="../radar/?sector=${p.sector}">Estimar con el radar</a>
        </div>
      </div>
    </section>
    <section class="seccion">
      <div class="envoltorio">
        ${p.cuerpo}
        <h2>Una noche, a las 23:47</h2>
        <p>Ejemplo, chacho, no un cliente de verdad. Así se ve el mensaje que el asistente puede cerrar.</p>
        <div class="chat-lectura">${chat}</div>
        <h2>Qué puede hacer aquí</h2>
        <ul class="lista">${p.hace.map((x) => "<li>" + x + "</li>").join("")}</ul>
        <h2>Qué no hace</h2>
        <div class="aviso-limite">${p.no.map((x) => "<p>" + x + "</p>").join("")}</div>
        ${p.extra || ""}
        <h2>Precio</h2>
        <p>300 € una vez, por dejarlo montado en tu WhatsApp, en tu web o en los dos, y 30 € al mes sin permanencia. La web del negocio, si la quieres, va aparte (desde 349 €, mantenimiento 19 € al mes). Web + asistente: consultar. Lo ves antes de pagar.</p>
        <h2>Preguntas de este caso</h2>
        <div class="faq">${faqs}</div>
        <h2>También te puede servir</h2>
        <ul class="lista">${relacionados}</ul>
      </div>
    </section>
    <section class="seccion seccion-oscura">
      <div class="envoltorio">
        <h2>Quiero que me lo monten</h2>
        <p>WhatsApp, llamada o la demo. Te contesto yo, Marcos. Si te encaja, lo hablamos.</p>
        <div class="acciones">
          <a class="btn btn-principal" data-whatsapp href="${WA}">WhatsApp</a>
          <a class="btn btn-secundario" data-telefono href="tel:+34642032375">+34 642 032 375</a>
          <a class="btn btn-secundario" href="https://barbabot-tenerife.deed.page/" target="_blank" rel="noopener noreferrer">Demo</a>
        </div>
      </div>
    </section>
  </main>
  <footer class="pie">
    <div class="envoltorio">
      <p class="pie-marca">Marcos Rodríguez</p>
      <p>Tenerife, Canarias · <a href="mailto:marcos.botorb@gmail.com">marcos.botorb@gmail.com</a></p>
      <ul class="pie-nav">
        <li><a href="../index.html">Inicio</a></li>
        <li><a href="../radar/">Radar</a></li>
        <li><a href="../aviso-legal.html">Aviso legal</a></li>
        <li><a href="../privacidad.html">Privacidad</a></li>
      </ul>
    </div>
  </footer>
  <script src="../js/config.js"></script>
  <script src="../js/sitio.js"></script>
  <script src="../js/tierra.js"></script>
</body>
</html>`;
}

const L = (href, text) => ({ href, text });
const paginas = [
  {
    slug: "chatbot-clinicas-canarias",
    sector: "clinica",
    zona: "Canarias",
    kicker: "Clínicas · Canarias",
    title: "Asistente de citas para clínicas en Canarias | WhatsApp",
    description: "Un asistente coge citas de clínica por WhatsApp también de noche, en español, inglés, alemán, francés, italiano, neerlandés, sueco o noruego. Sin diagnosticar. 300 € y 30 € al mes, sin permanencia.",
    h1: "Citas de clínica por WhatsApp, también cuando ya has cerrado",
    entradilla: "En Canarias la consulta cierra y el teléfono no. Quien sale de trabajar, o quien está de viaje, pide hora a deshora. El asistente la deja apuntada. No dice qué le pasa al paciente.",
    cuerpo: "<p>Una clínica pequeña —dental, fisio, médico, psicología— vive de la agenda. El hueco de mañana por la mañana se pide muchas veces la noche anterior. Si ese mensaje se queda en visto, a las ocho ya no queda sitio y el paciente ha llamado a otro sitio.</p><p>En las islas se mezcla el vecino de siempre con quien está una semana y necesita un médico, un dentista o un fisio antes de volar. No es el mismo mensaje. Uno pide «la revisión de siempre». El otro escribe en inglés, alemán, francés, italiano, neerlandés, sueco o noruego y no sabe cómo llegar.</p><p>El asistente separa las dos cosas: ofrece un hueco, pide nombre y una frase de motivo, y dice cómo llegar si tú se lo has escrito. Si el texto suena a urgencia, la respuesta es fija: urgencias o 112, no una cita para el jueves.</p>",
    chat: [
      "Hola, ¿tenéis hueco mañana? Estoy en el sur y el jueves vuelo.",
      "La consulta está cerrada, pero puedo anotar la cita. ¿Mañana por la mañana? Dime el nombre y, en una frase, el motivo. Si es algo que no puede esperar, ve a urgencias o llama al 112.",
      "Mañana a primera. Laura Martín. Es una revisión, nada urgente.",
      "Queda mañana a las 10:00, Laura Martín, revisión. Te confirmo por aquí. Trae la tarjeta si la tienes a mano."
    ],
    hace: [
      "Dejar la cita con día, franja y nombre cuando la consulta ya cerró.",
      "Pedir el motivo en una frase, para que tú llegues sabiendo de qué va.",
      "Contestar en el idioma de quien está de viaje, con tus indicaciones de cómo llegar.",
      "Avisarte de una cancelación para que el hueco no se entere al día siguiente."
    ],
    no: [
      "No diagnostica, no recomienda un tratamiento y no decide si algo es grave. Ante un mensaje de dolor fuerte o ahogo, la respuesta manda a urgencias o al 112."
    ],
    faqs: [
      { q: "¿El asistente puede dar citas de varias consultas?", a: "Sí, si tú separas las agendas: médico, higiene, prueba. El mensaje pregunta cuál. No las mezcla solas." },
      { q: "¿Sirve si ya uso una agenda?", a: "El asistente deja la petición hecha y te avisa. No sustituye tu programa de citas si no lo conectamos. Eso se ve en la demo, sin prometer un enlace que no exista." },
      { q: "¿Cuánto cuesta?", a: "300 € de montaje y 30 € al mes, sin permanencia. La web de la clínica, si la quieres, va aparte." }
    ],
    links: [L("../chatbot-clinicas-tenerife/", "Clínicas en Tenerife"), L("../chatbot-clinicas-gran-canaria/", "Clínicas en Gran Canaria"), L("../radar/?sector=clinica", "Radar para una clínica")]
  },
  {
    slug: "chatbot-clinicas-tenerife",
    sector: "clinica",
    zona: "Tenerife",
    kicker: "Clínicas · Tenerife",
    title: "Chatbot de citas para clínicas en Tenerife",
    description: "Asistente de WhatsApp para consultas en Tenerife: huecos de noche, pacientes del sur y del norte, sin diagnósticos. 300 € y 30 € al mes.",
    h1: "La consulta en Tenerife cierra. La cita del sur, no",
    entradilla: "Tenerife no es un solo horario. En Adeje y Arona mucha gente escribe al volver de la playa o al aterrizar en el sur. En La Laguna o Santa Cruz, al salir de trabajar. El asistente usa el horario de tu consulta, no el de la otra punta.",
    cuerpo: "<p>Un paciente del sur que vuela el jueves no puede «pasar la semana que viene». Necesita un hueco concreto y saber si llegas a verle antes del aeropuerto. Un vecino de La Orotava pide la revisión de siempre, en español, y no quiere que le hablen como a un turista.</p><p>Por eso el primer mensaje pregunta la franja y el nombre, y solo cambia de idioma si quien escribe lo ha hecho. La dirección y el parking son los que tú hayas escrito para tu municipio: no es lo mismo una consulta en Puerto de la Cruz que una en Granadilla.</p><p>Si tienes dos sedes, el asistente pregunta cuál. No cita en el sur a quien quería el norte.</p>",
    chat: [
      "Good evening. Do you have a dentist slot tomorrow? We are in Costa Adeje until Thursday.",
      "Good evening. The clinic is closed, but I can book a check, not a treatment plan. Tomorrow morning or afternoon? What name should I put?",
      "Morning. Helen Berger. Just a broken filling, I think.",
      "Noted: tomorrow morning, Helen Berger. I will not guess the treatment. Bring any previous papers. If the pain is severe tonight, go to urgencias or call 112."
    ],
    hace: [
      "Distinguir una revisión de un turista de paso y la cita del paciente de siempre.",
      "Pedir la sede si trabajas en más de un municipio de Tenerife.",
      "Dejar la hora pedida después del cierre, en el idioma del mensaje.",
      "Recordar qué tiene que traer, según la lista que tú uses."
    ],
    no: ["No valora un empaste, una radiografía ni una urgencia. Eso lo ves tú, o lo ven en urgencias."],
    faqs: [
      { q: "¿Cubre el norte y el sur?", a: "Cubre tu consulta, esté donde esté. Si solo abres en un sitio, el texto lo dice. No promete una sede que no tienes." },
      { q: "¿Y si el paciente escribe en otro idioma?", a: "La cita se puede dejar pedida en su idioma: inglés, alemán, francés, italiano, neerlandés, sueco o noruego, y se puede añadir otro. El criterio clínico sigue siendo tuyo, en la consulta." },
      { q: "¿Hay permanencia?", a: "No. 300 € de montaje y 30 € al mes. Lo dejas cuando quieras." }
    ],
    links: [L("../chatbot-clinicas-canarias/", "Clínicas en todas las islas"), L("../asistente-whatsapp-tenerife/", "WhatsApp en Tenerife"), L("../radar/?sector=clinica&municipio=Adeje", "Radar con Adeje de ejemplo")]
  },
  {
    slug: "chatbot-clinicas-gran-canaria",
    sector: "clinica",
    zona: "Gran Canaria",
    kicker: "Clínicas · Gran Canaria",
    title: "Asistente de citas para clínicas en Gran Canaria",
    description: "Citas por WhatsApp para consultas en Las Palmas, Telde o el sur de Gran Canaria. También de noche. Sin diagnósticos. 300 € y 30 € al mes.",
    h1: "Citas en Gran Canaria: la ciudad y el sur no escriben igual",
    entradilla: "En Las Palmas y Telde el mensaje llega al salir de la oficina. En San Bartolomé de Tirajana o Mogán, cuando el día de playa ya terminó. Una sola respuesta genérica se queda corta en los dos sitios.",
    cuerpo: "<p>Quien vive en la ciudad pide hora entre semana y quiere una franja que encaje con el trabajo. Quien está en el sur, a menudo, está de viaje y pregunta si mañana puedes verle antes de cambiar de hotel o de volar por el aeropuerto de Gando.</p><p>El asistente pide franja, nombre y si viene a una sede concreta. La explicación de cómo llegar es la tuya: el tráfico de la capital no se parece al de una consulta junto a un complejo del sur.</p><p>Y el límite es el mismo en toda la isla: ni diagnóstico ni tratamiento por el chat. Si el mensaje es de algo que no espera, urgencias o 112.</p>",
    chat: [
      "Buenas, salgo ahora de trabajar en la Isleta. ¿Hay hueco mañana a última hora?",
      "Buenas. La consulta está cerrada. Mañana a última hora lo anoto si me dices el nombre y el motivo en una frase. No es una consulta médica por aquí.",
      "Marta León. Revisión, sin prisa.",
      "Anotado: mañana a última hora, Marta León, revisión. Mañana te confirmo la hora exacta al abrir."
    ],
    hace: [
      "Coger la petición de quien sale tarde de trabajar en la ciudad.",
      "Atender a quien escribe desde el sur después de la playa, en su idioma si hace falta.",
      "No mezclar sedes si tienes consulta en más de un municipio.",
      "Dejar por escrito qué hay que traer."
    ],
    no: ["No sustituye la recepción en horario, ni al médico. Deja la cita pedida y para ahí."],
    faqs: [
      { q: "¿Sirve para una clínica dental del sur?", a: "Sí. El ejemplo de la portada y este texto valen para dental, fisio o médico. El límite es no diagnosticar." },
      { q: "¿El precio cambia por estar en Gran Canaria?", a: "No. 300 € de montaje y 30 € al mes en cualquier isla, sin permanencia." },
      { q: "¿Tengo que tener web?", a: "No. Puede ir solo en el WhatsApp de la clínica." }
    ],
    links: [L("../chatbot-clinicas-canarias/", "Clínicas en Canarias"), L("../asistente-whatsapp-gran-canaria/", "WhatsApp en Gran Canaria"), L("../radar/?sector=clinica", "Radar")]
  },
  {
    slug: "bot-reservas-restaurantes-canarias",
    sector: "restaurante",
    zona: "Canarias",
    kicker: "Restaurantes · Canarias",
    title: "Bot de reservas para restaurantes en Canarias",
    description: "Reservas de mesa por WhatsApp cuando la cocina ya cerró, en español, inglés, alemán, francés, italiano, neerlandés, sueco o noruego. Alergias y terraza incluidas. 300 € y 30 € al mes.",
    h1: "La mesa se pide cuando la cocina ya ha cerrado",
    entradilla: "En Canarias se cena tarde y se escribe más tarde. El «¿tenéis mesa mañana?» llega con el local cerrado. Si nadie anota personas, hora y terraza, esa mesa se va a otro sitio.",
    cuerpo: "<p>En servicio nadie coge el teléfono. De noche, tampoco. El mensaje que sí convierte es corto: hora, número, dentro o fuera, nombre, y si hay una alergia. Con eso, por la mañana la reserva está hecha.</p><p>En zona turística el mismo mensaje llega en inglés, alemán, francés, italiano, neerlandés, sueco o noruego, desde el hotel. Un saludo sin hora no les vale: están de paso y abren otro restaurante en el mapa.</p><p>Si cierras un día a la semana, ese día también escriben para el siguiente. El asistente puede dejar la fecha pedida en vez de un silencio hasta que abras.</p>",
    chat: [
      "Hi, table for 4 tomorrow around 9? Any terrace?",
      "Hi. The kitchen is closed, but I can book it. Tomorrow 21:00, 4 people, terrace. What name, and any allergy?",
      "Pablo. One of us is allergic to nuts.",
      "Booked: tomorrow 21:00, terrace, Pablo, 4, nut allergy noted. Reply here if you need to change it."
    ],
    hace: [
      "Anotar hora, personas, zona y nombre fuera de servicio.",
      "Preguntar alergias en el primer mensaje.",
      "Responder en el idioma en que escriben.",
      "Dejar pedida la mesa de un día en que tú no abres."
    ],
    no: ["No inventa una mesa si tú no le has dicho el aforo de esa noche. Si no está seguro, deja la petición y tú confirmas al abrir."],
    faqs: [
      { q: "¿Quita el libro de reservas?", a: "No tiene por qué. Deja la petición escrita para que tú la pases a tu libro o a tu hoja. Si más adelante se conecta a otra herramienta, se ve en la demo, sin prometerlo de antemano." },
      { q: "¿Y los grupos grandes?", a: "Pide número, ocasión y teléfono. Un grupo de doce no se confirma solo si tú quieres verlo antes." },
      { q: "¿Precio?", a: "300 € de montaje y 30 € al mes, sin permanencia." }
    ],
    links: [L("../bot-reservas-restaurantes-tenerife/", "Restaurantes en Tenerife"), L("../asistente-whatsapp-lanzarote/", "WhatsApp en Lanzarote"), L("../radar/?sector=restaurante", "Radar de un restaurante")]
  },
  {
    slug: "bot-reservas-restaurantes-tenerife",
    sector: "restaurante",
    zona: "Tenerife",
    kicker: "Restaurantes · Tenerife",
    title: "Reservas por WhatsApp para restaurantes en Tenerife",
    description: "Mesas por WhatsApp en el sur, en Puerto de la Cruz o en Santa Cruz. También de noche y en otros idiomas. 300 € y 30 € al mes.",
    h1: "En Tenerife, la mesa de mañana se pide esta noche",
    entradilla: "El sur se llena de mensajes en inglés, alemán, francés, italiano, neerlandés, sueco y noruego al volver del paseo. En Puerto de la Cruz se mezcla el turista con la cena del vecino. En Santa Cruz, quien reserva sale de trabajar. El asistente no usa el mismo tono para los tres.",
    cuerpo: "<p>En Adeje, Arona o Costa Adeje la terraza se pide cuando tú ya has bajado la persiana, y muchas veces en otro idioma. Si la respuesta solo dice «estamos cerrados», has contestado y no has reservado.</p><p>En el norte la gente también llama en español para el sábado. El asistente puede ofrecer la misma mecánica —hora, personas, alergia— sin hablarle a todo el mundo como si estuviera en un hotel.</p><p>Los cruceros en Santa Cruz cambian el mediodía: de repente hay un grupo que quiere mesa y tú estás en cocina. Un mensaje que pida número y hora evita el teléfono en pleno servicio.</p>",
    chat: [
      "Buenas, ¿os queda terraza el sábado para seis? Es un cumpleaños.",
      "Buenas, ya hemos cerrado. Puedo anotar sábado, 6 personas, terraza. ¿Sobre qué hora y a qué nombre? Si hay alergia, dímela ahora.",
      "A las nueve. Nombre: Silvia. Sin alergias, pero una tarta si puede ser.",
      "Anotado: sábado 21:00, 6, terraza, Silvia. La tarta la confirma el restaurante mañana; yo no la prometo esta noche."
    ],
    hace: [
      "Cerrar la reserva de terraza en el sur, de noche y en otro idioma.",
      "Hablar en el tono del norte cuando el mensaje es de aquí.",
      "Anotar grupos sin prometer un extra que tú no has confirmado.",
      "Servir también a mediodía, cuando nadie puede descolgar."
    ],
    no: ["No promete tarta, menú de grupo ni una mesa que no quepa. Deja el dato y tú confirmas."],
    faqs: [
      { q: "¿Sirve si solo abro de noche?", a: "Sí. Le dices el horario real. El cálculo del radar, si lo haces, también usa ese horario." },
      { q: "¿Cubre Guía de Isora o Los Cristianos?", a: "Cubre el restaurante que tú tengas, en el municipio que sea. El texto de cierre lleva tu hora, no la de otro pueblo." },
      { q: "¿Precio distinto en el sur?", a: "No. 300 € y 30 € al mes, sin permanencia, en toda la isla." }
    ],
    links: [L("../bot-reservas-restaurantes-canarias/", "Restaurantes en Canarias"), L("../asistente-whatsapp-tenerife/", "WhatsApp en Tenerife"), L("../radar/?sector=restaurante&municipio=Arona", "Radar con Arona")]
  },
  {
    slug: "chatbot-opticas-canarias",
    sector: "optica",
    zona: "Canarias",
    kicker: "Ópticas · Canarias",
    title: "Asistente de WhatsApp para ópticas en Canarias",
    description: "Citas de revisión y arreglos de gafas por WhatsApp, también de noche y para quien está de viaje. Sin inventar stock. 300 € y 30 € al mes.",
    h1: "La patilla se rompe de noche. La óptica, no está",
    entradilla: "Quien se queda sin gafas en un viaje no espera al lunes para preguntar. Quiere saber si mañana puede pasar. El asistente le da hora de taller. No le dice que tienes la montura si no lo sabes.",
    cuerpo: "<p>En una óptica hay tres trabajos que no se parecen: un arreglo, una graduación y un «¿tenéis este modelo?». Si el mensaje no los separa, mañana te llega alguien para una revisión y tú pensabas que era una patilla de cinco minutos.</p><p>El viajero, en el sur de cualquier isla, escribe en inglés, alemán, francés, italiano, neerlandés, sueco o noruego. Le vale una hora y la dirección. El cliente de siempre quiere saber si su encargo ha llegado. Si no lo has mirado, la respuesta honesta es un recado, no un sí.</p><p>El aviso de «tus gafas están» por el mismo chat ahorra la ronda de llamadas a quien no descuelga a mediodía.</p>",
    chat: [
      "Se me ha roto una patilla en la playa. ¿Puedo pasar mañana?",
      "Hola. La óptica está cerrada. Mañana a las 11:30 te dejo hueco de taller. ¿Nombre? Trae las gafas. No te confirmo una montura nueva hasta verlas.",
      "Andrés Ruiz. Son de metal.",
      "Queda mañana 11:30, Andrés Ruiz, arreglo de patilla. Si al final no puedes, responde aquí."
    ],
    hace: [
      "Dar hora de arreglo o de revisión fuera de horario.",
      "Separar arreglo, graduación y pregunta de stock.",
      "Avisar cuando un encargo está listo.",
      "Atender en el idioma de quien está de paso."
    ],
    no: ["No inventa que hay stock ni gradúa por el chat. El número de dioptrías lo ves tú."],
    faqs: [
      { q: "¿Puede decir precios de monturas?", a: "Solo los que tú hayas escrito. Si no están, toma el modelo y te deja el recado." },
      { q: "¿Y las lentillas?", a: "Puede anotar un encargo o una cita. No recomienda una lente." },
      { q: "¿Precio del asistente?", a: "300 € de montaje y 30 € al mes, sin permanencia." }
    ],
    links: [L("../asistente-whatsapp-gran-canaria/", "WhatsApp en Gran Canaria"), L("../chatbot-clinicas-canarias/", "También para clínicas"), L("../radar/?sector=optica", "Radar de una óptica")]
  },
  {
    slug: "asistente-peluquerias-canarias",
    sector: "peluqueria",
    zona: "Canarias",
    kicker: "Peluquerías · Canarias",
    title: "Asistente de citas para peluquerías y barberías en Canarias",
    description: "El sábado se llena entre semana, de noche, por WhatsApp. Corte, color o barba, con hora y nombre. 300 € y 30 € al mes, sin permanencia.",
    h1: "El sábado por la mañana se pide el jueves a las diez de la noche",
    entradilla: "En una peluquería o barbería de Canarias el hueco bueno no se pide en horario de silla: se pide cuando ya has cerrado. Si no queda apuntado el servicio, el sábado descubres que eran mechas y no un corte de media hora.",
    cuerpo: "<p>La primera pregunta tiene que ser el servicio: corte, color, barba, o las dos cosas. La segunda, el día y la hora. La tercera, el nombre. Con eso la silla queda bloqueada en tu cabeza, o en tu agenda, al día siguiente.</p><p>Quien está de vacaciones pide un corte en su idioma y no vuelve a la isla. O le das hora esa noche o se queda sin ella. No hace falta traducir toda la carta de tintes: sí el precio de los servicios que tú hayas querido publicar, y la duración.</p><p>Una cancelación por el mismo WhatsApp te deja tiempo de ofrecer el hueco. Un recordatorio el día antes baja las sillas que se quedan vacías sin avisar.</p>",
    chat: [
      "¿Me apuntas el sábado para corte y color? Por la mañana.",
      "Hola, ya hemos cerrado. Sábado a las 10:30, corte y color. ¿Te encaja y a qué nombre?",
      "Sí. Nuria. El color de la última vez.",
      "Apuntada: sábado 10:30, Nuria, corte y color, el de la última visita. Si quieres otra hora, dímelo por aquí."
    ],
    hace: [
      "Apuntar servicio, día y nombre fuera de horario.",
      "Distinguir un corte de un color para no romper la agenda.",
      "Recoger cancelaciones a tiempo.",
      "Contestar a quien está de paso y pide hora en otro idioma."
    ],
    no: ["No inventa precios ni duraciones que tú no hayas dado. Si hay señal, la dices tú; el asistente no la cobra."],
    faqs: [
      { q: "¿Sirve para una barbería?", a: "Sí. Barba, corte o arreglo, con la misma lógica de hueco y nombre." },
      { q: "¿Puede llevar varias personas del equipo?", a: "Puede preguntar con quién, si tú trabajas con más de una silla. Si no, no hace falta." },
      { q: "¿Precio?", a: "300 € una vez y 30 € al mes, sin permanencia." }
    ],
    links: [L("../asistente-whatsapp-tenerife/", "WhatsApp en Tenerife"), L("../radar/?sector=peluqueria", "Radar"), L("../index.html#oficios", "Ver la conversación en la portada")]
  },
  {
    slug: "bot-alquiler-vacacional-canarias",
    sector: "apartamento",
    zona: "Canarias",
    kicker: "Alquiler · Canarias",
    title: "Asistente para apartamentos y casas de alquiler en Canarias",
    description: "Check-in tarde, ferry y vuelos: el asistente anota fechas y llegada por WhatsApp cuando no hay recepción. 300 € y 30 € al mes.",
    h1: "El vuelo aterriza a las 22:10. Recepción, no tienes",
    entradilla: "En un apartamento de Canarias la pregunta no es solo si hay sitio: es a qué hora llegan, si vienen del aeropuerto o del ferry, y cómo entran de noche. El asistente lo anota. La llave la confirmas tú.",
    cuerpo: "<p>Wifi, parking, cuna, basura y cómo llegar son las mismas cinco preguntas en cada estancia. Escritas una vez, en el idioma de quien reserva, dejan de ocuparte la noche anterior.</p><p>Las fechas —entrada, salida, personas— tienen que quedar por escrito antes de dar nada por libre. Si el calendario lo llevas tú en una hoja o en un canal, el asistente pide los datos y tú confirmas. No debe decir «está libre» si tú no se lo has dado.</p><p>Si el barco o el avión se retrasa, un mensaje por el mismo chat te avisa. Mejor eso que una llegada a oscuras.</p>",
    chat: [
      "Hi, we land Friday at 22:10. Is the flat free Friday to Monday? Two adults.",
      "Hi. I am not at the flat right now. I can note Friday to Monday, 2 adults, landing about 22:10. What name? I will confirm the key tomorrow. I will not promise self check-in until the owner says so.",
      "Helen Berger.",
      "Noted: Friday to Monday, Helen Berger, 2 adults, late arrival. Tomorrow you get how to get in."
    ],
    hace: [
      "Anotar fechas, personas y hora de llegada tarde.",
      "Responder wifi, parking y llegada con tus textos.",
      "Avisarte si cambian el vuelo o el ferry.",
      "Decir las normas antes de que estén en el portal."
    ],
    no: ["No confirma disponibilidad ni una cerradura si tú no se lo has autorizado. No cobra la reserva."],
    faqs: [
      { q: "¿Sustituye a un canal de reservas?", a: "No. Atiende el WhatsApp de quien ya te escribe directo. Si vienes de un portal, el asistente no entra en ese portal por su cuenta." },
      { q: "¿Y si tengo varias viviendas?", a: "El mensaje pregunta cuál. No mezcla las instrucciones de dos portales distintos." },
      { q: "¿Precio?", a: "300 € de montaje y 30 € al mes, sin permanencia." }
    ],
    links: [L("../bot-alquiler-vacacional-lanzarote/", "Apartamentos en Lanzarote"), L("../bot-alquiler-vacacional-fuerteventura/", "Apartamentos en Fuerteventura"), L("../radar/?sector=apartamento", "Radar")]
  },
  {
    slug: "bot-alquiler-vacacional-lanzarote",
    sector: "apartamento",
    zona: "Lanzarote",
    kicker: "Alquiler · Lanzarote",
    title: "Asistente para alquiler vacacional en Lanzarote",
    description: "Llegadas tarde a Lanzarote, en inglés, alemán, francés, italiano, neerlandés, sueco o noruego, con las instrucciones de tu vivienda. WhatsApp. 300 € y 30 € al mes, sin permanencia.",
    h1: "En Lanzarote la estancia se organiza antes de aterrizar",
    entradilla: "Quien vuela a Lanzarote pregunta de noche, desde otro país, si la casa de Tías, Yaiza o Haría está libre y cómo entra. Si contestas a la mañana, a veces ya ha reservado otra.",
    cuerpo: "<p>No es lo mismo un apartamento en Puerto del Carmen que una casa en Famara o en Playa Blanca. El texto de llegada —pista, parking, viento, dónde dejar el coche— tiene que ser el de esa vivienda, no un texto genérico de «Canarias».</p><p>El mensaje puede llegar en inglés, alemán, francés, italiano, neerlandés, sueco o noruego. Las normas (ruido, basura, piscina si la hay) van en ese idioma, escritas por ti una vez. El asistente no improvisa una norma nueva.</p><p>La disponibilidad la confirmas tú. El asistente deja fechas y nombre apuntados para que al abrir no reconstruyas el hilo.</p>",
    chat: [
      "Hallo, ist das Haus in Yaiza vom 12. bis 19. frei? Wir landen gegen 21 Uhr.",
      "Guten Abend. Ich notiere 12. bis 19., Ankunft gegen 21 Uhr. Wie viele Personen und welcher Name? Die Verfügbarkeit bestätigt der Eigentümer morgen. Den Schlüssel verspreche ich heute Nacht nicht.",
      "Zwei Personen. Name: Klaus Berger.",
      "Notiert: 12.–19., Klaus Berger, 2 Personen, späte Ankunft in Yaiza. Morgen kommt die Bestätigung."
    ],
    hace: [
      "Anotar fechas y llegada tarde en el idioma del huésped.",
      "Usar las instrucciones de esa casa, no las de otra punta de Lanzarote.",
      "Repetir normas y wifi sin que tú lo escribas cada noche.",
      "Avisarte si cambia la hora del vuelo."
    ],
    no: ["No da por libre una semana que tú no has mirado. No manda la ubicación exacta de una llave escondida si tú no lo has decidido."],
    faqs: [
      { q: "¿Sirve en La Graciosa?", a: "Si el alojamiento está en Caleta de Sebo, sí, con la salvedad del barco desde Órzola. Mira también la página de La Graciosa." },
      { q: "¿El precio es por vivienda?", a: "El montaje son 300 € y la cuota 30 € al mes por el asistente. Si tienes muchas viviendas, lo vemos: no te invento aquí un extra." },
      { q: "¿Hay permanencia?", a: "No." }
    ],
    links: [L("../bot-alquiler-vacacional-canarias/", "Alquiler en Canarias"), L("../asistente-whatsapp-lanzarote/", "WhatsApp en Lanzarote"), L("../asistente-whatsapp-la-graciosa/", "La Graciosa")]
  },
  {
    slug: "bot-alquiler-vacacional-fuerteventura",
    sector: "apartamento",
    zona: "Fuerteventura",
    kicker: "Alquiler · Fuerteventura",
    title: "Asistente para apartamentos en Fuerteventura",
    description: "Estancias largas en Corralejo, Costa Calma o Morro Jable: las mismas preguntas, contestadas por WhatsApp. 300 € y 30 € al mes.",
    h1: "En Fuerteventura la estancia es larga y las preguntas, las mismas",
    entradilla: "Quien pasa semanas en Corralejo, El Cotillo, Costa Calma o Morro Jable no pregunta solo la noche de llegada. Pregunta el viento, el parking, la compra y si puede extender. El asistente contesta lo que tú hayas escrito, también a las once.",
    cuerpo: "<p>La llegada suele ser por el aeropuerto de Puerto del Rosario, a veces tarde. El mensaje de «aterrizamos a las diez» tiene que quedar anotado con el nombre y las fechas, y con la forma real de entrar en esa vivienda: no es igual un edificio en Corralejo que una casa en un pueblo de Pájara.</p><p>Como la estancia es larga, las preguntas se repiten a mitad de semana. Tenerlas escritas en inglés, alemán, francés, italiano, neerlandés, sueco o noruego evita contestar lo mismo cada anochecer.</p><p>Si quieren alargar, el asistente toma las fechas nuevas y tú dices si se puede. No alarga solo.</p>",
    chat: [
      "We land at 22:40 in Puerto del Rosario. Can we check in that late in Corralejo? Friday to the 20th.",
      "Hi. I can note Friday to the 20th, landing 22:40, Corralejo. How many people and what name? The owner confirms entry tomorrow. Late arrival is common; the key instructions come with the confirmation.",
      "Two adults, one child. Name: Emma Walsh.",
      "Noted: Emma Walsh, 2 adults and 1 child, Friday to the 20th, late landing. I will not extend the stay from here if you ask later: the owner confirms extra nights."
    ],
    hace: [
      "Anotar llegadas tarde desde Puerto del Rosario.",
      "Contestar las preguntas repetidas de una estancia larga.",
      "Distinguir Corralejo, El Cotillo, Costa Calma y Morro Jable si tienes más de una vivienda.",
      "Pasarte la petición de alargar, sin aceptarla solo."
    ],
    no: ["No promete calma de viento ni una cuna que no tengas. Solo dice lo que tú has escrito."],
    faqs: [
      { q: "¿Sirve si alquilo por meses?", a: "Sí para las preguntas y la llegada. El contrato largo lo ves tú; el chat no lo firma." },
      { q: "¿Idiomas?", a: "Español, y los que acordemos. En la isla se escribe mucho en inglés, alemán, francés, italiano, neerlandés, sueco y noruego." },
      { q: "¿Precio?", a: "300 € de montaje y 30 € al mes, sin permanencia." }
    ],
    links: [L("../bot-alquiler-vacacional-canarias/", "Alquiler en Canarias"), L("../asistente-whatsapp-fuerteventura/", "WhatsApp en Fuerteventura"), L("../radar/?sector=apartamento&municipio=La%20Oliva", "Radar con La Oliva")]
  },
  {
    slug: "chatbot-talleres-canarias",
    sector: "taller",
    zona: "Canarias",
    kicker: "Talleres · Canarias",
    title: "Asistente de WhatsApp para talleres en Canarias",
    description: "«¿Está el coche?» y la cita de mañana a primera hora, por WhatsApp, cuando el cliente sale de trabajar. Sin presupuestos inventados. 300 € y 30 € al mes.",
    h1: "El cliente pregunta si el coche está listo cuando tú ya cerraste",
    entradilla: "En un taller de Canarias la llamada cae a la salida del trabajo. Nadie descuelga. El asistente dice si puede pasar, en qué franja, y no suelta un precio que no has visto.",
    cuerpo: "<p>Por la mañana el parte tiene que existir ya: matrícula, síntoma y si lo trae él o hace falta grúa. Si eso entra de noche por WhatsApp, a las 8:30 no estás reconstruyendo un audio.</p><p>El presupuesto no se inventa de noche. Se coge la cita para ver el coche. El número lo das tú cuando lo has mirado. Eso hay que decirlo en la respuesta, para que nadie crea que un mensaje es un presupuesto cerrado.</p><p>Cuando el coche está, un aviso por el mismo chat evita la ronda de llamadas a mediodía, que es cuando tú estás debajo de otro vehículo.</p>",
    chat: [
      "El coche no arranca. ¿Podéis mirarlo mañana a primera?",
      "Hola. El taller está cerrado. Mañana a las 8:30 te guardo el primer hueco. ¿Lo traes tú o hace falta grúa? Matrícula y nombre. El precio lo vemos con el coche delante, no esta noche.",
      "Lo llevo yo. Furgoneta 1234 ABC. Soy Mario.",
      "Queda mañana 8:30, Mario, furgoneta 1234 ABC, no arranca. Si al final pides grúa, responde aquí."
    ],
    hace: [
      "Dejar cita de primera hora con matrícula y síntoma.",
      "Preguntar si hace falta grúa.",
      "Contestar «¿está listo?» fuera de horario, sin inventar el estado si no lo sabes.",
      "Avisar cuando ya se puede pasar a recoger."
    ],
    no: ["No da un presupuesto cerrado ni diagnostica una avería por el chat."],
    faqs: [
      { q: "¿Sirve para motos o solo coches?", a: "Sirve para el taller que tú tengas. El mensaje pide qué vehículo es." },
      { q: "¿Y las piezas?", a: "Puede anotar que falta una pieza. No promete un plazo de entrega que no le hayas dado." },
      { q: "¿Precio?", a: "300 € de montaje y 30 € al mes, sin permanencia. La web del taller, si la quieres, aparte." }
    ],
    links: [L("../bot-alquiler-coches-canarias/", "Alquiler de coches"), L("../asistente-whatsapp-tenerife/", "WhatsApp en Tenerife"), L("../radar/?sector=taller", "Radar de un taller")]
  },
  {
    slug: "bot-alquiler-coches-canarias",
    sector: "coches",
    zona: "Canarias",
    kicker: "Coches · Canarias",
    title: "Asistente para alquiler de coches en Canarias",
    description: "Recogidas fuera del horario del mostrador, en el aeropuerto, con extras por escrito. WhatsApp. 300 € y 30 € al mes, sin permanencia.",
    h1: "El vuelo no espera a que abras el mostrador",
    entradilla: "En los aeropuertos canarios la gente aterriza cuando tu oficina ya cerró. Quieren saber si hay coche, si es automático y a qué hora de verdad se entrega. El asistente anota el vuelo. No promete un vehículo que no está.",
    cuerpo: "<p>Silla, conductor adicional y seguro se discuten mal en la acera, con prisa y en otro idioma. Pedidos por escrito la noche antes, con las condiciones que tú uses, la entrega es más corta.</p><p>La devolución también cambia: si el vuelo de vuelta se mueve, el mensaje deja la nueva hora. Así el coche no figura como desaparecido cuando en realidad avisaron de noche.</p><p>Cada aeropuerto es distinto —sur y norte de Tenerife, Gando, Lanzarote, Fuerteventura, La Palma, El Hierro—. El texto de recogida tiene que decir el tuyo, no «el aeropuerto» a secas.</p>",
    chat: [
      "We land at 23:15 in Tenerife South. Is an automatic available tomorrow morning?",
      "Hi. The desk is closed. I can note flight arrival 23:15, Tenerife South, automatic, for tomorrow. What name? I will not confirm the car until the office checks the fleet in the morning.",
      "Name: Laura Martín. We also need a child seat.",
      "Noted: Laura Martín, Tenerife South, late landing, automatic requested, one child seat. The office confirms both tomorrow. The seat is a request, not a yes."
    ],
    hace: [
      "Anotar vuelo, hora, nombre y tipo de coche fuera de horario.",
      "Recoger extras por escrito, en el idioma del cliente.",
      "Dejar clara la devolución si cambia el vuelo.",
      "Decir en qué aeropuerto o oficina es la recogida."
    ],
    no: ["No confirma un automático ni una silla si la flota no está mirado. No inventa una franquicia."],
    faqs: [
      { q: "¿Puede enviar el contrato?", a: "Puede mandar el texto que tú hayas aprobado, en el idioma acordado. No redacta condiciones nuevas." },
      { q: "¿Varias oficinas?", a: "Sí, si el mensaje pregunta en cuál. No entrega en el sur un coche que está en el norte." },
      { q: "¿Precio?", a: "300 € de montaje y 30 € al mes del asistente, sin permanencia. No es el precio del alquiler del coche." }
    ],
    links: [L("../asistente-whatsapp-tenerife/", "Tenerife"), L("../asistente-whatsapp-fuerteventura/", "Fuerteventura"), L("../radar/?sector=coches", "Radar")]
  },
  {
    slug: "asistente-farmacias-canarias",
    sector: "farmacia",
    zona: "Canarias",
    kicker: "Farmacias · Canarias",
    title: "Asistente de WhatsApp para farmacias en Canarias",
    description: "Horario, encargos y recados por WhatsApp. Sin recomendar medicamentos ni inventar guardias. 300 € y 30 € al mes, sin permanencia.",
    h1: "En la farmacia, el chat dice el horario. No dice qué tomar",
    entradilla: "De noche preguntan si abres, si ha llegado un encargo y, a veces, qué pueden tomar. Lo primero y lo segundo los puede contestar un asistente. Lo tercero, no: eso es del farmacéutico, en el mostrador.",
    cuerpo: "<p>La respuesta de cierre dice tu horario de mañana, el que tú hayas puesto. Si no abres el domingo, lo dice. No inventa qué otra farmacia está de guardia si tú no lo has escrito y comprobado: una guardia mal dicha es peor que un «no lo sé, mira el servicio de guardia».</p><p>El encargo —nombre de la persona y qué pidió— se anota. Si no has mirado el pedido, no se dice que ya está. Se deja recado para la mañana.</p><p>Quien está de viaje pide un producto por su nombre de fuera. El asistente copia ese nombre y te lo pasa. No lo cambia por otro «parecido».</p>",
    chat: [
      "¿Abrís mañana por la mañana? Y si ha llegado el encargo de Ana Ruiz.",
      "Hola. Mañana abrimos a las 9:00. Del encargo de Ana Ruiz no te confirmo esta noche si ha llegado: lo dejo anotado y por la mañana te decimos. Por aquí no recomendamos medicamentos.",
      "Vale. Es una crema que encargó ayer.",
      "Anotado: Ana Ruiz, crema encargada ayer. Mañana, al abrir, te contestamos si está."
    ],
    hace: [
      "Decir el horario real, también el domingo si tú lo has cargado.",
      "Anotar encargos sin confirmarlos a ciegas.",
      "Pasar al farmacéutico lo que no es una pregunta de horario.",
      "Copiar el nombre extranjero de un producto, sin sustituirlo."
    ],
    no: [
      "No recomienda medicamentos, no cambia una pauta y no inventa el turno de guardia."
    ],
    faqs: [
      { q: "¿Es legal que un chat atienda una farmacia?", a: "Puede informar del horario y tomar recados. No puede sustituir el consejo del farmacéutico. Así está montado, y así se dice en el mensaje." },
      { q: "¿Y si preguntan dosis?", a: "La respuesta es que lo vea el farmacéutico. Si parece urgente, el servicio sanitario que corresponda, no una dosis por WhatsApp." },
      { q: "¿Precio?", a: "300 € de montaje y 30 € al mes, sin permanencia." }
    ],
    links: [L("../chatbot-clinicas-canarias/", "Clínicas"), L("../radar/?sector=farmacia", "Radar de una farmacia"), L("../servicios.html", "Precio del asistente")]
  },
  {
    slug: "chatbot-actividades-canarias",
    sector: "aventura",
    zona: "Canarias",
    kicker: "Actividades · Canarias",
    title: "Asistente de reservas para actividades y excursiones en Canarias",
    description: "Plazas de excursión por WhatsApp, de noche y en otros idiomas. Tú confirmas si el mar o el viento dejan salir. 300 € y 30 € al mes.",
    h1: "La excursión de mañana se reserva esta noche",
    entradilla: "Quien llega por la tarde a una isla quiere saber si mañana hay plaza en el barco, en el sendero o en la actividad. El asistente la deja pedida. No dice que se sale si el tiempo no acompaña: eso lo confirmas tú.",
    cuerpo: "<p>Hace falta fecha, número de personas, edades si importan, idioma del grupo y desde dónde se les recoge: hotel, puerto o apartamento. Sin el punto de recogida, a las ocho falta alguien.</p><p>En Canarias el mar, el viento o la pista mandan. La respuesta de noche tiene una frase fija: la plaza queda pedida y la empresa confirma. Así no hay un grupo en el muelle porque un mensaje dijo «todo bien» a las once.</p><p>El grupo extranjero necesita esas cuatro líneas en su idioma. No un folleto entero: hora, qué llevar, dónde os veis y qué no está incluido, con tus palabras.</p>",
    chat: [
      "Hi, is there space on tomorrow morning’s boat? We are 3, in Costa Adeje.",
      "Hi. I can request 3 places for tomorrow. Pickup in Costa Adeje, what hotel? The company confirms in the morning: if the sea is not right, the trip does not go. I will not promise it tonight.",
      "Hotel Sol. Names can wait. Do we need to swim?",
      "Requested: 3 people, tomorrow, pickup Hotel Sol. Swimming depends on the trip you booked; the office confirms what to bring. You will get a yes or no in the morning."
    ],
    hace: [
      "Pedir plaza con personas, hora y punto de recogida.",
      "Dejar claro que la salida se confirma cuando se sabe el tiempo.",
      "Explicar qué llevar, en el idioma del grupo, con tu texto.",
      "Aguantar un mensaje corto desde el ferry o el aeropuerto."
    ],
    no: ["No promete que se sale, ni un avistamiento, ni un nivel de dificultad distinto del que tú has escrito."],
    faqs: [
      { q: "¿Y si se cancela por el mar?", a: "El asistente no decide la cancelación. Tú confirmas. Él ya habrá dicho que la plaza estaba pedida, no garantizada." },
      { q: "¿Grupos de hotel?", a: "Pide número, idioma y hotel. Un grupo grande lo ves tú antes de darlo por cerrado." },
      { q: "¿Precio?", a: "300 € y 30 € al mes del asistente, sin permanencia. No es el precio de la excursión." }
    ],
    links: [L("../chatbot-actividades-la-palma/", "Actividades en La Palma"), L("../asistente-whatsapp-lanzarote/", "Lanzarote"), L("../radar/?sector=aventura", "Radar")]
  },
  {
    slug: "chatbot-actividades-la-palma",
    sector: "aventura",
    zona: "La Palma",
    kicker: "Actividades · La Palma",
    title: "Reservas de actividades por WhatsApp en La Palma",
    description: "Senderos, mar y cielo en La Palma: la plaza se pide por WhatsApp aunque lleguen en el ferry. Tú confirmas si se sale. 300 € y 30 € al mes.",
    h1: "En La Palma la plaza se pide antes de bajar del ferry",
    entradilla: "Quien viene a caminar, a mirar el cielo o a salir al mar llega por el puerto de Santa Cruz de La Palma o por el avión, y escribe cuando todavía va de camino. Si esperas a estar en la oficina, la plaza de mañana ya la ha pedido en otro sitio.",
    cuerpo: "<p>El mensaje tiene que caber en poca cobertura: fecha, personas, desde dónde salen (Santa Cruz, Los Llanos, el aeropuerto) y el nombre. Cuatro líneas. Una llamada se corta en el trayecto; el mensaje, no.</p><p>La isla no es un parque de atracciones masivo. Cada grupo pequeño importa, y por eso conviene no prometer un sendero cerrado o una salida con mala mar. El asistente pide la reserva y dice que tú confirmas por la mañana, cuando sabes cómo está la pista o el agua.</p><p>Los Llanos, Santa Cruz y los pueblos del norte no son el mismo punto de recogida. El texto lo pregunta.</p>",
    chat: [
      "Hola, llegamos esta tarde en el ferry. ¿Hay hueco mañana para una salida de dos personas?",
      "Hola. Puedo dejar pedidas 2 plazas para mañana. ¿Desde dónde os recojo, Santa Cruz o Los Llanos, y a qué nombre? Por la mañana confirmo si se sale. Esta noche no te digo que el camino está abierto.",
      "Los Llanos. Nombre: Marta e Iñaki.",
      "Pedido: mañana, 2, recogida en Los Llanos, Marta e Iñaki. Mañana te digo sí o no."
    ],
    hace: [
      "Cerrar la petición en un mensaje corto, pensado para el ferry.",
      "Preguntar el punto de la isla, no dar por hecho Santa Cruz.",
      "Dejar la confirmación del tiempo o del camino para la mañana.",
      "Atender en otro idioma a quien viene de fuera."
    ],
    no: ["No asegura avistamientos, ni que un sendero esté abierto, ni plazas de un refugio que tú no gestionas."],
    faqs: [
      { q: "¿Sirve para astronomía o solo para el mar?", a: "Sirve para la actividad que tú hagas. El texto de qué llevar y a qué hora es el tuyo." },
      { q: "¿Y si salgo desde Tazacorte o Barlovento?", a: "El punto de encuentro lo escribes tú. El asistente no supone que todo sale de la capital." },
      { q: "¿Precio?", a: "300 € de montaje y 30 € al mes, sin permanencia." }
    ],
    links: [L("../chatbot-actividades-canarias/", "Actividades en Canarias"), L("../asistente-whatsapp-la-palma/", "WhatsApp en La Palma"), L("../radar/?sector=aventura&municipio=Los%20Llanos%20de%20Aridane", "Radar")]
  },
  {
    slug: "asistente-inmobiliarias-canarias",
    sector: "inmobiliaria",
    zona: "Canarias",
    kicker: "Inmobiliarias · Canarias",
    title: "Asistente de visitas para inmobiliarias en Canarias",
    description: "Quien mira un piso de noche puede dejar la visita pedida por WhatsApp, en su idioma. Sin inventar datos del inmueble. 300 € y 30 € al mes.",
    h1: "El interesado escribe a las diez. La oficina, no está",
    entradilla: "En Canarias se busca casa de noche: quien vive aquí sale de trabajar, y quien compra desde fuera escribe en otro huso. Si el mensaje espera al horario de oficina, la visita se enfría.",
    cuerpo: "<p>La respuesta útil propone dos huecos y pide nombre y teléfono. No dice «ya te llamamos» si esa llamada luego no sale.</p><p>Del inmueble solo se cuenta lo que tú hayas autorizado: zona, habitaciones, precio. Lo que no esté en esa lista —una plaza de garaje, una vista, un gasto de comunidad— no se inventa. Se pide la visita y se acabó.</p><p>El propietario que quiere vender también escribe el domingo. Basta con zona, tipo de vivienda y un teléfono para que le llames tú. El asistente no valora un piso.</p>",
    chat: [
      "Sigo interesado en el piso de Los Cristianos. ¿Puedo verlo mañana?",
      "Hola. La oficina está cerrada. Puedo proponerte mañana a las 11:00 o a las 17:30. ¿Nombre y teléfono? Del piso te confirmo en la visita lo que no esté ya publicado. No añado datos esta noche.",
      "Mañana a las 11. Pablo Noda, este mismo número.",
      "Anotado: mañana 11:00, Pablo Noda, visita en Los Cristianos. Si hay que cambiar, responde aquí."
    ],
    hace: [
      "Proponer huecos de visita fuera de oficina.",
      "Contestar en el idioma de quien busca desde fuera, solo con datos que tú has dado.",
      "Captar al propietario con un recado corto el domingo.",
      "No mezclar inmuebles: preguntar cuál si hay varios."
    ],
    no: ["No cierra una operación, no da un precio que no esté escrito y no promete una plaza o una vista."],
    faqs: [
      { q: "¿Puede enseñar el piso solo?", a: "No. Deja la visita pedida. La enseñas tú o quien tú digas." },
      { q: "¿Alquiler vacacional o vivienda?", a: "Las dos, si lo separas en la respuesta. No es lo mismo una semana que un contrato de vivienda." },
      { q: "¿Precio?", a: "300 € y 30 € al mes, sin permanencia." }
    ],
    links: [L("../bot-alquiler-vacacional-canarias/", "Si alquilas por semanas"), L("../radar/?sector=inmobiliaria", "Radar"), L("../servicios.html", "Precio")]
  },
  {
    slug: "chatbot-despachos-canarias",
    sector: "despacho",
    zona: "Canarias",
    kicker: "Despachos · Canarias",
    title: "Asistente de citas para despachos en Canarias",
    description: "Primera cita de un despacho por WhatsApp, fuera de oficina. Sin consejo jurídico ni fiscal. 300 € y 30 € al mes, sin permanencia.",
    h1: "La primera cita del despacho se pide al salir de trabajar",
    entradilla: "Abogados, asesores, gestorías: el cliente escribe cuando cierra su propio negocio. El asistente le ofrece un hueco y le dice que traiga lo que tú hayas indicado. No le resuelve el asunto por el chat.",
    cuerpo: "<p>El motivo cabe en una frase, y sirve para que tú prepares la reunión. El mensaje tiene que decir, con todas las letras, que eso no es un consejo. Si no, alguien cree que ya le han contestado el caso.</p><p>Quien no vive todo el año en la isla —una herencia, una vivienda, una empresa— escribe a deshora y a veces en otro idioma. La cita se puede dejar pedida igual. El fondo lo hablas tú.</p><p>Un recordatorio el día antes evita la sala vacía. Quien no puede venir te deja el hueco a tiempo.</p>",
    chat: [
      "Buenas, ¿puedo pasar mañana a consultar una duda de un piso que tengo en la isla?",
      "Buenas. El despacho está cerrado. Mañana a las 12:00 hay hueco. Dime el nombre. Con una frase me vale el tema, para prepararlo. Por aquí no te oriento: la consulta es en el despacho.",
      "Inés Martín. Es una compraventa, solo para ver si me podéis llevar el tema.",
      "Anotado: mañana 12:00, Inés Martín, primera cita por una compraventa. No es una respuesta jurídica. Si quieres, trae la nota simple si la tienes."
    ],
    hace: [
      "Ofrecer la primera cita fuera del horario de oficina.",
      "Pedir el motivo en una frase, marcado como que no es un consejo.",
      "Recordar la lista de papeles que tú uses.",
      "Avisar de la cita para que no se quede la sala vacía."
    ],
    no: ["No da consejo jurídico, fiscal ni laboral. No dice si un caso se gana."],
    faqs: [
      { q: "¿Un cliente puede pensar que ya está asesorado?", a: "El texto lo niega en la misma respuesta. Si quieres, se repite al pedir el motivo." },
      { q: "¿Varios profesionales en el mismo despacho?", a: "El mensaje puede preguntar con quién, si tú lo indicas." },
      { q: "¿Precio?", a: "300 € de montaje y 30 € al mes, sin permanencia." }
    ],
    links: [L("../asistente-inmobiliarias-canarias/", "Inmobiliarias"), L("../radar/?sector=despacho", "Radar"), L("../demo.html", "Pedir la demo")]
  },
  {
    slug: "asistente-gimnasios-canarias",
    sector: "gimnasio",
    zona: "Canarias",
    kicker: "Gimnasios · Canarias",
    title: "Asistente de WhatsApp para gimnasios en Canarias",
    description: "Pruebas, horarios y cuotas por WhatsApp cuando ya cerró la última clase. Sin entrenos ni dietas. 300 € y 30 € al mes, sin permanencia.",
    h1: "La prueba del gimnasio se pide al terminar la última clase",
    entradilla: "Quien quiere probar escribe de noche, al salir de su trabajo o al volver de la playa. El asistente le da un hueco, le dice tu cuota y tu horario, y no le manda un entrenamiento.",
    cuerpo: "<p>Las preguntas son siempre las mismas: precio, si hay permanencia en tu gimnasio, horario de clases y si puede ir una semana porque está de vacaciones. Esas respuestas se escriben una vez, con tus números, no con los de otro centro.</p><p>Ojo con no mezclar: la cuota de tu actividad es la tuya. La del asistente que te monto son 30 € al mes y no tiene permanencia. En el mensaje al cliente se habla de tu gimnasio, no de mi servicio.</p><p>«¿Hay clase mañana a las siete?» se contesta con el cuadrante que tú mantengas. Si no está al día, recado, no un sí.</p>",
    chat: [
      "Hola, estoy dos semanas en la isla. ¿Puedo probar mañana?",
      "Hola. El centro está cerrado. Mañana a las 10:00 puedes venir a verlo, a nombre de quien me digas. La semana suelta y la prueba tienen los precios que están en recepción; no te invento una tarifa esta noche. No mando entrenos por aquí.",
      "Vale, a las 10. Me llamo Nuria.",
      "Anotado: mañana 10:00, Nuria, visita de prueba. El precio de la semana te lo confirman al entrar."
    ],
    hace: [
      "Apuntar pruebas y visitas fuera de horario.",
      "Decir horario y cuotas que tú hayas escrito.",
      "Distinguir al socio de siempre del turista que quiere unos días.",
      "Anotar una baja o un cambio de hora para que lo veas tú."
    ],
    no: ["No prescribe entrenos ni dietas. No da de baja a nadie si tú no lo has decidido."],
    faqs: [
      { q: "¿Puede gestionar los recibos?", a: "No. Informa y anota. El cobro sigue en tu sistema." },
      { q: "¿Clases con aforo?", a: "Puede decir el horario. El aforo, solo si tú le pasas el número de esa clase. Si no, no dice que queda sitio." },
      { q: "¿Precio del asistente?", a: "300 € de montaje y 30 € al mes, sin permanencia." }
    ],
    links: [L("../asistente-peluquerias-canarias/", "Peluquerías"), L("../radar/?sector=gimnasio", "Radar"), L("../index.html", "Ver el asistente en la portada")]
  }
];

function islaPagina(isla, slug, entradilla, cuerpo, chat, hace, extraFaqs) {
  return {
    slug,
    sector: "otro",
    zona: isla,
    kicker: "WhatsApp · " + isla,
    title: "Asistente de WhatsApp para negocios en " + isla,
    description:
      "Un asistente contesta y reserva por WhatsApp en " +
      isla +
      ", también de noche y en otros idiomas. 300 € de montaje y 30 € al mes, sin permanencia.",
    h1: "En " + isla + ", el cliente escribe cuando tú ya has cerrado",
    entradilla,
    cuerpo,
    chat,
    hace,
    no: [
      "No inventa precios, stock, diagnósticos ni si una actividad sale. Usa lo que tú le has dado y, si no lo tiene, toma el recado."
    ],
    extra: munis(isla),
    faqs: extraFaqs.concat([
      {
        q: "¿El precio es el mismo en " + isla + "?",
        a: "Sí. 300 € de montaje y 30 € al mes, sin permanencia, estés en la isla que estés."
      },
      {
        q: "¿Tengo que tener página web?",
        a: "No. El asistente puede ir solo en tu WhatsApp."
      }
    ]),
    links: [
      L("../radar/", "Radar IA Canario"),
      L("../servicios.html", "Precio del asistente"),
      L("../index.html", "Verlo reservar a las 23:47")
    ]
  };
}

paginas.push(
  islaPagina(
    "Tenerife",
    "asistente-whatsapp-tenerife",
    "Dos aeropuertos, el puerto de Santa Cruz y un sur que no duerme a la misma hora que el norte. El asistente no usa un horario único de Tenerife: usa el tuyo.",
    "<p>En el sur (Adeje, Arona, Guía de Isora, San Miguel, Granadilla) el mensaje de las 23:47 suele ser de quien acaba de aterrizar o de volver de la playa, muchas veces en inglés, alemán, francés, italiano, neerlandés, sueco o noruego. Quiere una mesa, una cita, un coche o la llave. Si contestas a la mañana, ya buscó otra opción.</p><p>En Santa Cruz y La Laguna el ritmo es de ciudad: se escribe al salir de trabajar. En Puerto de la Cruz y La Orotava se mezcla el turismo con el vecino. El mismo asistente vale, con el texto de tu municipio, no con el de un hotel de la otra costa.</p><p>Los cruceros cambian un mediodía en la capital. Un mensaje que pida número de personas y hora evita el teléfono en pleno servicio.</p>",
    [
      "Hi, we just landed in the south. Can we get a table tomorrow or a visit in the morning?",
      "Hi. We are closed now. I can note tomorrow morning: what do you need, for how many, and what name? I will confirm with the business opening hours of this town, not a generic Tenerife schedule.",
      "Table for 2. Name: Laura.",
      "Noted: tomorrow, 2, Laura. You will get the exact time in the morning."
    ],
    [
      "Contestar de noche en el sur, en el idioma del mensaje.",
      "Usar el horario real de tu municipio, norte o sur.",
      "Dejar la reserva o la cita apuntada, no solo un «estamos cerrados».",
      "Servir también a mediodía si un grupo baja de un barco y tú estás ocupado."
    ],
    [
      {
        q: "¿Cubre La Gomera si mi empresa sale de Los Cristianos?",
        a: "Si tu negocio está en Tenerife y el cliente viene en el ferry, el asistente puede anotar esa llegada. Hay una página aparte de La Gomera por si el negocio está al otro lado."
      }
    ]
  )
);

paginas.push(
  islaPagina(
    "Gran Canaria",
    "asistente-whatsapp-gran-canaria",
    "Las Palmas no escribe como el sur. En la ciudad, el mensaje sale de la oficina. En San Bartolomé de Tirajana o Mogán, sale de la playa o del hotel, a menudo en otro idioma.",
    "<p>Un negocio en la capital o en Telde pierde citas a última hora de la tarde, cuando la gente sale de trabajar y la oficina ya cerró. Un negocio en el sur pierde la reserva de la cena y la llegada del vuelo a Gando cuando ya no hay nadie en recepción.</p><p>El asistente pregunta lo justo para dejarlo apuntado y usa tu horario. No le habla a un vecino de Schamann como si estuviera de vacaciones, ni a un huésped de Meloneras como si conociera la calle.</p><p>El puerto también mete grupos a mediodía. Si estás atendiendo, el WhatsApp puede tomar el número de personas sin que sueltes lo que tienes entre manos.</p>",
    [
      "Buenas, salgo ahora del trabajo. ¿Tenéis hueco mañana a última hora?",
      "Buenas. Ya hemos cerrado. Puedo anotar mañana a última hora. ¿Qué necesitas, a qué nombre?",
      "Una cita. Nombre: Marta León.",
      "Anotado: mañana a última hora, Marta León. Al abrir te confirmo la hora exacta."
    ],
    [
      "Coger el mensaje de después de la oficina en la ciudad.",
      "Coger el de después de la playa en el sur, también en inglés, alemán, francés, italiano, neerlandés, sueco o noruego.",
      "No usar el mismo texto para Las Palmas y para Mogán si tu negocio es solo de un sitio.",
      "Dejar grupos anotados cuando no puedes descolgar."
    ],
    [
      {
        q: "¿Hay una página solo de clínicas o de restaurantes?",
        a: "Sí: clínicas en Gran Canaria y restaurantes en Canarias. El precio del asistente es el mismo."
      }
    ]
  )
);

paginas.push(
  islaPagina(
    "Lanzarote",
    "asistente-whatsapp-lanzarote",
    "Quien escribe desde Lanzarote, o de camino a Lanzarote, está de viaje. Si esa noche no queda la reserva hecha, al día siguiente puede estar en otra punta de la isla.",
    "<p>Arrecife no es Playa Blanca, y Famara no es Puerto del Carmen. El asistente tiene que decir tu sitio y tu hora, sobre todo si la recogida es en el aeropuerto y el vuelo entra tarde.</p><p>El idioma del mensaje puede ser inglés, alemán, francés, italiano, neerlandés, sueco o noruego. Una respuesta que solo saluda no reserva el coche, la casa, la mesa ni la excursión. Tiene que pedir nombre, fecha y personas.</p><p>Si tu negocio está en La Graciosa, el cliente además depende del barco de Órzola. Eso va en la página de La Graciosa: no es el mismo plazo que cruzar Lanzarote en coche.</p>",
    [
      "Hello, we land tonight. Can we pick up the car or the keys tomorrow at 9?",
      "Hello. We are closed. I can note tomorrow at 9: what is it for, and what name? The office confirms in the morning. I will not promise a car or a key tonight.",
      "Car, automatic if possible. Name: Klaus Berger.",
      "Noted: tomorrow 9:00, Klaus Berger, automatic requested. Confirmation in the morning."
    ],
    [
      "Anotar llegadas del aeropuerto fuera de tu horario.",
      "Pedir la reserva en el idioma del visitante.",
      "No hablar de La Graciosa como si fuera un barrio de Arrecife.",
      "Dejar extras (silla, hora, personas) por escrito."
    ],
    [
      {
        q: "¿Y los apartamentos?",
        a: "Hay una página específica de alquiler vacacional en Lanzarote, con el mismo precio."
      }
    ]
  )
);

paginas.push(
  islaPagina(
    "Fuerteventura",
    "asistente-whatsapp-fuerteventura",
    "Corralejo, El Cotillo, Costa Calma, Morro Jable: estancias largas, viento, y gente que organiza el día desde el apartamento, no desde una recepción.",
    "<p>El aeropuerto está en Puerto del Rosario y mucha gente llega tarde. El mensaje «aterrizamos a las diez, ¿se puede entrar?» es de noche. Si no queda anotado, al día siguiente discutes en la puerta.</p><p>Como se quedan semanas, preguntan lo mismo varias veces: horario, cómo llegar, si hace falta reservar con este viento. Las respuestas se escriben una vez, en su idioma.</p><p>No prometas calma ni una actividad si tú no la has confirmado. El asistente puede dejar la plaza pedida y decir que por la mañana se confirma.</p>",
    [
      "Is the restaurant or the activity on tomorrow? We are in Corralejo for three weeks.",
      "Hi. We are closed now. I can note tomorrow. How many people and what name? If it depends on the wind or the sea, the business confirms in the morning.",
      "Four people. Name: Emma.",
      "Noted: tomorrow, 4, Emma, Corralejo. You will get a yes or no when we open."
    ],
    [
      "Anotar llegadas tarde por Puerto del Rosario.",
      "Contestar las preguntas repetidas de una estancia larga.",
      "Separar Corralejo, la costa de Pájara y Puerto del Rosario si no es el mismo negocio.",
      "Dejar la confirmación del tiempo para la mañana."
    ],
    [
      {
        q: "¿Sirve igual en Betancuria que en La Oliva?",
        a: "El asistente usa el horario y la dirección que tú pongas. El municipio se elige en el radar; la página explica la isla, no un pueblo inventado."
      }
    ]
  )
);

paginas.push(
  islaPagina(
    "La Palma",
    "asistente-whatsapp-la-palma",
    "Quien viene a La Palma llega en ferry o en avión y escribe por el camino. La cobertura va y viene. Un mensaje corto reserva mejor que una llamada.",
    "<p>Santa Cruz de La Palma, Los Llanos, el aeropuerto y los pueblos del norte no son el mismo punto de encuentro. El asistente lo pregunta. No da por hecho la capital.</p><p>El turismo aquí es de caminar, de cielo y de mar, en grupos pequeños. Cada plaza pesa. Por eso no se promete un sendero ni una salida: se pide la reserva y tú confirmas por la mañana.</p><p>Quien vive en la isla también escribe al salir de trabajar, como en cualquier sitio. El asistente vale para los dos: el de siempre y el que acaba de atracar.</p>",
    [
      "Llegamos en el ferry esta tarde. ¿Hay plaza mañana para dos?",
      "Hola. Puedo dejar pedidas 2 plazas. ¿Desde dónde, Santa Cruz o Los Llanos, y a qué nombre? Mañana confirmo si se hace. Esta noche no te digo que el camino está abierto.",
      "Los Llanos. Marta.",
      "Pedido: mañana, 2, Los Llanos, Marta. Mañana, sí o no."
    ],
    [
      "Cerrar la petición en pocas líneas, por la cobertura del ferry.",
      "Preguntar el punto de la isla.",
      "No prometer salidas que dependen del tiempo o del camino.",
      "Atender también al cliente que vive aquí y escribe de noche."
    ],
    [
      {
        q: "¿Hay actividades aparte?",
        a: "Sí, en la página de actividades en La Palma. El asistente y el precio son los mismos."
      }
    ]
  )
);

paginas.push(
  islaPagina(
    "La Gomera",
    "asistente-whatsapp-la-gomera",
    "El ferry de Los Cristianos marca el día. Quien va a bordo escribe cuando tiene un rato de cobertura, no cuando tú estás libre en San Sebastián o en Valle Gran Rey.",
    "<p>Una reserva que se cierra en cuatro líneas —día, personas, nombre, desde qué muelle— sobrevive al corte de señal. Una llamada, no. Cuando vuelven a tener cobertura, al atracar, la plaza ya está pedida.</p><p>No es lo mismo recoger en San Sebastián que en Valle Gran Rey, Playa de Santiago o Hermigua. El mensaje lo pregunta. El cliente que no conoce la isla no va a adivinarlo.</p><p>Quien vive en la isla y escribe el domingo necesita lo mismo: una forma de dejar el recado aunque tú no abras.</p>",
    [
      "Estoy en el ferry. ¿Podéis guardarnos mesa o plaza para cuando atraquemos? Somos 3.",
      "Hola. Lo anoto: 3 personas al llegar el barco. ¿A qué nombre y en qué pueblo lo quieres, San Sebastián o Valle Gran Rey? Te confirmo al abrir. Si se corta la cobertura, la petición ya queda.",
      "Valle Gran Rey. Nombre: Luis.",
      "Anotado: 3, Luis, Valle Gran Rey, llegada en el ferry de hoy. Confirmación al abrir."
    ],
    [
      "Tomar la reserva en un mensaje que quepa entre dos cortes de cobertura.",
      "Preguntar el pueblo, no suponer San Sebastián.",
      "Dejar constancia de la hora del barco si te la dicen.",
      "Servir también al vecino que escribe en día cerrado."
    ],
    [
      {
        q: "¿Y si mi negocio está en Tenerife y el cliente viene a la Gomera?",
        a: "Si el negocio es tuyo en Tenerife, usa la página de Tenerife. Esta es para quien atiende en La Gomera."
      }
    ]
  )
);

paginas.push(
  islaPagina(
    "El Hierro",
    "asistente-whatsapp-el-hierro",
    "En El Hierro cada plaza pesa: la isla es pequeña, y quien llega lo hace en el barco o en el avión corto. Una reserva a medias se nota.",
    "<p>Valverde, La Frontera y El Pinar no son intercambiables. El punto de encuentro —el puerto, La Restinga, el pueblo— tiene que decirse. Quien no conoce la isla no sabe las distancias.</p><p>El asistente anota nombre, personas y día, y no promete una salida al mar ni una mesa que no has mirado. Por la mañana confirmas tú. De noche solo dejas la petición hecha, que ya es mucho cuando el mensaje entra con el negocio cerrado.</p><p>El cliente local escribe igual de noche. No todo es turismo. El texto tiene que poder reservar una cita normal, en español, sin tratar a todo el mundo como si acabara de bajar de un barco.</p>",
    [
      "Buenas, llegamos mañana en el barco. ¿Hay sitio para dos?",
      "Buenas. El negocio está cerrado. Dejo pedidos 2 sitios para mañana. ¿Nombre y en qué zona, Valverde, La Frontera o El Pinar? Por la mañana te confirmo. Esta noche no te aseguro la plaza.",
      "La Frontera. Nombre: Nora.",
      "Pedido: mañana, 2, Nora, La Frontera. Confirmación al abrir."
    ],
    [
      "Anotar llegadas en barco o avión con pocas líneas.",
      "Preguntar el municipio, que en El Hierro cambia el desplazamiento.",
      "No prometer plazas ni salidas de noche.",
      "Atender la cita del vecino, no solo al visitante."
    ],
    [
      {
        q: "¿Merece la pena en una isla pequeña?",
        a: "Si te escriben cuando estás cerrado o en el mar, sí. El precio no sube por ser menos gente: 300 € y 30 € al mes, y lo dejas cuando quieras."
      }
    ]
  )
);

paginas.push(
  islaPagina(
    "La Graciosa",
    "asistente-whatsapp-la-graciosa",
    "En La Graciosa el día lo marcan las salidas desde Órzola. Quien pregunta lo hace antes de subir al barco, porque luego hay pocas vueltas para arreglar un malentendido.",
    "<p>Caleta de Sebo no es un municipio: pertenece a Teguise, en Lanzarote. Aun así, atender allí no es atender en Costa Teguise. El cliente que va a cruzar necesita la respuesta antes del muelle, no cuando ya está en la isla sin cobertura fácil para rehacer el plan.</p><p>El mensaje útil dice si mañana puedes, a qué hora y a qué nombre, y cómo es de verdad llegar andando o en el taxi de la isla si tú lo has explicado. No prometas un coche de alquiler ni un horario de barco que no hayas escrito: las salidas cambian y el asistente no las adivina.</p><p>Si tu empresa está en Órzola y el servicio es cruzar o recoger al otro lado, dilo en el texto. El cliente tiene que saber en qué muelle empieza la cosa.</p>",
    [
      "Estoy en Órzola y sale un barco pronto. ¿Tenéis mesa o alojamiento esta noche en Caleta?",
      "Hola. Puedo anotar la petición para Caleta de Sebo: qué necesitas, para cuántos y a qué nombre. No te confirmo la plaza hasta que el negocio lo vea, y no te digo la hora del siguiente barco si no la tengo escrita.",
      "Dos personas. Alojamiento. Nombre: Eva.",
      "Anotado: Eva, 2, alojamiento en Caleta esta noche, sales desde Órzola. Te confirman en cuanto lo vean. Si pierdes ese barco, responde aquí."
    ],
    [
      "Contestar antes de que el cliente suba al barco.",
      "No tratar La Graciosa como un barrio de Costa Teguise.",
      "Pedir nombre y número, en pocas líneas.",
      "No inventar horarios de línea ni disponibilidad."
    ],
    [
      {
        q: "¿En el radar aparece La Graciosa?",
        a: "Sí, aparte, con la nota de que el municipio es Teguise. Así la estimación usa la isla de verdad y no un pueblo de Lanzarote al azar."
      }
    ]
  )
);

const slugs = new Set();
paginas.forEach((p) => {
  if (slugs.has(p.slug)) throw new Error("duplicado " + p.slug);
  slugs.add(p.slug);
  const dir = path.join(ROOT, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), render(p), "utf8");
});

const fijas = [
  "",
  "servicios.html",
  "demo.html",
  "ejemplos.html",
  "contacto.html",
  "radar/",
  "aviso-legal.html",
  "privacidad.html"
];
const urls = fijas
  .map((u) => BASE + "/" + u)
  .concat([...slugs].sort().map((s) => BASE + "/" + s + "/"));
const hoy = "2026-12-07";
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls
    .map((loc) => "  <url><loc>" + loc + "</loc><lastmod>" + hoy + "</lastmod></url>")
    .join("\n") +
  "\n</urlset>\n";
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");
fs.writeFileSync(
  path.join(ROOT, "robots.txt"),
  "User-agent: *\nAllow: /\n\nSitemap: " + BASE + "/sitemap.xml\n",
  "utf8"
);
console.log("paginas", paginas.length, "urls", urls.length);
