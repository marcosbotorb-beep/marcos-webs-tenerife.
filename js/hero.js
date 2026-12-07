(function () {
  "use strict";

  var CHATS = {
    clinica: {
      negocio: "Consulta",
      es: [
        ["cliente", "Hola, ¿tenéis hueco mañana para una revisión?"],
        ["bot", "Hola. La consulta está cerrada ahora, pero puedo dejarte la cita. ¿Mañana por la mañana o por la tarde?"],
        ["cliente", "Por la mañana. Me llamo Laura Martín."],
        ["bot", "Queda mañana a las 10:00, Laura Martín. Te mando la confirmación por aquí. Si necesitas cambiarla, responde a este mensaje."]
      ],
      en: [
        ["cliente", "Hi, do you have a slot tomorrow for a check-up?"],
        ["bot", "Hi. The clinic is closed now, but I can book it. Tomorrow morning or afternoon?"],
        ["cliente", "Morning, please. The name is Laura Martín."],
        ["bot", "Booked: tomorrow at 10:00, Laura Martín. I’ll confirm here. Reply to this message if you need to change it."]
      ],
      de: [
        ["cliente", "Guten Abend. Haben Sie morgen einen Termin für eine Kontrolle?"],
        ["bot", "Guten Abend. Die Praxis ist jetzt geschlossen, aber ich kann den Termin eintragen. Morgen Vormittag oder Nachmittag?"],
        ["cliente", "Vormittag. Name: Laura Martín."],
        ["bot", "Eingetragen: morgen um 10:00 Uhr, Laura Martín. Die Bestätigung kommt hier. Zum Ändern antworten Sie einfach."]
      ],
      fr: [
        ["cliente", "Bonsoir, vous avez un créneau demain pour un contrôle ?"],
        ["bot", "Bonsoir. Le cabinet est fermé, mais je peux noter le rendez-vous. Demain matin ou demain après-midi ?"],
        ["cliente", "Le matin. Je m'appelle Laura Martín."],
        ["bot", "C'est noté : demain à 10 h, Laura Martín. La confirmation arrive ici. Pour changer l'heure, répondez à ce message."]
      ],
      it: [
        ["cliente", "Buonasera, avete posto domani per un controllo?"],
        ["bot", "Buonasera. Lo studio è chiuso, ma posso fissare l'appuntamento. Domani mattina o pomeriggio?"],
        ["cliente", "Mattina. Mi chiamo Laura Martín."],
        ["bot", "Segnato: domani alle 10:00, Laura Martín. La conferma arriva qui. Per spostarla, rispondi a questo messaggio."]
      ],
      nl: [
        ["cliente", "Goedenavond, hebben jullie morgen plek voor een controle?"],
        ["bot", "Goedenavond. De praktijk is nu dicht, maar ik kan de afspraak vastleggen. Morgenochtend of morgenmiddag?"],
        ["cliente", "Ochtend. Ik heet Laura Martín."],
        ["bot", "Genoteerd: morgen om 10:00, Laura Martín. De bevestiging komt hier. Wil je wijzigen, antwoord dan op dit bericht."]
      ],
      sv: [
        ["cliente", "God kväll, har ni en tid imorgon för en kontroll?"],
        ["bot", "God kväll. Mottagningen har stängt, men jag kan boka tiden. Imorgon förmiddag eller eftermiddag?"],
        ["cliente", "Förmiddag. Jag heter Laura Martín."],
        ["bot", "Bokat: imorgon klockan 10:00, Laura Martín. Bekräftelsen kommer här. Svara på meddelandet om du behöver ändra."]
      ],
      nb: [
        ["cliente", "God kveld, har dere tid i morgen til en kontroll?"],
        ["bot", "God kveld. Klinikken er stengt nå, men jeg kan sette opp timen. I morgen formiddag eller ettermiddag?"],
        ["cliente", "Formiddag. Jeg heter Laura Martín."],
        ["bot", "Notert: i morgen klokken 10:00, Laura Martín. Bekreftelsen kommer her. Svar på meldingen hvis du må endre."]
      ]
    },
    restaurante: {
      negocio: "Restaurante",
      es: [
        ["cliente", "Buenas, ¿tenéis mesa mañana para cuatro, sobre las nueve?"],
        ["bot", "Buenas. Ya hemos cerrado, pero puedo anotarla. ¿Mañana a las 21:00, para 4, dentro o en la terraza?"],
        ["cliente", "Terraza. A nombre de Pablo."],
        ["bot", "Anotado: mañana 21:00, 4 personas, terraza, Pablo. Si alguien tiene una alergia, dímelo y lo dejo en la reserva."]
      ],
      en: [
        ["cliente", "Hi, table for 4 tomorrow around 9?"],
        ["bot", "Hi. We’re closed now, but I can book it. Tomorrow at 21:00, inside or on the terrace?"],
        ["cliente", "Terrace. Name is Pablo."],
        ["bot", "Booked: tomorrow 21:00, 4 people, terrace, Pablo. Tell me any allergy and I’ll add it to the booking."]
      ],
      de: [
        ["cliente", "Guten Abend. Habt ihr morgen einen Tisch für 4, gegen 21 Uhr?"],
        ["bot", "Guten Abend. Wir haben geschlossen, aber ich kann ihn eintragen. Morgen 21:00 Uhr, drinnen oder auf der Terrasse?"],
        ["cliente", "Terrasse. Name: Pablo."],
        ["bot", "Notiert: morgen 21:00 Uhr, 4 Personen, Terrasse, Pablo. Bei einer Allergie einfach hier antworten."]
      ],
      fr: [
        ["cliente", "Bonsoir, vous avez une table demain pour quatre, vers 21 h ?"],
        ["bot", "Bonsoir. Nous sommes fermés, mais je peux la noter. Demain à 21 h, pour 4, en salle ou en terrasse ?"],
        ["cliente", "Terrasse. Au nom de Pablo."],
        ["bot", "Noté : demain 21 h, 4 personnes, terrasse, Pablo. S'il y a une allergie, dites-le et je l'ajoute."]
      ],
      it: [
        ["cliente", "Buonasera, avete un tavolo domani per quattro, verso le 21?"],
        ["bot", "Buonasera. Abbiamo chiuso, ma posso segnarlo. Domani alle 21, per 4, dentro o in terrazza?"],
        ["cliente", "Terrazza. A nome di Pablo."],
        ["bot", "Segnato: domani alle 21, 4 persone, terrazza, Pablo. Se c'è un'allergia, scrivila e la aggiungo."]
      ],
      nl: [
        ["cliente", "Goedenavond, hebben jullie morgen een tafel voor vier, rond negen uur?"],
        ["bot", "Goedenavond. We zijn dicht, maar ik kan hem noteren. Morgen om 21:00, voor 4, binnen of op het terras?"],
        ["cliente", "Terras. Op naam van Pablo."],
        ["bot", "Genoteerd: morgen 21:00, 4 personen, terras, Pablo. Bij een allergie antwoord je hier, dan zet ik het erbij."]
      ],
      sv: [
        ["cliente", "God kväll, har ni ett bord imorgon för fyra, vid nio?"],
        ["bot", "God kväll. Vi har stängt, men jag kan boka det. Imorgon klockan 21:00, för 4, inne eller på terrassen?"],
        ["cliente", "Terrassen. I namnet Pablo."],
        ["bot", "Noterat: imorgon 21:00, 4 personer, terrassen, Pablo. Har någon allergi, skriv det här så lägger jag till det."]
      ],
      nb: [
        ["cliente", "God kveld, har dere bord i morgen til fire, rundt ni?"],
        ["bot", "God kveld. Vi har stengt, men jeg kan notere det. I morgen klokken 21:00, for 4, inne eller på terrassen?"],
        ["cliente", "Terrassen. I navnet Pablo."],
        ["bot", "Notert: i morgen 21:00, 4 personer, terrassen, Pablo. Har noen en allergi, svar her så legger jeg det til."]
      ]
    },
    optica: {
      negocio: "Óptica",
      es: [
        ["cliente", "Se me ha roto una patilla. ¿Puedo pasar mañana a que me la miréis?"],
        ["bot", "Hola. La óptica está cerrada, pero te dejo hueco. ¿Mañana a las 11:30 te viene bien para la patilla?"],
        ["cliente", "Sí. Soy Andrés Ruiz. Las gafas son de metal."],
        ["bot", "Queda mañana a las 11:30, Andrés Ruiz, arreglo de patilla. Trae las gafas. Si al final no puedes, responde aquí."]
      ],
      en: [
        ["cliente", "A temple snapped. Can someone look at it tomorrow?"],
        ["bot", "Hi. The shop is closed, but I can save you a slot. Does tomorrow at 11:30 work?"],
        ["cliente", "Yes. Andrés Ruiz. Metal frames."],
        ["bot", "Booked: tomorrow 11:30, Andrés Ruiz, temple repair. Bring the glasses. Reply here if you need to move it."]
      ],
      de: [
        ["cliente", "Ein Bügel ist abgebrochen. Kann ich morgen vorbeikommen?"],
        ["bot", "Guten Abend. Das Geschäft ist zu, aber ich reserviere Ihnen einen Termin. Passt morgen um 11:30 Uhr?"],
        ["cliente", "Ja. Andrés Ruiz. Metallgestell."],
        ["bot", "Reserviert: morgen 11:30 Uhr, Andrés Ruiz, Bügel reparieren. Bringen Sie die Brille mit."]
      ],
      fr: [
        ["cliente", "Une branche s'est cassée. Je peux passer demain ?"],
        ["bot", "Bonsoir. La boutique est fermée, mais je vous garde un créneau. Demain à 11 h 30, pour la branche, ça vous va ?"],
        ["cliente", "Oui. Andrés Ruiz. Monture en métal."],
        ["bot", "Noté : demain 11 h 30, Andrés Ruiz, réparation de branche. Apportez les lunettes. Si vous ne pouvez pas, répondez ici."]
      ],
      it: [
        ["cliente", "Mi si è rotta un'asta. Posso passare domani?"],
        ["bot", "Buonasera. Il negozio è chiuso, ma ti tengo un posto. Domani alle 11:30 per l'asta va bene?"],
        ["cliente", "Sì. Andrés Ruiz. Montatura di metallo."],
        ["bot", "Segnato: domani alle 11:30, Andrés Ruiz, riparazione dell'asta. Porta gli occhiali. Se non puoi, rispondi qui."]
      ],
      nl: [
        ["cliente", "Een pootje is afgebroken. Kan ik morgen langskomen?"],
        ["bot", "Goedenavond. De winkel is dicht, maar ik houd een plek voor je vrij. Morgen om 11:30 voor het pootje, schikt dat?"],
        ["cliente", "Ja. Andrés Ruiz. Metalen montuur."],
        ["bot", "Genoteerd: morgen 11:30, Andrés Ruiz, pootje repareren. Neem de bril mee. Lukt het niet, antwoord dan hier."]
      ],
      sv: [
        ["cliente", "En skalm har gått av. Kan jag komma förbi imorgon?"],
        ["bot", "God kväll. Butiken har stängt, men jag sparar en tid. Passar imorgon klockan 11:30 för skalmen?"],
        ["cliente", "Ja. Andrés Ruiz. Metallbågar."],
        ["bot", "Noterat: imorgon 11:30, Andrés Ruiz, lagning av skalm. Ta med glasögonen. Kan du inte, svara här."]
      ],
      nb: [
        ["cliente", "En brillestang har knekt. Kan jeg komme innom i morgen?"],
        ["bot", "God kveld. Butikken er stengt, men jeg holder av en time. Passer i morgen klokken 11:30 for stangen?"],
        ["cliente", "Ja. Andrés Ruiz. Metallinnfatning."],
        ["bot", "Notert: i morgen 11:30, Andrés Ruiz, reparasjon av stang. Ta med brillene. Hvis du ikke kan, svar her."]
      ]
    },
    peluqueria: {
      negocio: "Peluquería",
      es: [
        ["cliente", "¿Me apuntas el sábado para corte y color? Por la mañana si puede ser."],
        ["bot", "Hola. Ya hemos cerrado, pero miro el sábado. ¿A las 10:30, corte y color, te encaja?"],
        ["cliente", "Perfecto. Soy Nuria, el color es el de siempre."],
        ["bot", "Apuntada: sábado 10:30, Nuria, corte y color. Te guardo que es el color de la última vez. Si quieres otra hora, dímelo."]
      ],
      en: [
        ["cliente", "Can you book me Saturday morning for a cut and colour?"],
        ["bot", "Hi. We’re closed now, but Saturday is open. 10:30 for cut and colour?"],
        ["cliente", "Yes. I’m Nuria, same colour as last time."],
        ["bot", "Booked: Saturday 10:30, Nuria, cut and colour, same as last time. Reply here to change it."]
      ],
      de: [
        ["cliente", "Kannst du mich am Samstag vormittags für Schnitt und Farbe eintragen?"],
        ["bot", "Hallo. Wir haben zu, aber der Samstag geht. 10:30 Uhr, Schnitt und Farbe?"],
        ["cliente", "Ja. Ich bin Nuria, dieselbe Farbe wie beim letzten Mal."],
        ["bot", "Eingetragen: Samstag 10:30 Uhr, Nuria, Schnitt und Farbe wie beim letzten Mal."]
      ],
      fr: [
        ["cliente", "Tu peux me noter samedi pour une coupe et une couleur ? Le matin si possible."],
        ["bot", "Bonsoir. Nous sommes fermés, mais je regarde samedi. 10 h 30, coupe et couleur, ça te va ?"],
        ["cliente", "Parfait. Je suis Nuria, la couleur habituelle."],
        ["bot", "Notée : samedi 10 h 30, Nuria, coupe et couleur, la même que la dernière fois. Pour changer l'heure, réponds ici."]
      ],
      it: [
        ["cliente", "Mi segni sabato per taglio e colore? La mattina, se si può."],
        ["bot", "Buonasera. Abbiamo chiuso, ma guardo sabato. Alle 10:30, taglio e colore, va bene?"],
        ["cliente", "Perfetto. Sono Nuria, il colore di sempre."],
        ["bot", "Segnata: sabato 10:30, Nuria, taglio e colore, lo stesso dell'ultima volta. Per cambiare orario, rispondi qui."]
      ],
      nl: [
        ["cliente", "Zet je me zaterdag op knippen en verven? Het liefst 's ochtends."],
        ["bot", "Goedenavond. We zijn dicht, maar ik kijk naar zaterdag. 10:30, knippen en verven, schikt dat?"],
        ["cliente", "Prima. Ik ben Nuria, dezelfde kleur als altijd."],
        ["bot", "Genoteerd: zaterdag 10:30, Nuria, knippen en verven, dezelfde kleur als de vorige keer. Wil je een andere tijd, antwoord hier."]
      ],
      sv: [
        ["cliente", "Kan du boka in mig på lördag för klippning och färg? Helst på förmiddagen."],
        ["bot", "God kväll. Vi har stängt, men jag tittar på lördag. 10:30, klippning och färg, passar det?"],
        ["cliente", "Perfekt. Jag är Nuria, samma färg som vanligt."],
        ["bot", "Bokad: lördag 10:30, Nuria, klippning och färg, samma som förra gången. Vill du byta tid, svara här."]
      ],
      nb: [
        ["cliente", "Kan du sette meg opp lørdag for klipp og farge? Helst om formiddagen."],
        ["bot", "God kveld. Vi har stengt, men jeg ser på lørdag. 10:30, klipp og farge, passer det?"],
        ["cliente", "Perfekt. Jeg er Nuria, samme farge som sist."],
        ["bot", "Notert: lørdag 10:30, Nuria, klipp og farge, den samme som sist. Vil du endre tiden, svar her."]
      ]
    },
    apartamento: {
      negocio: "Apartamento",
      es: [
        ["cliente", "Hola, aterrizamos el viernes a las 22:10. ¿El apartamento está libre de viernes a lunes?"],
        ["bot", "Hola. Ahora no estoy en recepción, pero puedo anotarlo. ¿Viernes a lunes, llegada sobre las 22:10, para cuántas personas?"],
        ["cliente", "Dos adultos. A nombre de Helen Berger."],
        ["bot", "Anotado: viernes a lunes, 2 adultos, Helen Berger, llegada tarde. Mañana te confirmo la llave y cómo entrar. El check-in de noche queda pedido."]
      ],
      en: [
        ["cliente", "Hi, we land Friday at 22:10. Is the flat free Friday to Monday?"],
        ["bot", "Hi. Reception is closed, but I can note it. Friday to Monday, landing about 22:10. How many guests?"],
        ["cliente", "Two adults. Name: Helen Berger."],
        ["bot", "Noted: Friday to Monday, 2 adults, Helen Berger, late arrival. Tomorrow I’ll confirm the key and how to get in."]
      ],
      de: [
        ["cliente", "Hallo, wir landen Freitag um 22:10. Ist die Wohnung von Freitag bis Montag frei?"],
        ["bot", "Hallo. Die Rezeption ist zu, aber ich notiere es. Freitag bis Montag, Ankunft gegen 22:10. Wie viele Personen?"],
        ["cliente", "Zwei Erwachsene. Name: Helen Berger."],
        ["bot", "Notiert: Freitag bis Montag, 2 Erwachsene, Helen Berger, späte Ankunft. Morgen bestätige ich den Schlüssel."]
      ],
      fr: [
        ["cliente", "Bonsoir, nous atterrissons vendredi à 22 h 10. L'appartement est-il libre de vendredi à lundi ?"],
        ["bot", "Bonsoir. Je ne suis pas à l'accueil, mais je peux le noter. Vendredi à lundi, arrivée vers 22 h 10. Pour combien de personnes ?"],
        ["cliente", "Deux adultes. Au nom de Helen Berger."],
        ["bot", "Noté : vendredi à lundi, 2 adultes, Helen Berger, arrivée tardive. Demain je confirme la clé et l'entrée."]
      ],
      it: [
        ["cliente", "Buonasera, atterriamo venerdì alle 22:10. L'appartamento è libero da venerdì a lunedì?"],
        ["bot", "Buonasera. Non sono in reception, ma posso annotarlo. Da venerdì a lunedì, arrivo verso le 22:10. Per quante persone?"],
        ["cliente", "Due adulti. A nome di Helen Berger."],
        ["bot", "Segnato: da venerdì a lunedì, 2 adulti, Helen Berger, arrivo tardi. Domani confermo la chiave e come entrare."]
      ],
      nl: [
        ["cliente", "Goedenavond, we landen vrijdag om 22:10. Is het appartement vrij van vrijdag tot maandag?"],
        ["bot", "Goedenavond. Ik ben niet bij de receptie, maar ik kan het noteren. Vrijdag tot maandag, aankomst rond 22:10. Voor hoeveel personen?"],
        ["cliente", "Twee volwassenen. Op naam van Helen Berger."],
        ["bot", "Genoteerd: vrijdag tot maandag, 2 volwassenen, Helen Berger, late aankomst. Morgen bevestig ik de sleutel en hoe je binnenkomt."]
      ],
      sv: [
        ["cliente", "God kväll, vi landar på fredag klockan 22:10. Är lägenheten ledig från fredag till måndag?"],
        ["bot", "God kväll. Jag är inte i receptionen, men jag kan anteckna det. Fredag till måndag, ankomst runt 22:10. Hur många personer?"],
        ["cliente", "Två vuxna. I namnet Helen Berger."],
        ["bot", "Noterat: fredag till måndag, 2 vuxna, Helen Berger, sen ankomst. Imorgon bekräftar jag nyckeln och hur ni kommer in."]
      ],
      nb: [
        ["cliente", "God kveld, vi lander fredag klokken 22:10. Er leiligheten ledig fra fredag til mandag?"],
        ["bot", "God kveld. Jeg er ikke i resepsjonen, men jeg kan notere det. Fredag til mandag, ankomst rundt 22:10. Hvor mange personer?"],
        ["cliente", "To voksne. I navnet Helen Berger."],
        ["bot", "Notert: fredag til mandag, 2 voksne, Helen Berger, sen ankomst. I morgen bekrefter jeg nøkkelen og hvordan dere kommer inn."]
      ]
    },
    taller: {
      negocio: "Taller",
      es: [
        ["cliente", "El coche no arranca. ¿Podéis mirarlo mañana a primera hora?"],
        ["bot", "Hola. El taller está cerrado, pero te dejo el primer hueco. ¿Mañana a las 8:30 lo traes tú o hace falta grúa?"],
        ["cliente", "Lo llevo yo. Es una furgoneta, matrícula 1234 ABC. Soy Mario."],
        ["bot", "Queda mañana a las 8:30, Mario, furgoneta 1234 ABC, no arranca. Si al final pides grúa, responde aquí y lo apunto."]
      ],
      en: [
        ["cliente", "The van won’t start. Can you look at it first thing tomorrow?"],
        ["bot", "Hi. The garage is closed, but I can hold the first slot. Tomorrow at 8:30: you bring it, or do you need a tow?"],
        ["cliente", "I’ll bring it. Van, plate 1234 ABC. I’m Mario."],
        ["bot", "Booked: tomorrow 8:30, Mario, van 1234 ABC, won’t start. If you end up needing a tow, reply here."]
      ],
      de: [
        ["cliente", "Das Auto springt nicht an. Könnt ihr morgen früh draufschauen?"],
        ["bot", "Hallo. Die Werkstatt ist zu, aber ich reserviere den ersten Termin. Morgen 8:30 Uhr: bringen Sie ihn, oder brauchen Sie einen Abschleppwagen?"],
        ["cliente", "Ich bringe ihn. Transporter, Kennzeichen 1234 ABC. Ich bin Mario."],
        ["bot", "Reserviert: morgen 8:30 Uhr, Mario, Transporter 1234 ABC, springt nicht an."]
      ],
      fr: [
        ["cliente", "La voiture ne démarre pas. Vous pouvez la regarder demain à la première heure ?"],
        ["bot", "Bonsoir. Le garage est fermé, mais je garde le premier créneau. Demain à 8 h 30, vous l'amenez ou il faut une dépanneuse ?"],
        ["cliente", "Je l'amène. C'est un fourgon, plaque 1234 ABC. Je suis Mario."],
        ["bot", "Noté : demain 8 h 30, Mario, fourgon 1234 ABC, ne démarre pas. S'il faut une dépanneuse, répondez ici."]
      ],
      it: [
        ["cliente", "La macchina non parte. Potete guardarla domani di prima mattina?"],
        ["bot", "Buonasera. L'officina è chiusa, ma ti tengo il primo posto. Domani alle 8:30 la porti tu o serve un carro attrezzi?"],
        ["cliente", "La porto io. È un furgone, targa 1234 ABC. Sono Mario."],
        ["bot", "Segnato: domani alle 8:30, Mario, furgone 1234 ABC, non parte. Se alla fine serve il carro attrezzi, rispondi qui."]
      ],
      nl: [
        ["cliente", "De auto start niet. Kunnen jullie er morgen vroeg naar kijken?"],
        ["bot", "Goedenavond. De garage is dicht, maar ik houd de eerste plek vrij. Morgen om 8:30: breng je hem, of heb je een sleepwagen nodig?"],
        ["cliente", "Ik breng hem. Het is een busje, kenteken 1234 ABC. Ik ben Mario."],
        ["bot", "Genoteerd: morgen 8:30, Mario, busje 1234 ABC, start niet. Als je toch een sleepwagen nodig hebt, antwoord hier."]
      ],
      sv: [
        ["cliente", "Bilen startar inte. Kan ni titta på den imorgon bitti?"],
        ["bot", "God kväll. Verkstaden har stängt, men jag håller den första tiden. Imorgon klockan 8:30: kör du hit den, eller behövs bärgning?"],
        ["cliente", "Jag kör dit den. Det är en skåpbil, registrering 1234 ABC. Jag är Mario."],
        ["bot", "Noterat: imorgon 8:30, Mario, skåpbil 1234 ABC, startar inte. Behöver du bärgning ändå, svara här."]
      ],
      nb: [
        ["cliente", "Bilen starter ikke. Kan dere se på den i morgen tidlig?"],
        ["bot", "God kveld. Verkstedet er stengt, men jeg holder av den første timen. I morgen klokken 8:30: kjører du den hit, eller trenger du bergingsbil?"],
        ["cliente", "Jeg kjører den dit. Det er en varebil, skilt 1234 ABC. Jeg er Mario."],
        ["bot", "Notert: i morgen 8:30, Mario, varebil 1234 ABC, starter ikke. Trenger du berging likevel, svar her."]
      ]
    }
  };

  var IDIOMAS = { es: "es", en: "en", de: "de", fr: "fr", it: "it", nl: "nl", sv: "sv", nb: "nb" };
  var sector = "clinica";
  var idioma = "es";
  var pausado = false;
  var indice = 0;
  var temporizador = null;
  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var log = document.getElementById("chat-log");
  var nombre = document.getElementById("chat-negocio");
  var botonPausa = document.getElementById("chat-pausa");
  if (!log) return;

  function limpiarTiempo() {
    if (temporizador) {
      clearTimeout(temporizador);
      temporizador = null;
    }
  }

  function quitarEscribiendo() {
    var nodo = log.querySelector(".escribiendo");
    if (nodo) nodo.remove();
  }

  function pintar(linea) {
    var p = document.createElement("p");
    p.className = "burbuja " + (linea[0] === "bot" ? "bot" : "cliente");
    p.lang = idioma;
    p.textContent = linea[1];
    var pie = document.createElement("small");
    pie.textContent = linea[0] === "bot" ? "Asistente · 23:47" : "Cliente · 23:47";
    p.appendChild(pie);
    log.appendChild(p);
  }

  function siguiente() {
    if (pausado) return;
    var lineas = CHATS[sector][idioma];
    if (indice >= lineas.length) return;
    var linea = lineas[indice];
    var espera = reducir ? 0 : linea[0] === "bot" ? 700 : 280;
    if (!reducir && linea[0] === "bot") {
      var puntos = document.createElement("div");
      puntos.className = "escribiendo";
      puntos.setAttribute("aria-hidden", "true");
      puntos.innerHTML = "<i></i><i></i><i></i>";
      log.appendChild(puntos);
    }
    temporizador = setTimeout(function () {
      quitarEscribiendo();
      pintar(linea);
      indice += 1;
      var lectura = reducir ? 0 : Math.min(1700, 420 + linea[1].length * 16);
      temporizador = setTimeout(siguiente, lectura);
    }, espera);
  }

  function empezar() {
    limpiarTiempo();
    pausado = false;
    indice = 0;
    log.textContent = "";
    if (nombre) nombre.textContent = CHATS[sector].negocio;
    if (botonPausa) botonPausa.textContent = "Pausar";
    siguiente();
  }

  document.querySelectorAll("[data-idioma]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      var nuevo = boton.getAttribute("data-idioma");
      if (!IDIOMAS[nuevo]) return;
      idioma = nuevo;
      document.querySelectorAll("[data-idioma]").forEach(function (otro) {
        otro.setAttribute("aria-pressed", otro === boton ? "true" : "false");
      });
      empezar();
    });
  });

  function elegirSector(clave, desplazar) {
    if (!CHATS[clave]) return;
    sector = clave;
    document.querySelectorAll("[data-sector]").forEach(function (boton) {
      boton.setAttribute("aria-pressed", boton.getAttribute("data-sector") === clave ? "true" : "false");
    });
    empezar();
    if (desplazar) {
      var tel = document.getElementById("telefono");
      if (tel) tel.scrollIntoView({ behavior: reducir ? "auto" : "smooth", block: "center" });
    }
  }

  document.querySelectorAll("[data-sector]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      elegirSector(boton.getAttribute("data-sector"), false);
    });
  });

  document.querySelectorAll("[data-ir-sector]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      elegirSector(boton.getAttribute("data-ir-sector"), true);
    });
  });

  if (botonPausa) {
    botonPausa.addEventListener("click", function () {
      if (pausado) {
        pausado = false;
        botonPausa.textContent = "Pausar";
        siguiente();
        return;
      }
      pausado = true;
      limpiarTiempo();
      quitarEscribiendo();
      botonPausa.textContent = "Seguir";
    });
  }

  var repetir = document.getElementById("chat-repite");
  if (repetir) repetir.addEventListener("click", empezar);

  empezar();
})();
