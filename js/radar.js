(function (root) {
  "use strict";

  var ISLAS = [
    { nombre: "Tenerife", municipios: ["Adeje","Arafo","Arico","Arona","Buenavista del Norte","Candelaria","Fasnia","Garachico","Granadilla de Abona","Guía de Isora","Güímar","Icod de los Vinos","La Guancha","La Matanza de Acentejo","La Orotava","La Victoria de Acentejo","Los Realejos","Los Silos","Puerto de la Cruz","San Cristóbal de La Laguna","San Juan de la Rambla","San Miguel de Abona","Santa Cruz de Tenerife","Santa Úrsula","Santiago del Teide","El Rosario","El Sauzal","El Tanque","Tacoronte","Tegueste","Vilaflor de Chasna"] },
    { nombre: "Gran Canaria", municipios: ["Agaete","Agüimes","Artenara","Arucas","Firgas","Gáldar","Ingenio","La Aldea de San Nicolás","Las Palmas de Gran Canaria","Mogán","Moya","San Bartolomé de Tirajana","Santa Brígida","Santa Lucía de Tirajana","Santa María de Guía","Tejeda","Telde","Teror","Valleseco","Valsequillo de Gran Canaria","Vega de San Mateo"] },
    { nombre: "Lanzarote", municipios: ["Arrecife","Haría","San Bartolomé","Teguise","Tías","Tinajo","Yaiza"] },
    { nombre: "Fuerteventura", municipios: ["Antigua","Betancuria","La Oliva","Pájara","Puerto del Rosario","Tuineje"] },
    { nombre: "La Palma", municipios: ["Barlovento","Breña Alta","Breña Baja","El Paso","Fuencaliente de La Palma","Garafía","Los Llanos de Aridane","Puntagorda","Puntallana","San Andrés y Sauces","Santa Cruz de La Palma","Tazacorte","Tijarafe","Villa de Mazo"] },
    { nombre: "La Gomera", municipios: ["Agulo","Alajeró","Hermigua","San Sebastián de La Gomera","Valle Gran Rey","Vallehermoso"] },
    { nombre: "El Hierro", municipios: ["El Pinar de El Hierro","La Frontera","Valverde"] },
    { nombre: "La Graciosa", municipios: ["Caleta de Sebo (La Graciosa)"], aparte: true }
  ];

  var SECTORES = {
    restaurante: "Restaurante o bar",
    clinica: "Clínica o consulta",
    optica: "Óptica",
    peluqueria: "Peluquería, barbería o salón",
    apartamento: "Apartamento o casa de alquiler",
    coches: "Alquiler de coches",
    taller: "Taller",
    farmacia: "Farmacia",
    aventura: "Actividades y aventura",
    inmobiliaria: "Inmobiliaria",
    despacho: "Despacho profesional",
    gimnasio: "Gimnasio",
    tienda: "Tienda",
    otro: "Otro negocio"
  };

  var DIAS = {
    lv: { n: 5, etiqueta: "de lunes a viernes" },
    ls: { n: 6, etiqueta: "de lunes a sábado" },
    todos: { n: 7, etiqueta: "todos los días" },
    finde: { n: 2, etiqueta: "sábado y domingo" }
  };

  var SUR_TF = ["Adeje","Arona","Granadilla de Abona","San Miguel de Abona","Guía de Isora","Santiago del Teide","Vilaflor de Chasna"];
  var SUR_GC = ["San Bartolomé de Tirajana","Mogán","Santa Lucía de Tirajana"];
  var LIMITES = {
    clinica: "El asistente no diagnostica ni dice qué tratamiento seguir. Si el mensaje habla de un dolor fuerte, de ahogo o de algo que no puede esperar, la respuesta tiene que ser fija: urgencias o 112, no una cita para otro día.",
    farmacia: "El asistente no recomienda medicamentos ni cambia lo que ha dicho un médico. Vale para el horario, los encargos y los recados.",
    despacho: "El asistente no da consejo jurídico ni fiscal. Vale para coger la primera cita y dejar el motivo en una frase.",
    aventura: "El asistente no promete que la salida se haga si el mar, el viento o la pista no acompañan. Deja la reserva pedida y dice que la empresa confirma.",
    gimnasio: "El asistente no manda entrenamientos ni dietas. Informa de horarios, clases, prueba y cuotas.",
    inmobiliaria: "El asistente no cierra una operación ni inventa datos de un inmueble. Solo cuenta lo que tú le has dado y pide la visita."
  };

  function contarMunicipios() {
    var n = 0;
    ISLAS.forEach(function (isla) {
      if (!isla.aparte) n += isla.municipios.length;
    });
    return n;
  }

  function islaDe(municipio) {
    for (var i = 0; i < ISLAS.length; i++) {
      if (ISLAS[i].municipios.indexOf(municipio) !== -1) return ISLAS[i].nombre;
    }
    return "";
  }

  function r1(n) { return Math.round(n * 10) / 10; }
  function agrupar(entero) {
    var s = String(entero);
    var out = "";
    while (s.length > 3) {
      out = "." + s.slice(-3) + out;
      s = s.slice(0, -3);
    }
    return s + out;
  }
  function aMinutos(valor) {
    var partes = String(valor || "").split(":");
    var h = Number(partes[0]);
    var m = Number(partes[1] || 0);
    if (!isFinite(h) || !isFinite(m) || h < 0 || h > 24 || m < 0 || m > 59) return NaN;
    return h * 60 + m;
  }
  function horasJornada(apertura, cierre) {
    var a = aMinutos(apertura);
    var c = aMinutos(cierre);
    if (!isFinite(a) || !isFinite(c)) return NaN;
    if (a === c) return 24;
    if (c > a) return (c - a) / 60;
    return (24 * 60 - a + c) / 60;
  }
  function fmt1(n) {
    if (!isFinite(n)) return "—";
    var neg = n < 0;
    var texto = (Math.round(Math.abs(n) * 10) / 10).toFixed(1);
    var partes = texto.split(".");
    return (neg ? "−" : "") + agrupar(partes[0]) + "," + partes[1];
  }
  function fmtE(n) {
    if (!isFinite(n)) return "—";
    var neg = n < 0;
    return (neg ? "−" : "") + agrupar(String(Math.abs(Math.round(n)))) + " €";
  }
  function num(valor) {
    if (typeof valor === "number") return valor;
    var s = String(valor == null ? "" : valor).trim().replace(/\s/g, "");
    if (!s) return NaN;
    if (s.indexOf(",") >= 0 && s.indexOf(".") >= 0) s = s.replace(/\./g, "").replace(",", ".");
    else if (s.indexOf(",") >= 0) s = s.replace(",", ".");
    return Number(s);
  }

  function calcular(datos) {
    var sector = datos.sector;
    var municipio = datos.municipio;
    var isla = datos.isla || islaDe(municipio);
    var mensajesDia = num(datos.mensajesDia);
    var horasRaw = horasJornada(datos.apertura, datos.cierre);
    var dias = DIAS[datos.dias];
    var reservas = datos.reservas;
    var extranjeros = num(datos.extranjeros);
    var valor = num(datos.valor);
    var minutos = num(datos.minutos);
    var tasa = num(datos.tasa);
    if (!SECTORES[sector]) return { ok: false, error: "Elige un sector." };
    if (!isla) return { ok: false, error: "Elige un municipio." };
    if (!dias) return { ok: false, error: "Elige qué días abres." };
    if (reservas !== "si" && reservas !== "no" && reservas !== "aveces") return { ok: false, error: "Di si coges citas o reservas." };
    if (!isFinite(mensajesDia) || mensajesDia < 0 || mensajesDia > 10000) return { ok: false, error: "Revisa los mensajes al día." };
    if (!isFinite(horasRaw) || horasRaw <= 0 || horasRaw > 24) return { ok: false, error: "Revisa el horario." };
    if (!isFinite(extranjeros) || extranjeros < 0 || extranjeros > 100) return { ok: false, error: "El porcentaje de clientes de fuera va de 0 a 100." };
    if (!isFinite(valor) || valor < 0 || valor > 1000000) return { ok: false, error: "Revisa el valor de un cliente. Es el tuyo, el que tú cobras." };
    if (!isFinite(minutos) || minutos < 0 || minutos > 240) return { ok: false, error: "Revisa los minutos que te lleva responder." };
    if (!isFinite(tasa) || tasa < 0 || tasa > 100) tasa = 20;

    var abierto24 = horasRaw === 24;
    var horasAbiertas = r1(horasRaw);
    var horasCerradas = r1(24 - horasAbiertas);
    var diasAbiertosMes = r1(dias.n * 30 / 7);
    var diasCerradosMes = r1((7 - dias.n) * 30 / 7);
    var mensajesMes = r1(mensajesDia * diasAbiertosMes);
    var mensajesFuera = r1(mensajesMes * (horasCerradas / 24));
    var esperaMedia = r1(horasCerradas / 2);
    var horasEspera = r1(mensajesFuera * esperaMedia);
    var mensajesCerrado = r1(mensajesDia * diasCerradosMes);
    var enRiesgo = r1(mensajesFuera + mensajesCerrado);
    var mensajesIdioma = r1(mensajesMes * extranjeros / 100);
    var mensajesIdiomaFuera = r1(mensajesFuera * extranjeros / 100);
    var clientes = r1(enRiesgo * tasa / 100);
    var euros = Math.round(clientes * valor);
    var horasTrabajo = r1(enRiesgo * minutos / 60);
    var dentro = r1(Math.max(0, mensajesMes - mensajesFuera));
    var donde = municipio + " (" + isla + ")";
    var reservaPalabra = reservas === "no" ? "cliente que no vuelve" : "reserva o cliente que no vuelve";

    var base = {
      ok: true,
      sector: sector,
      sectorNombre: SECTORES[sector],
      municipio: municipio,
      isla: isla,
      donde: donde,
      reservas: reservas,
      extranjeros: extranjeros,
      mensajesDia: mensajesDia,
      minutos: minutos,
      tasa: tasa,
      valor: valor,
      abierto24: abierto24,
      horasAbiertas: horasAbiertas,
      horasCerradas: horasCerradas,
      diasAbiertosMes: diasAbiertosMes,
      diasCerradosMes: diasCerradosMes,
      etiquetaDias: dias.etiqueta,
      mensajesMes: mensajesMes,
      mensajesFuera: mensajesFuera,
      esperaMedia: esperaMedia,
      horasEspera: horasEspera,
      mensajesCerrado: mensajesCerrado,
      enRiesgo: enRiesgo,
      mensajesIdioma: mensajesIdioma,
      mensajesIdiomaFuera: mensajesIdiomaFuera,
      clientes: clientes,
      euros: euros,
      horasTrabajo: horasTrabajo,
      dentro: dentro,
      reservaPalabra: reservaPalabra
    };
    base.lineas = lineasFormula(base, datos);
    base.momentos = momentos(base);
    base.ideas = construirIdeas(base);
    base.plan = construirPlan(base);
    return base;
  }

  function lineasFormula(c, datos) {
    var L = [];
    L.push({ t: "Mensajes en un día de apertura: " + fmt1(c.mensajesDia) + "." });
    L.push({ t: "Días de apertura al mes: " + (DIAS[datos.dias].n) + " × 30 / 7 = " + fmt1(c.diasAbiertosMes) + ". Usamos un mes de 30 días." });
    L.push({ t: "Mensajes al mes en días de apertura: " + fmt1(c.mensajesDia) + " × " + fmt1(c.diasAbiertosMes) + " = " + fmt1(c.mensajesMes) + "." });
    L.push({
      t: "Horas abierto: " + fmt1(c.horasAbiertas) + ". Horas cerrado ese día: " + fmt1(c.horasCerradas) + ".",
      s: c.abierto24 ? "Has puesto la misma hora de apertura y de cierre. Lo cuento como abierto 24 horas. Si no es tu caso, sepáralas." : "Si partes la jornada (mañana y tarde), el cálculo usa desde la primera hora hasta la última. El descanso del mediodía cuenta como abierto."
    });
    L.push({
      t: "Mensajes fuera de hora al mes: " + fmt1(c.mensajesMes) + " × (" + fmt1(c.horasCerradas) + " / 24) = " + fmt1(c.mensajesFuera) + ".",
      s: "Supuesto: en un día de apertura, los mensajes se reparten por igual a lo largo de las 24 horas. Si en tu negocio llegan más de noche, la cifra real es mayor. Si llegan casi todos en tu horario, es menor."
    });
    L.push({
      t: "Espera media de cada uno de esos mensajes: " + fmt1(c.horasCerradas) + " / 2 = " + fmt1(c.esperaMedia) + " h. Horas de espera al mes: " + fmt1(c.mensajesFuera) + " × " + fmt1(c.esperaMedia) + " = " + fmt1(c.horasEspera) + " h.",
      s: "Es la espera del cliente hasta que abres, no horas de trabajo tuyas. Solo en los días que sí abres."
    });
    L.push({
      t: "Días cerrados al mes: " + fmt1(c.diasCerradosMes) + ". Mensajes en esos días: " + fmt1(c.mensajesDia) + " × " + fmt1(c.diasCerradosMes) + " = " + fmt1(c.mensajesCerrado) + ".",
      s: "Supuesto: un día cerrado te escribiría tanta gente como un día de apertura. Si el domingo es más flojo, la cifra real es menor."
    });
    L.push({ t: "Mensajes en riesgo (fuera de hora + días cerrados, sin contarlos dos veces): " + fmt1(c.mensajesFuera) + " + " + fmt1(c.mensajesCerrado) + " = " + fmt1(c.enRiesgo) + "." });
    L.push({
      t: "Mensajes que pueden llegar en otro idioma: " + fmt1(c.mensajesMes) + " × " + fmt1(c.extranjeros) + " % = " + fmt1(c.mensajesIdioma) + " al mes. De ellos, " + fmt1(c.mensajesIdiomaFuera) + " caen además fuera de hora.",
      s: "El porcentaje es el que tú has marcado, no una media de Canarias. Estos mensajes no se suman otra vez al dinero: los de fuera de hora ya están dentro del riesgo."
    });
    L.push({
      t: "Tasa que has marcado (quién no vuelve): " + fmt1(c.tasa) + " %. Clientes de ese escenario: " + fmt1(c.enRiesgo) + " × " + fmt1(c.tasa / 100) + " = " + fmt1(c.clientes) + ".",
      s: "Esta tasa la mueves tú. No es un dato del sector ni una estadística."
    });
    L.push({ t: "Euros al mes de ese escenario: " + fmt1(c.clientes) + " × " + fmtE(c.valor) + " = " + fmtE(c.euros) + ". El valor es el que tú has escrito." });
    L.push({ t: "Horas tuyas para ponerlos al día: " + fmt1(c.enRiesgo) + " × " + fmt1(c.minutos) + " min / 60 = " + fmt1(c.horasTrabajo) + " h al mes." });
    L.push({ t: "Temporada: el cálculo usa el día normal que has descrito. Si en agosto recibes el doble, el resultado se acerca al doble. Si en un mes flojo recibes la mitad, se acerca a la mitad. No lo adivinamos." });
    return L;
  }

  function textoIsla(c) {
    var extra = c.mensajesFuera > 0
      ? " En tu cálculo, los mensajes fuera de hora son " + fmt1(c.mensajesFuera) + " al mes."
      : " Con el horario que has puesto, el cálculo no marca un hueco de noche.";
    if (c.isla === "La Gomera") {
      return "En " + c.donde + " el ferry con Los Cristianos marca las llegadas. Quien va a bordo escribe cuando tiene cobertura, no cuando tú estás libre." + extra + " Un mensaje que deje la reserva hecha aguanta mejor el corte de señal que una llamada a medias.";
    }
    if (c.isla === "El Hierro") {
      return "En " + c.donde + " el día depende del barco y del avión corto, y cada reserva pesa porque la isla es pequeña." + extra + " Conviene que el mensaje de cierre pida plaza, hora y nombre, y que no prometa nada que tú no hayas confirmado.";
    }
    if (c.isla === "La Palma") {
      return "En " + c.donde + " se mezcla quien vive en la isla con quien viene a caminar o a mirar el cielo, y el enlace con Tenerife es el ferry o el avión." + extra + " Quien escribe desde el puerto o al aterrizar no siempre puede esperar a que abras.";
    }
    if (c.isla === "La Graciosa") {
      return "En La Graciosa el día lo marcan las salidas del barco desde Órzola. Caleta de Sebo no es un municipio aparte: pertenece a Teguise." + extra + " Quien pregunta antes de subir al barco necesita la respuesta en ese momento, porque luego hay pocas vueltas para arreglarlo.";
    }
    if (c.isla === "Lanzarote") {
      return "En " + c.donde + " gran parte de quien escribe está de viaje y no vuelve mañana a «pasar luego»." + extra + " Si no contestas esa noche, al día siguiente puede estar ya en otra punta de la isla o de camino al aeropuerto.";
    }
    if (c.isla === "Fuerteventura") {
      return "En " + c.donde + " hay estancias largas, viento y mucha gente que organiza el día desde el apartamento, no desde la recepción de un hotel." + extra + " Las mismas preguntas (hora, plaza, cómo llegar) se repiten en el idioma del huésped.";
    }
    if (c.isla === "Gran Canaria") {
      if (SUR_GC.indexOf(c.municipio) !== -1) {
        return "En " + c.donde + ", en el sur, el ritmo es de vacaciones: playa, cena tarde y mensaje cuando tú ya has cerrado." + extra;
      }
      if (c.municipio === "Las Palmas de Gran Canaria" || c.municipio === "Telde") {
        return "En " + c.donde + " el ritmo es de ciudad y de puerto, además del turismo. Quien sale de trabajar escribe cuando tu mostrador ya bajó." + extra;
      }
      return "Gran Canaria junta una ciudad grande y un sur turístico. En " + c.donde + " el asistente tiene que hablar con TU horario, no con el de la otra costa." + extra;
    }
    if (SUR_TF.indexOf(c.municipio) !== -1) {
      return "En " + c.donde + ", sur de Tenerife, pesan el aeropuerto del sur, el hotel y el idioma del visitante." + extra + " La reserva de las 23:47 es de alguien que acaba de aterrizar o de volver de la playa.";
    }
    if (c.municipio === "Santa Cruz de Tenerife") {
      return "En Santa Cruz se cruzan la oficina, el puerto y los cruceros. No es el mismo ritmo que Adeje." + extra + " El mensaje de después de las siete es de quien ya salió de trabajar.";
    }
    if (c.municipio === "Puerto de la Cruz" || c.municipio === "La Orotava" || c.municipio === "Los Realejos") {
      return "En " + c.donde + " se mezcla el turismo del norte con el vecino de siempre." + extra + " El asistente tiene que poder reservar en los dos tonos, sin tratar a todo el mundo como si estuviera de vacaciones.";
    }
    return "En " + c.donde + " el hueco no es «el turismo» en abstracto: es tu hora de cierre y el idioma de quien te escribe." + extra;
  }

  function momentos(c) {
    var lista = [];
    var cosa = c.reservas === "no" ? "ese mensaje" : "esa reserva";
    lista.push({
      titulo: "Tu radiografía",
      dato: fmtE(c.euros) + " / mes",
      texto: "Estimación para " + c.sectorNombre.toLowerCase() + " en " + c.donde + ", " + c.etiquetaDias + ". Sale solo de lo que has contestado y de los supuestos de la fórmula. No es una estadística de tu sector ni un dato oficial."
    });
    if (c.mensajesFuera > 0) {
      lista.push({
        titulo: "Cuando ya has cerrado",
        dato: fmt1(c.mensajesFuera) + " mensajes",
        texto: "Al mes, con el supuesto de reparto uniforme. Cada uno espera de media " + fmt1(c.esperaMedia) + " h hasta que abres (" + fmt1(c.horasEspera) + " h de espera sumadas). Si coges reservas, " + cosa + " se queda en el aire hasta el día siguiente."
      });
    } else {
      lista.push({
        titulo: "Horario cubierto",
        dato: fmt1(c.horasAbiertas) + " h abierto",
        texto: "Con lo que has puesto, casi no hay hueco de noche en los días de apertura. El cálculo no inventa uno. El asistente aun así sirve cuando estás ocupado con otra persona: eso no me lo has dado y no lo cuento."
      });
    }
    if (c.extranjeros > 0) {
      lista.push({
        titulo: "Otro idioma",
        dato: fmt1(c.mensajesIdioma) + " al mes",
        texto: "Es el " + fmt1(c.extranjeros) + " % que has marcado, aplicado a los mensajes de los días de apertura. No significa que los pierdas todos: significa que pueden llegar en otro idioma. " + fmt1(c.mensajesIdiomaFuera) + " de ellos caen además fuera de hora. Si nadie contesta en ese idioma, se quedan sin respuesta útil."
      });
    } else {
      lista.push({
        titulo: "Idioma",
        dato: "0 %",
        texto: "Has marcado que casi nadie es de fuera. El cálculo no añade un hueco de idioma. Si en realidad sí te escriben en inglés, alemán, francés, italiano, neerlandés, sueco o noruego, mueve el porcentaje: cambiará la radiografía."
      });
    }
    if (c.mensajesCerrado > 0) {
      lista.push({
        titulo: "El día que no abres",
        dato: fmt1(c.mensajesCerrado) + " mensajes",
        texto: "Abres " + c.etiquetaDias + ". En los días cerrados el supuesto es el mismo volumen que un día normal. Si ese día nadie puede " + (c.reservas === "no" ? "contestar" : "dejar la reserva hecha") + ", esos mensajes esperan al siguiente día de apertura."
      });
    }
    if (c.reservas === "si") {
      lista.push({
        titulo: "Reservas",
        dato: "Sí coges",
        texto: "Cada mensaje en riesgo es una reserva que podría quedarse apuntada sin que tú estés. En el escenario que has marcado (" + fmt1(c.tasa) + " % no vuelve) son " + fmt1(c.clientes) + " al mes, a " + fmtE(c.valor) + " el que tú has dicho."
      });
    } else if (c.reservas === "aveces") {
      lista.push({
        titulo: "Reservas, a veces",
        dato: "Según el mensaje",
        texto: "No todo lo que te escriben es una cita. El euro del escenario mezcla recados y reservas. Si solo una parte se reserva, baja la tasa del deslizador hasta que se parezca a lo que tú ves."
      });
    } else {
      lista.push({
        titulo: "Sin reserva",
        dato: "Recados",
        texto: "Has dicho que no coges citas. El dinero del escenario no son reservas perdidas: son clientes que preguntan y, con la tasa que has marcado, no vuelven. Si tu oficio en realidad sí reserva y no lo tienes montado, cambia la respuesta y el texto se ajusta."
      });
    }
    lista.push({ titulo: "Tu isla", dato: c.isla, texto: textoIsla(c) });
    if (LIMITES[c.sector]) {
      lista.push({ titulo: "Límite claro", dato: "Qué no hace", texto: LIMITES[c.sector] });
    }
    lista.push({
      titulo: "Horas tuyas",
      dato: fmt1(c.horasTrabajo) + " h",
      texto: "Si cada mensaje en riesgo te lleva los " + fmt1(c.minutos) + " minutos que has puesto, ponerlos al día suma " + fmt1(c.horasTrabajo) + " horas al mes. Es tiempo tuyo, con tu cifra, no una media del gremio."
    });
    return lista;
  }

  function idea(dificultad, impacto, titulo, texto) {
    return { dificultad: dificultad, impacto: impacto, titulo: titulo, texto: texto };
  }

  function plantillas(sector, donde) {
    var P = {
      restaurante: [
        idea("Baja", "Alto", "La mesa de después de cerrar", "El mensaje «¿tenéis mesa mañana?» no puede quedarse en visto. En " + donde + " la respuesta de cierre anota hora, personas, interior o terraza y el nombre, y por la mañana la reserva ya está."),
        idea("Baja", "Medio", "Alergia y terraza en el primer mensaje", "La segunda pregunta de siempre cabe en la misma respuesta: cuántos sois, dentro o fuera, y si hay una alergia. Así no hace falta una llamada para una mesa de cuatro."),
        idea("Media", "Alto", "Quien escribe desde el hotel", "La respuesta va en el idioma del mensaje, con la hora ya propuesta, no solo un saludo. Quien está de vacaciones no llama al día siguiente: abre otro sitio."),
        idea("Media", "Alto", "El cumpleaños que cae en día cerrado", "Si ese día no abres, el mensaje tiene que poder dejar la fecha pedida para cuando sí abres, con el número de personas. Si no, el grupo reserva en otro comedor."),
        idea("Media", "Alto", "El teléfono en pleno servicio", "Cuando el comedor está lleno nadie coge la llamada. El mismo flujo de la noche sirve a las dos de la tarde: anotar la mesa sin salir de la sala.")
      ],
      clinica: [
        idea("Media", "Alto", "La cita de mañana se pide de noche", "En " + donde + " quien sale de trabajar escribe cuando la consulta ya cerró. La respuesta ofrece mañana o tarde y deja nombre y motivo en una frase, sin entrar en qué le pasa."),
        idea("Baja", "Alto", "Qué tiene que traer", "Tarjeta, informes, ayuno si tú lo has indicado. Una lista fija, la misma siempre. Eso no es un diagnóstico: es logística de la cita."),
        idea("Media", "Alto", "El turista que necesita un médico", "Pide cita en su idioma y dice desde qué hotel o municipio viene. La respuesta no valora la urgencia médica: si describe algo grave, remite a urgencias o al 112."),
        idea("Media", "Medio", "La cancelación que libera un hueco", "Si alguien anula por el mismo WhatsApp, te queda el aviso y puedes ofrecer esa hora al siguiente. Sin esto, el hueco se entera al día siguiente."),
        idea("Alta", "Alto", "Varias agendas, sin mezclarlas", "Médico, higiene, prueba, fisio: el mensaje pregunta cuál y no las amontona. En una consulta pequeña esto evita el doble hueco de las mañanas.")
      ],
      optica: [
        idea("Baja", "Alto", "La patilla rota, a las once", "En " + donde + " alguien se queda sin gafas de noche y quiere saber si mañana puede pasar. La respuesta da una hora de taller, no un «llámanos mañana»."),
        idea("Baja", "Alto", "Revisión con hora puesta", "Graduación o revisión: día, hora y nombre. Quien está de paso en la isla no puede volver «un día de estos»."),
        idea("Media", "Alto", "El viajero sin gafas de repuesto", "En su idioma, y la pregunta de si es un arreglo, una reposición o una graduación. Son tres trabajos distintos y el mensaje ya los separa."),
        idea("Media", "Medio", "El encargo está listo", "Cuando las gafas llegan, un aviso por el mismo chat. Te ahorras la ronda de llamadas a quien no coge el teléfono."),
        idea("Baja", "Medio", "«¿Tenéis esta montura?»", "Si no lo sabes de memoria, el asistente no dice que sí. Toma modelo y teléfono y te deja el recado. Inventar stock es peor que tardar un rato.")
      ],
      peluqueria: [
        idea("Baja", "Alto", "El sábado se llena entre semana", "En " + donde + " el hueco del sábado por la mañana se pide el jueves a las diez de la noche. Corte, color o las dos cosas, con nombre, queda apuntado."),
        idea("Baja", "Alto", "El servicio, no solo el nombre", "Corte, color, mechas, barba. Si el mensaje no lo pregunta, el sábado descubres que eran dos horas y no media. La pregunta va en la primera respuesta."),
        idea("Media", "Alto", "La silla que se queda vacía", "Una cancelación por WhatsApp te avisa a tiempo de ofrecer el hueco. Un recordatorio el día antes baja las que ni avisan."),
        idea("Media", "Medio", "Quien está de vacaciones y quiere un corte", "Una respuesta en su idioma con tus precios de los servicios que tú hayas escrito. Sin lista de precios inventada: solo la tuya."),
        idea("Baja", "Medio", "El mismo criterio siempre", "Duración y señal, si la pides, dichas igual a todo el mundo. Así no depende de quién coja el móvil ese día.")
      ],
      apartamento: [
        idea("Alta", "Alto", "El vuelo de las 22:10", "En " + donde + " la llegada tarde es normal. El asistente anota fechas, personas y hora de aterrizaje o de ferry, y dice que la forma de entrar la confirmas tú. No promete una recepción que no tienes."),
        idea("Baja", "Alto", "Las mismas cinco preguntas", "Wifi, parking, cómo llegar, a qué hora se entra y dónde están las llaves. Escritas una vez, en el idioma de quien reserva, para no contestarlas a mano cada noche."),
        idea("Media", "Alto", "Fechas cerradas por escrito", "Día de entrada, día de salida y número de personas, antes de dar nada por libre. Si el calendario lo llevas tú, el asistente pide los datos y tú confirmas la disponibilidad."),
        idea("Media", "Alto", "El barco o el avión cambia la hora", "Si avisan de un retraso por el mismo chat, te queda el aviso. Mejor eso que una llegada a oscuras sin que nadie lo sepa."),
        idea("Baja", "Medio", "Normas antes del portal", "Ruido, basura, cuna, lo que tú quieras decir. Dicho antes de que estén en la puerta a medianoche.")
      ],
      coches: [
        idea("Alta", "Alto", "Recoger fuera del horario del mostrador", "En " + donde + " el vuelo no espera a tu horario. El asistente anota vuelo, hora, nombre y si quieren automático, y deja claro a qué hora puede entregarse de verdad."),
        idea("Media", "Alto", "Extras por escrito", "Silla, conductor adicional, seguro. Pedidos en el mensaje, no discutidos en la acera del aeropuerto con prisa."),
        idea("Media", "Alto", "El contrato, en su idioma", "Las condiciones que tú uses, en el idioma del cliente: español, inglés, alemán, francés, italiano, neerlandés, sueco o noruego. Si hace falta otro, se añade. No un resumen inventado: el que tú hayas aprobado."),
        idea("Media", "Alto", "La devolución tarde", "Si el vuelo de vuelta cambia, el mensaje deja la nueva hora anotada. Así el coche no figura como no devuelto cuando en realidad avisaron de noche."),
        idea("Baja", "Medio", "«¿Tenéis automático?»", "Respuesta con lo que haya en tu flota ese día, o recado si no estás seguro. Nunca un sí automático.")
      ],
      taller: [
        idea("Baja", "Alto", "«¿Está listo?» al salir de trabajar", "En " + donde + " el cliente pregunta cuando ya cerraste. La respuesta dice si puede pasar, en qué franja, y no inventa un presupuesto."),
        idea("Baja", "Alto", "Mañana a primera, con matrícula", "Síntoma, matrícula y si lo trae él o hace falta grúa. A las 8:30 el parte ya existe."),
        idea("Media", "Alto", "Presupuesto sin cifra inventada", "De noche se coge la cita para ver el coche. El precio lo das tú cuando lo has visto. El asistente no suelta un número."),
        idea("Baja", "Medio", "Grúa o lo acerca él", "La pregunta evita el malentendido de los dos esperando en sitios distintos."),
        idea("Media", "Alto", "Aviso de «ya puedes pasar»", "Cuando el coche está, un mensaje. Te ahorras localizar a quien no coge el teléfono a mediodía.")
      ],
      farmacia: [
        idea("Baja", "Alto", "Horario, no un consejo", "En " + donde + " la respuesta de cierre dice si mañana abres y a qué hora. No recomienda un medicamento ni dice qué tomar."),
        idea("Baja", "Alto", "El encargo, ¿ha llegado?", "Nombre y qué encargó. Si no lo sabes a esa hora, recado para la mañana, no un sí a ciegas."),
        idea("Media", "Medio", "El nombre comercial en otro idioma", "Quien está de viaje pide un producto por su nombre de fuera. El asistente anota el nombre y te lo deja; no cambia el producto por otro «parecido»."),
        idea("Media", "Alto", "Lo que no es de horario", "Si la pregunta es sanitaria, la respuesta es que lo vea el farmacéutico y, si es urgente, el servicio que corresponda. El chat no sustituye el mostrador."),
        idea("Baja", "Medio", "El domingo", "Dices si TÚ abres. No inventas qué otra farmacia está de guardia si no lo tienes escrito y comprobado.")
      ],
      aventura: [
        idea("Media", "Alto", "La salida de mañana se reserva de noche", "En " + donde + " quien llega por la tarde quiere saber si mañana hay plaza. El asistente pide fecha, personas y desde dónde salen, y dice que tú confirmas si el tiempo acompaña."),
        idea("Baja", "Alto", "Edades y punto de recogida", "Hotel, apartamento o puerto. Sin eso, a las ocho de la mañana falta alguien."),
        idea("Media", "Alto", "El idioma del grupo", "Una salida explicada en el idioma de quien reserva: qué incluir, qué llevar, a qué hora. Con tus textos, no con un resumen improvisado."),
        idea("Alta", "Alto", "Mar, viento, pista", "La reserva queda pedida. La confirmación es tuya cuando sabes si se sale. El asistente no dice «todo bien» a las once de la noche."),
        idea("Media", "Alto", "Quien escribe desde el ferry o el avión", "Un mensaje corto cierra la plaza mejor que una llamada con la cobertura a tirones.")
      ],
      inmobiliaria: [
        idea("Media", "Alto", "«Sigo interesado», a las diez", "En " + donde + " quien mira pisos de noche no espera al horario de oficina. La respuesta propone dos huecos de visita y pide nombre y teléfono."),
        idea("Baja", "Alto", "La visita, con hora", "Día, hora y dirección que tú hayas autorizado a dar. Nada de «ya te llamamos» si esa llamada no llega."),
        idea("Media", "Alto", "Quien busca desde fuera", "En su idioma, con la zona y el precio que tú hayas cargado. Si el dato no está, se pide la visita y no se inventa la superficie."),
        idea("Media", "Alto", "Lo que se puede decir", "Haz una lista corta de lo que el asistente puede contar de cada inmueble. Lo que no esté en la lista, recado. Así no se promete una plaza de garaje que no existe."),
        idea("Media", "Medio", "El propietario, el domingo", "Quien quiere vender o alquilar también escribe fuera de hora. Basta con zona, tipo y un teléfono para que le llames tú.")
      ],
      despacho: [
        idea("Media", "Alto", "La primera cita, fuera de oficina", "En " + donde + " el cliente escribe cuando sale de trabajar. La respuesta ofrece huecos y no entra en el fondo del asunto."),
        idea("Baja", "Alto", "El motivo, en una frase", "Sirve para preparar la reunión. No es un consejo. El mensaje lo dice tal cual, para que nadie lo confunda con una consulta hecha."),
        idea("Baja", "Medio", "Qué traer", "La lista que tú uses: escrituras, nóminas, lo que sea. La misma cada vez."),
        idea("Media", "Medio", "Quien no vive todo el año en la isla", "Si parte de tu clientela escribe en otro idioma, la cita se puede dejar pedida igual. El fondo lo hablas tú."),
        idea("Media", "Alto", "Que no se quede la sala vacía", "Recordatorio de la cita por el mismo medio. Quien olvidó la hora te deja el hueco libre a tiempo.")
      ],
      gimnasio: [
        idea("Baja", "Alto", "La prueba, al terminar la última clase", "En " + donde + " quien quiere probar escribe de noche. Día, hora y si es una clase o una visita. Mañana no tienes que reconstruir el mensaje."),
        idea("Baja", "Alto", "Cuota y horario, siempre iguales", "Los precios y las horas que tú hayas escrito, ni uno más. Si hay permanencia en tu gimnasio, se dice. En el asistente de Marcos, la cuota del asistente no tiene permanencia: no la mezcles con la de tu actividad."),
        idea("Media", "Alto", "«¿Hay clase mañana a las siete?»", "Respuesta con el cuadrante que tú mantengas. Si no está actualizado, recado, no un sí."),
        idea("Media", "Medio", "Baja o cambio de hora", "Se anota y te avisa. No da de baja solo si tú no lo has decidido así."),
        idea("Media", "Medio", "La semana del turista", "Quien está quince días no quiere el discurso del abono anual. Una respuesta corta: prueba, semana o el bono que tú ofrezcas.")
      ],
      tienda: [
        idea("Baja", "Alto", "La persiana ya está bajada", "En " + donde + " «¿abrís mañana?» y «¿tenéis esto?» llegan igual. Horario real, y si no sabes el stock, recado con el nombre del producto."),
        idea("Baja", "Medio", "Apartar con nombre", "Producto y nombre. Tú confirmas por la mañana si queda. El asistente no aparta de verdad si no está conectado a tu estantería: lo deja pedido."),
        idea("Baja", "Medio", "La semana que viene", "Festivos y horarios especiales, los que tú hayas escrito. Si no están, no se inventan."),
        idea("Media", "Medio", "Cliente de paso", "Una respuesta en su idioma con cómo llegar y a qué hora abres. Para una tienda en zona turística es la diferencia entre la visita y el «otro día»."),
        idea("Media", "Alto", "El sábado a tope", "El mismo recado sirve cuando la tienda está llena y no puedes descolgar. El mensaje espera; la llamada, no.")
      ],
      otro: [
        idea("Baja", "Alto", "La respuesta de cuando no estás", "En " + donde + " hace falta un texto fijo: estás cerrado, qué dato necesitas (nombre, día, qué quiere) y que mañana lo ves. Sin eso, el mensaje se enfría."),
        idea("Baja", "Alto", "Las diez preguntas de siempre", "Escríbelas una vez, con tus respuestas de verdad. El asistente repite esas, no se las inventa."),
        idea("Media", "Alto", "El idioma de quien no vive aquí", "Si te escriben en inglés, alemán, francés, italiano, neerlandés, sueco o noruego, aunque sea poco, esas diez respuestas también viven en ese idioma."),
        idea("Media", "Alto", "El día cerrado", "Una forma de dejar el asunto apuntado, aunque no abras. Si no, esperan a un lunes que a lo mejor ya no les vale."),
        idea("Baja", "Alto", "Una prueba de punta a punta", "Alguien escribe, queda anotado, tú lo ves al abrir. Si eso funciona una vez, el resto es afinado, no un salto de fe.")
      ]
    };
    return P[sector] || P.otro;
  }

  function ideaIsla(c) {
    if (c.isla === "La Gomera" || c.isla === "El Hierro" || c.isla === "La Palma" || c.isla === "La Graciosa") {
      return idea("Media", "Alto", "El mensaje que sobrevive al ferry", "En " + c.donde + " la cobertura se corta en el trayecto. Una reserva que se cierra en cuatro líneas (día, personas, nombre) llega mejor que una llamada. Cuando vuelve la señal, la plaza ya está pedida.");
    }
    if (c.isla === "Fuerteventura") {
      return idea("Media", "Alto", "Estancia larga, mismas preguntas", "En " + c.donde + " quien pasa semanas en la isla pregunta horarios, viento y cómo llegar más de una vez. Dejarlo escrito en su idioma evita contestar lo mismo cada anochecer.");
    }
    if (c.isla === "Lanzarote") {
      return idea("Media", "Alto", "No vuelven mañana al mostrador", "En " + c.donde + " el cliente está de paso. Si la noche se queda sin respuesta, al día siguiente puede haber cambiado de pueblo o de isla. La reserva tiene que quedar hecha en esa conversación.");
    }
    if (SUR_TF.indexOf(c.municipio) !== -1 || SUR_GC.indexOf(c.municipio) !== -1) {
      return idea("Media", "Alto", "Aeropuerto, playa y las 23:47", "En " + c.donde + " el día turístico termina tarde. El idioma del visitante no es un extra: es el del mensaje que entra cuando ya has cerrado. La respuesta tiene que poder reservar en ese idioma.");
    }
    if (c.isla === "Tenerife") {
      return idea("Media", "Alto", "Dos ritmos en la misma isla", "El sur, el norte y el área de Santa Cruz y La Laguna no cierran igual. En " + c.donde + " el asistente usa tu horario. No hace falta el texto de un hotel de la otra costa.");
    }
    return idea("Media", "Alto", "Tu municipio, no una media de la isla", "En " + c.donde + " la respuesta de cierre lleva tu hora real de apertura. Quien escribe de noche ve el siguiente hueco, no un horario genérico de Canarias.");
  }

  function ideaDinamica(c) {
    if (c.mensajesFuera >= c.mensajesCerrado && c.mensajesFuera > 0) {
      return idea("Baja", "Alto", "Primero, el fuera de hora", "Con tus números, lo más gordo son " + fmt1(c.mensajesFuera) + " mensajes al mes cuando ya has cerrado. La pieza es una respuesta fija: saludo, decir que estás cerrado y la pregunta justa para dejar " + (c.reservas === "no" ? "el recado" : "la reserva") + " apuntada. Pruébala tú en " + c.donde + " a la hora a la que sueles dejar el móvil.");
    }
    if (c.mensajesCerrado > 0) {
      return idea("Baja", "Alto", "Primero, el día que no abres", "Has marcado días cerrados y el cálculo pone ahí " + fmt1(c.mensajesCerrado) + " mensajes al mes, suponiendo el mismo volumen que un día normal. Aunque el domingo sea más flojo, quien escribe ese día necesita dejar " + (c.reservas === "no" ? "el recado" : "la cita pedida") + ".");
    }
    if (c.extranjeros >= 25) {
      return idea("Media", "Alto", "Primero, el idioma", "Abres muchas horas y aun así el " + fmt1(c.extranjeros) + " % que has marcado puede escribir en otro idioma. No hace falta traducirlo todo: las preguntas que de verdad te hacen, y una forma de cerrar en ese idioma.");
    }
    return idea("Baja", "Alto", "Primero, una prueba real", "Con lo que has puesto el horario no es el agujero grande. Haz igual la prueba: un mensaje, " + (c.reservas === "no" ? "un recado anotado" : "una reserva anotada") + ", y tú lo ves cuando puedes. En " + c.donde + " eso ya enseña si te encaja.");
  }

  function construirIdeas(c) {
    var base = plantillas(c.sector, c.donde).slice(0, 5);
    base.splice(2, 0, ideaIsla(c));
    return [ideaDinamica(c)].concat(base);
  }

  function construirPlan(c) {
    var cosa = c.reservas === "no" ? "el recado" : "la reserva";
    var semana2;
    var semana3;
    if (c.mensajesFuera >= c.mensajesCerrado && c.mensajesFuera > 0) {
      semana2 = {
        titulo: "Semana 2. Cubrir la noche",
        puntos: [
          "Escribe la respuesta de cuando estás cerrado: saludo, que ya no estás, y la pregunta para dejar " + cosa + " (día, hora, nombre).",
          "Mándatela tú mismo a la hora en la que sueles dejar de contestar. Si no se entiende, reescríbela más corta.",
          "Déjala en el WhatsApp o en la web, que es donde te escriben de verdad."
        ]
      };
      semana3 = c.extranjeros > 0
        ? { titulo: "Semana 3. El idioma que sí te llega", puntos: [
            "De los mensajes de la semana 1, mira en qué idioma venían. No hace falta cubrir diez: cubre el que haya salido.",
            "Traduce solo la respuesta de cierre y las cinco preguntas de siempre. Con tus palabras, no con un texto genérico.",
            "Prueba con un mensaje en ese idioma, de punta a punta, hasta dejar " + cosa + " anotado."
          ] }
        : { titulo: "Semana 3. El día cerrado", puntos: [
            "Si hay un día que no abres, la misma respuesta tiene que decir cuál es el siguiente día y cómo dejar " + cosa + " pedido.",
            "Si abres todos los días, usa esta semana para el rato en que estás ocupado: la misma respuesta, aunque sea por la tarde.",
            "Pide a alguien de confianza que te escriba sin avisarte, y mira si al día siguiente entiendes el recado."
          ] };
    } else if (c.mensajesCerrado > 0) {
      semana2 = {
        titulo: "Semana 2. El día que no abres",
        puntos: [
          "Escribe qué pasa el día cerrado: qué día vuelves y qué datos necesitas para dejar " + cosa + " pedido.",
          "No prometas una hora que no vas a poder cumplir. Promete que queda anotado y que lo confirmas al abrir.",
          "Pruébalo un día que no abras, con un mensaje tuyo."
        ]
      };
      semana3 = {
        titulo: "Semana 3. Lo que más se repite",
        puntos: [
          "Con las notas de la semana 1, quédate con las cinco preguntas que más salen.",
          "Contéstalas por escrito, en español y, si te ha llegado, en el otro idioma.",
          "Quita de esa lista cualquier promesa que no puedas cumplir (un precio que no has visto, un diagnóstico, un sí de stock)."
        ]
      };
    } else {
      semana2 = {
        titulo: "Semana 2. Las respuestas que ya das",
        puntos: [
          "Anota las cinco preguntas que más te hacen, aunque sea dentro de tu horario.",
          "Escríbelas como las dirías tú en " + c.municipio + ", cortas.",
          "Añade al final la pregunta que deja " + cosa + " anotado."
        ]
      };
      semana3 = {
        titulo: "Semana 3. Probarlo en un rato ocupado",
        puntos: [
          "Elige una hora en la que suelas estar con un cliente y no puedas mirar el móvil.",
          "Deja la respuesta puesta y mira, al terminar, si el recado se entiende.",
          "Si el " + fmt1(c.extranjeros) + " % de fuera que has marcado es bajo pero real, traduce solo esa respuesta."
        ]
      };
    }
    return [
      {
        titulo: "Semana 1. Mirar, sin cambiar nada",
        puntos: [
          "Durante 7 días, anota cuántos WhatsApp o llamadas entran fuera de tu horario y en los días que no abres.",
          "Marca cuáles vienen en otro idioma y cuáles querían " + (c.reservas === "no" ? "una respuesta" : "una cita o una reserva") + ".",
          "Compara con esta estimación (" + fmt1(c.enRiesgo) + " mensajes en riesgo al mes). Si tu semana no se parece, manda el deslizador y los mensajes al día: la fórmula es tuya, no al revés."
        ]
      },
      semana2,
      semana3,
      {
        titulo: "Semana 4. Una reserva de verdad y la decisión",
        puntos: [
          "Cierra un caso de punta a punta: entra el mensaje, queda " + cosa + ", tú lo ves al abrir.",
          "Si ha funcionado y lo quieres dejado montado en tu WhatsApp o en tu web: 300 € una vez y 30 € al mes, sin permanencia. Lo ves antes de pagar.",
          "Si no te encaja, te quedas con los textos que has escrito. Este plan no obliga a contratar nada.",
          "Para que te lo monte Marcos: WhatsApp, la demo o el correo. En " + c.donde + " se adapta a tu horario, no a un horario genérico."
        ]
      }
    ];
  }

  function codificar(datos) {
    var json = JSON.stringify({
      s: datos.sector, m: datos.municipio, n: datos.mensajesDia, a: datos.apertura, c: datos.cierre,
      d: datos.dias, r: datos.reservas, e: datos.extranjeros, v: datos.valor, t: datos.minutos, p: datos.tasa
    });
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function decodificar(codigo) {
    try {
      var limpio = String(codigo).replace(/-/g, "+").replace(/_/g, "/");
      while (limpio.length % 4) limpio += "=";
      var json = decodeURIComponent(escape(atob(limpio)));
      var o = JSON.parse(json);
      if (!SECTORES[o.s] || !islaDe(o.m) || !DIAS[o.d]) return null;
      return {
        sector: o.s, municipio: o.m, mensajesDia: o.n, apertura: o.a, cierre: o.c,
        dias: o.d, reservas: o.r, extranjeros: o.e, valor: o.v, minutos: o.t, tasa: o.p
      };
    } catch (e) {
      return null;
    }
  }

  var api = {
    calcular: calcular,
    ISLAS: ISLAS,
    SECTORES: SECTORES,
    DIAS: DIAS,
    contarMunicipios: contarMunicipios,
    islaDe: islaDe,
    codificar: codificar,
    decodificar: decodificar,
    fmt1: fmt1,
    fmtE: fmtE
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Radar = api;

  if (typeof document === "undefined" || !document.getElementById) return;

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.getElementById("radar-form")) return;
    iniciar();
  });

  function iniciar() {
    var form = document.getElementById("radar-form");
    var selSector = document.getElementById("sector");
    var selMuni = document.getElementById("municipio");
    var errores = document.getElementById("errores");
    var resultado = document.getElementById("resultado");
    var extranjero = document.getElementById("extranjeros");
    var extranjeroNum = document.getElementById("extranjeros-num");
    var tasa = document.getElementById("tasa");
    var tasaNum = document.getElementById("tasa-num");
    var ultimo = null;
    var altaHecha = false;

    try { altaHecha = sessionStorage.getItem("radarAltaV1") === "1"; } catch (e) { altaHecha = false; }

    Object.keys(SECTORES).forEach(function (clave) {
      var op = document.createElement("option");
      op.value = clave;
      op.textContent = SECTORES[clave];
      selSector.appendChild(op);
    });

    ISLAS.forEach(function (isla) {
      var grupo = document.createElement("optgroup");
      grupo.label = isla.aparte ? "La Graciosa (el municipio es Teguise)" : isla.nombre;
      isla.municipios.slice().sort(function (a, b) { return a.localeCompare(b, "es"); }).forEach(function (nombre) {
        var op = document.createElement("option");
        op.value = nombre;
        op.textContent = nombre;
        grupo.appendChild(op);
      });
      selMuni.appendChild(grupo);
    });

    function pintarPorcentaje(input, salida) {
      if (salida) salida.textContent = input.value + " %";
    }
    pintarPorcentaje(extranjero, extranjeroNum);
    extranjero.addEventListener("input", function () { pintarPorcentaje(extranjero, extranjeroNum); });
    if (tasa && tasaNum) {
      pintarPorcentaje(tasa, tasaNum);
      tasa.addEventListener("input", function () {
        pintarPorcentaje(tasa, tasaNum);
        if (ultimo) recalcular();
      });
    }

    function leer() {
      var reservas = "";
      form.querySelectorAll("input[name=reservas]").forEach(function (radio) {
        if (radio.checked) reservas = radio.value;
      });
      return {
        sector: selSector.value,
        municipio: selMuni.value,
        mensajesDia: document.getElementById("mensajes").value,
        apertura: document.getElementById("apertura").value,
        cierre: document.getElementById("cierre").value,
        dias: document.getElementById("dias").value,
        reservas: reservas,
        extranjeros: extranjero.value,
        valor: document.getElementById("valor").value,
        minutos: document.getElementById("minutos").value,
        tasa: tasa ? tasa.value : 20
      };
    }

    function mostrarError(texto) {
      errores.hidden = !texto;
      errores.textContent = texto || "";
    }

    function nodo(tag, clase, texto) {
      var n = document.createElement(tag);
      if (clase) n.className = clase;
      if (texto != null) n.textContent = texto;
      return n;
    }

    function llenar(padre) {
      while (padre.firstChild) padre.removeChild(padre.firstChild);
    }

    function pintar(calc) {
      ultimo = JSON.parse(JSON.stringify(leer()));
      resultado.hidden = false;
      var resumen = document.getElementById("resumen-datos");
      llenar(resumen);
      resumen.appendChild(nodo("p", "", calc.sectorNombre + " · " + calc.donde + " · " + fmt1(calc.mensajesDia) + " mensajes al día"));
      var cambiar = nodo("button", "btn btn-secundario btn-pequeno", "Cambiar los datos");
      cambiar.type = "button";
      cambiar.addEventListener("click", function () {
        form.hidden = false;
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      resumen.appendChild(cambiar);

      var cifra = document.getElementById("cifra-hero");
      llenar(cifra);
      cifra.appendChild(nodo("p", "kicker", "Estimación"));
      cifra.appendChild(nodo("p", "cifra", fmtE(calc.euros)));
      cifra.appendChild(nodo("p", "", "al mes, si no vuelve el " + String(calc.tasa).replace(".", ",") + " % que has marcado. Cada " + calc.reservaPalabra + " vale los " + fmtE(calc.valor) + " que tú has puesto."));
      var secundarias = nodo("div", "cifras-secundarias");
      [
        [fmt1(calc.esperaMedia) + " h", "espera media de cada mensaje fuera de hora"],
        [fmt1(calc.horasTrabajo) + " h", "tuyas, para ponerlos al día"],
        [fmt1(calc.mensajesFuera), "mensajes fuera de hora al mes"],
        [fmt1(calc.enRiesgo), "mensajes en riesgo al mes"]
      ].forEach(function (par) {
        var caja = nodo("div");
        caja.appendChild(nodo("strong", "", par[0]));
        caja.appendChild(document.createTextNode(par[1]));
        secundarias.appendChild(caja);
      });
      cifra.appendChild(secundarias);

      var momentosBox = document.getElementById("momentos");
      llenar(momentosBox);
      calc.momentos.forEach(function (momento) {
        var art = nodo("article", "momento");
        art.appendChild(nodo("h3", "", momento.titulo));
        art.appendChild(nodo("p", "dato-num", momento.dato));
        art.appendChild(nodo("p", "", momento.texto));
        momentosBox.appendChild(art);
      });

      var reparto = document.getElementById("reparto");
      llenar(reparto);
      var total = calc.mensajesMes + calc.mensajesCerrado;
      reparto.appendChild(nodo("h3", "", "Dónde caen los mensajes del cálculo"));
      if (total <= 0) {
        reparto.appendChild(nodo("p", "", "Con cero mensajes al día, el reparto está vacío. Sube el número si en realidad sí te escriben."));
      } else {
        [
          ["Dentro del horario", calc.dentro],
          ["Fuera de hora", calc.mensajesFuera],
          ["Días que no abres", calc.mensajesCerrado]
        ].forEach(function (fila) {
          var pct = Math.max(0, Math.round(fila[1] / total * 100));
          reparto.appendChild(nodo("p", "barra-leyenda", fila[0] + ": " + fmt1(fila[1]) + " (" + pct + " %)"));
          var barra = nodo("div", "barra");
          var span = document.createElement("span");
          span.style.setProperty("--w", pct + "%");
          barra.appendChild(span);
          barra.setAttribute("role", "img");
          barra.setAttribute("aria-label", fila[0] + " " + pct + " por ciento");
          reparto.appendChild(barra);
        });
        reparto.appendChild(nodo("p", "nota", "El idioma va dentro de esos mensajes (los que tú has marcado), no se suma como una barra más."));
      }

      var formula = document.getElementById("formula");
      llenar(formula);
      calc.lineas.forEach(function (linea) {
        var li = document.createElement("li");
        li.textContent = linea.t;
        if (linea.s) {
          var s = nodo("span", "supuesto", linea.s);
          li.appendChild(s);
        }
        formula.appendChild(li);
      });

      var ideas = document.getElementById("ideas");
      llenar(ideas);
      calc.ideas.forEach(function (item) {
        var art = nodo("article", "idea");
        var etiquetas = nodo("div", "etiquetas");
        var d = nodo("span", item.dificultad === "Baja" ? "baja" : "", "Dificultad " + item.dificultad);
        var impacto = nodo("span", item.impacto === "Alto" ? "alta" : "", "Impacto " + item.impacto);
        etiquetas.appendChild(d);
        etiquetas.appendChild(impacto);
        art.appendChild(etiquetas);
        art.appendChild(nodo("h3", "", item.titulo));
        art.appendChild(nodo("p", "", item.texto));
        ideas.appendChild(art);
      });

      pintarPlan(calc, altaHecha);
      pintarCompartir(calc);
      pintarInforme(calc, altaHecha);
      resultado.focus();
    }

    function pintarPlan(calc, abierto) {
      var caja = document.getElementById("plan-vista");
      llenar(caja);
      caja.appendChild(nodo("h2", "", "Plan de 30 días"));
      var visible = abierto ? calc.plan : calc.plan.slice(0, 1);
      visible.forEach(function (semana) { caja.appendChild(semanaNodo(semana)); });
      var cerrado = document.getElementById("plan-cerrado");
      var completo = document.getElementById("plan-completo");
      if (abierto) {
        cerrado.hidden = true;
        completo.hidden = false;
      } else {
        cerrado.hidden = false;
        completo.hidden = true;
        var prev = document.getElementById("plan-titulos");
        llenar(prev);
        calc.plan.slice(1).forEach(function (semana) {
          prev.appendChild(nodo("li", "", semana.titulo));
        });
      }
    }

    function semanaNodo(semana) {
      var sec = nodo("section", "plan-semana");
      sec.appendChild(nodo("h3", "", semana.titulo));
      var ul = document.createElement("ul");
      ul.className = "lista";
      semana.puntos.forEach(function (punto) {
        ul.appendChild(nodo("li", "", punto));
      });
      sec.appendChild(ul);
      return sec;
    }

    function pintarCompartir(calc) {
      var caja = document.getElementById("compartir");
      llenar(caja);
      var datos = leer();
      var url = location.origin + location.pathname + "#r=" + api.codificar(datos);
      caja.appendChild(nodo("h2", "", "Pásalo por WhatsApp"));
      caja.appendChild(nodo("p", "", "La tarjeta lleva la estimación y el enlace. No lleva tu nombre ni tu teléfono. Quien la abra ve el mismo cálculo, con la palabra estimación."));
      var acciones = nodo("div", "acciones");
      var img = nodo("button", "btn btn-principal", "Descargar la tarjeta");
      img.type = "button";
      img.addEventListener("click", function () { tarjeta(calc, url); });
      var wa = nodo("a", "btn btn-secundario", "Enviar el enlace");
      var texto = "Estimación de mi negocio en " + calc.municipio + ": " + api.fmtE(calc.euros) + " al mes (es una estimación con mis números, no un dato oficial). Radar IA Canario: " + url;
      wa.href = "https://wa.me/?text=" + encodeURIComponent(texto);
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      var copiar = nodo("button", "btn btn-secundario", "Copiar enlace");
      copiar.type = "button";
      copiar.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { copiar.textContent = "Enlace copiado"; });
        } else {
          copiar.textContent = url;
        }
      });
      acciones.appendChild(img);
      acciones.appendChild(wa);
      acciones.appendChild(copiar);
      caja.appendChild(acciones);
    }

    function tarjeta(calc, url) {
      var lienzo = document.createElement("canvas");
      lienzo.width = 1080;
      lienzo.height = 1080;
      var ctx = lienzo.getContext("2d");
      ctx.fillStyle = "#16120f";
      ctx.fillRect(0, 0, 1080, 1080);
      ctx.fillStyle = "#c2410c";
      ctx.fillRect(0, 0, 18, 1080);
      ctx.fillStyle = "#ffb088";
      ctx.font = "700 28px sans-serif";
      ctx.fillText("RADAR IA CANARIO", 72, 120);
      ctx.fillStyle = "#fbf7f0";
      ctx.font = "400 42px serif";
      envolver(ctx, calc.sectorNombre + " · " + calc.municipio, 72, 200, 920, 52);
      ctx.fillStyle = "#ffb088";
      ctx.font = "400 120px serif";
      ctx.fillText(api.fmtE(calc.euros), 72, 420);
      ctx.fillStyle = "#e6dcd0";
      ctx.font = "400 32px sans-serif";
      envolver(ctx, "Estimación al mes si no vuelve el " + calc.tasa + " % que ha marcado quien hizo el cálculo. No es una estadística.", 72, 470, 920, 42);
      ctx.fillStyle = "#fbf7f0";
      ctx.font = "400 30px sans-serif";
      var y = 640;
      [fmt1(calc.horasEspera) + " h de espera fuera de hora", fmt1(calc.mensajesFuera) + " mensajes fuera de hora al mes", fmt1(calc.extranjeros) + " % de clientes de fuera (dato suyo)"].forEach(function (linea) {
        ctx.fillText(linea, 72, y);
        y += 48;
      });
      ctx.fillStyle = "#8ee0d8";
      ctx.font = "400 26px sans-serif";
      envolver(ctx, url.replace(/^https?:\/\//, ""), 72, 860, 920, 34);
      ctx.fillStyle = "#e6dcd0";
      ctx.font = "400 22px sans-serif";
      ctx.fillText("Hecho con las respuestas de ese negocio. Marcos Rodríguez · Canarias", 72, 990);
      lienzo.toBlob(function (blob) {
        var archivo = new File([blob], "radar-ia-canario.png", { type: "image/png" });
        var compartir = { files: [archivo], title: "Radar IA Canario", text: "Estimación de mi negocio. No es un dato oficial." };
        if (navigator.canShare && navigator.canShare(compartir)) {
          navigator.share(compartir).catch(function () { descargar(blob); });
        } else {
          descargar(blob);
        }
      });
    }

    function descargar(blob) {
      var enlace = document.createElement("a");
      enlace.href = URL.createObjectURL(blob);
      enlace.download = "radar-ia-canario.png";
      enlace.click();
      setTimeout(function () { URL.revokeObjectURL(enlace.href); }, 2000);
    }

    function envolver(ctx, texto, x, y, ancho, salto) {
      var palabras = String(texto).split(" ");
      var linea = "";
      palabras.forEach(function (palabra) {
        var prueba = linea ? linea + " " + palabra : palabra;
        if (ctx.measureText(prueba).width > ancho) {
          ctx.fillText(linea, x, y);
          y += salto;
          linea = palabra;
        } else linea = prueba;
      });
      if (linea) ctx.fillText(linea, x, y);
    }

    function pintarInforme(calc, abierto) {
      var informe = document.getElementById("informe-pdf");
      llenar(informe);
      if (!abierto) return;
      var nombre = "";
      var negocio = "";
      try {
        nombre = sessionStorage.getItem("radarNombre") || "";
        negocio = sessionStorage.getItem("radarNegocio") || "";
      } catch (e) { /* sigue sin nombre */ }
      informe.appendChild(nodo("h2", "", "Radar IA Canario"));
      informe.appendChild(nodo("p", "", (negocio || "Tu negocio") + (nombre ? " · " + nombre : "") + " · " + calc.donde));
      informe.appendChild(nodo("p", "", "Estimación: " + fmtE(calc.euros) + " al mes en el escenario del " + calc.tasa + " %. No es una estadística oficial."));
      calc.momentos.forEach(function (m) {
        informe.appendChild(nodo("h3", "", m.titulo + " — " + m.dato));
        informe.appendChild(nodo("p", "", m.texto));
      });
      informe.appendChild(nodo("h3", "", "Fórmula"));
      calc.lineas.forEach(function (l) {
        informe.appendChild(nodo("p", "", l.t + (l.s ? " " + l.s : "")));
      });
      informe.appendChild(nodo("h3", "", "Ideas"));
      calc.ideas.forEach(function (item) {
        informe.appendChild(nodo("p", "", item.titulo + " (dificultad " + item.dificultad + ", impacto " + item.impacto + "). " + item.texto));
      });
      informe.appendChild(nodo("h3", "", "Plan de 30 días"));
      calc.plan.forEach(function (semana) {
        informe.appendChild(nodo("h3", "", semana.titulo));
        semana.puntos.forEach(function (p) { informe.appendChild(nodo("p", "", p)); });
      });
      informe.appendChild(nodo("p", "", "Marcos Rodríguez · Tenerife · marcos.botorb@gmail.com · +34 642 032 375. 300 € de montaje y 30 € al mes, sin permanencia."));
    }

    function recalcular() {
      var calc = api.calcular(leer());
      if (!calc.ok) {
        mostrarError(calc.error);
        return;
      }
      mostrarError("");
      pintar(calc);
    }

    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var calc = api.calcular(leer());
      if (!calc.ok) {
        mostrarError(calc.error);
        errores.focus();
        return;
      }
      mostrarError("");
      form.hidden = true;
      pintar(calc);
      history.replaceState(null, "", "#r=" + api.codificar(leer()));
    });

    document.getElementById("btn-ejemplo").addEventListener("click", function () {
      selSector.value = "restaurante";
      selMuni.value = "Adeje";
      document.getElementById("mensajes").value = "25";
      document.getElementById("apertura").value = "13:00";
      document.getElementById("cierre").value = "23:30";
      document.getElementById("dias").value = "todos";
      form.querySelector("input[name=reservas][value=si]").checked = true;
      extranjero.value = "60";
      pintarPorcentaje(extranjero, extranjeroNum);
      document.getElementById("valor").value = "35";
      document.getElementById("minutos").value = "4";
      if (tasa) { tasa.value = "20"; pintarPorcentaje(tasa, tasaNum); }
      form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    });

    var alta = document.getElementById("alta");
    alta.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var msg = document.getElementById("alta-msg");
      var nombre = alta.nombre.value.trim();
      var negocio = alta.negocio.value.trim();
      var email = alta.email.value.trim();
      var telefono = alta.telefono.value.trim();
      var okDatos = nombre && negocio && email && telefono && alta.privacidad.checked;
      if (!okDatos) {
        msg.hidden = false;
        msg.className = "aviso-error";
        msg.textContent = "Chacho, relléname esto: nombre, negocio, correo, teléfono y la casilla de privacidad.";
        return;
      }
      var trampa = document.getElementById("alta-web");
      if (trampa && trampa.value) {
        msg.hidden = false;
        msg.className = "aviso-ok";
        msg.textContent = "Listo.";
        return;
      }
      var calc = ultimo ? api.calcular(ultimo) : null;
      var resumen = calc && calc.ok
        ? calc.sectorNombre + " en " + calc.donde + ". Estimación " + fmtE(calc.euros) + " al mes con tasa " + calc.tasa + "% y valor " + calc.valor + " €. Mensajes/día " + calc.mensajesDia + "."
        : "Sin cálculo.";
      var destino = (window.SITIO && window.SITIO.EMAIL) || "marcos.botorb@gmail.com";
      msg.hidden = false;
      msg.className = "aviso-ok";
      msg.textContent = "Enviando…";
      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(destino), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "Radar IA Canario: nueva solicitud",
          _template: "table",
          _captcha: "false",
          _replyto: email,
          nombre: nombre,
          negocio: negocio,
          email: email,
          telefono: telefono,
          resumen: resumen
        })
      }).then(function (respuesta) {
        return respuesta.json().then(function (cuerpo) {
          return { ok: respuesta.ok, cuerpo: cuerpo };
        });
      }).then(function (resultadoEnvio) {
        abrirPlan(nombre, negocio, calc);
        var correo = "mailto:" + destino + "?subject=" + encodeURIComponent("Radar IA Canario") + "&body=" + encodeURIComponent("Nombre: " + nombre + "\nNegocio: " + negocio + "\nCorreo: " + email + "\nTeléfono: " + telefono + "\n" + resumen);
        if (resultadoEnvio.ok && String(resultadoEnvio.cuerpo && resultadoEnvio.cuerpo.success).toLowerCase() === "true") {
          msg.textContent = "Listo. Marcos recibe tus datos y aquí tienes el plan completo y el PDF.";
        } else {
          msg.textContent = "El aviso automático no ha salido (la primera vez FormSubmit pide a Marcos que confirme un correo). El plan ya está visible. Si quieres, abre el correo de respaldo.";
        }
        var enlace = document.createElement("a");
        enlace.href = correo;
        enlace.textContent = "Abrir el correo de respaldo";
        msg.appendChild(document.createTextNode(" "));
        msg.appendChild(enlace);
      }).catch(function () {
        abrirPlan(nombre, negocio, calc);
        msg.textContent = "No hemos podido enviar el aviso automático. El plan completo ya está aquí. Escríbenos a " + destino + " si quieres que te llegue una copia.";
      });
    });

    function abrirPlan(nombre, negocio, calc) {
      altaHecha = true;
      try {
        sessionStorage.setItem("radarAltaV1", "1");
        sessionStorage.setItem("radarNombre", nombre);
        sessionStorage.setItem("radarNegocio", negocio);
      } catch (e) { /* modo privado */ }
      if (calc && calc.ok) {
        pintarPlan(calc, true);
        pintarInforme(calc, true);
      }
      var destinoPlan = document.getElementById("plan-vista");
      if (destinoPlan) destinoPlan.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    var pdf = document.getElementById("btn-pdf");
    if (pdf) pdf.addEventListener("click", function () { window.print(); });

    function aplicar(datos) {
      if (!datos) return;
      selSector.value = datos.sector;
      selMuni.value = datos.municipio;
      document.getElementById("mensajes").value = datos.mensajesDia;
      document.getElementById("apertura").value = datos.apertura;
      document.getElementById("cierre").value = datos.cierre;
      document.getElementById("dias").value = datos.dias;
      var radio = form.querySelector("input[name=reservas][value='" + datos.reservas + "']");
      if (radio) radio.checked = true;
      extranjero.value = datos.extranjeros;
      pintarPorcentaje(extranjero, extranjeroNum);
      document.getElementById("valor").value = datos.valor;
      document.getElementById("minutos").value = datos.minutos;
      if (tasa && datos.tasa != null) {
        tasa.value = datos.tasa;
        pintarPorcentaje(tasa, tasaNum);
      }
    }

    var params = new URLSearchParams(location.search);
    if (params.get("sector") && SECTORES[params.get("sector")]) selSector.value = params.get("sector");
    if (params.get("municipio") && islaDe(params.get("municipio"))) selMuni.value = params.get("municipio");

    if (location.hash.indexOf("#r=") === 0) {
      var datos = api.decodificar(location.hash.slice(3));
      if (datos) {
        aplicar(datos);
        var calc = api.calcular(datos);
        if (calc.ok) {
          form.hidden = true;
          pintar(calc);
        }
      }
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
