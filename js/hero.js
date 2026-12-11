(function () {
  "use strict";

  var CHATS = {
    clinica: {
      negocio: "Consulta en La Laguna",
      es: [
        ["cliente", "Hola, ¿tenéis hueco mañana en La Laguna para una revisión?"],
        ["bot", "Hola. La consulta está cerrada ahora, pero puedo dejarte la cita. ¿Mañana por la mañana o por la tarde?"],
        ["cliente", "Por la mañana. Me llamo Laura Martín."],
        ["bot", "Te dejo pedida la cita de mañana a las 10:00, Laura Martín. Queda pendiente de que la consulta la confirme."]
      ],
      en: [
        ["cliente", "Hi, do you have a slot tomorrow for a check-up?"],
        ["bot", "Hi. The clinic is closed now, but I can book it. Tomorrow morning or afternoon?"],
        ["cliente", "Morning, please. The name is Laura Martín."],
        ["bot", "I’ve requested tomorrow at 10:00 for you, Laura Martín. It’s pending until the clinic confirms it."]
      ],
      de: [
        ["cliente", "Guten Abend. Haben Sie morgen einen Termin für eine Kontrolle?"],
        ["bot", "Guten Abend. Die Praxis ist jetzt geschlossen, aber ich kann den Termin eintragen. Morgen Vormittag oder Nachmittag?"],
        ["cliente", "Vormittag. Name: Laura Martín."],
        ["bot", "Ich habe morgen um 10:00 Uhr für Sie angefragt, Laura Martín. Der Termin ist offen, bis die Praxis ihn bestätigt."]
      ],
      fr: [
        ["cliente", "Bonsoir, vous avez un créneau demain pour un contrôle ?"],
        ["bot", "Bonsoir. Le cabinet est fermé, mais je peux noter le rendez-vous. Demain matin ou demain après-midi ?"],
        ["cliente", "Le matin. Je m'appelle Laura Martín."],
        ["bot", "Je vous ai noté pour demain à 10 h, Laura Martín. C'est en attente jusqu'à ce que le cabinet le confirme."]
      ],
      it: [
        ["cliente", "Buonasera, avete posto domani per un controllo?"],
        ["bot", "Buonasera. Lo studio è chiuso, ma posso fissare l'appuntamento. Domani mattina o pomeriggio?"],
        ["cliente", "Mattina. Mi chiamo Laura Martín."],
        ["bot", "Ti ho richiesto domani alle 10:00, Laura Martín. È in attesa finché lo studio non lo conferma."]
      ],
      nl: [
        ["cliente", "Goedenavond, hebben jullie morgen plek voor een controle?"],
        ["bot", "Goedenavond. De praktijk is nu dicht, maar ik kan de afspraak vastleggen. Morgenochtend of morgenmiddag?"],
        ["cliente", "Ochtend. Ik heet Laura Martín."],
        ["bot", "Ik heb morgen om 10:00 voor je aangevraagd, Laura Martín. Het staat open tot de praktijk het bevestigt."]
      ],
      sv: [
        ["cliente", "God kväll, har ni en tid imorgon för en kontroll?"],
        ["bot", "God kväll. Mottagningen har stängt, men jag kan boka tiden. Imorgon förmiddag eller eftermiddag?"],
        ["cliente", "Förmiddag. Jag heter Laura Martín."],
        ["bot", "Bokat: imorgon klockan 10:00, Laura Martín. Tiden är begärd och väntar på att mottagningen bekräftar den."]
      ],
      nb: [
        ["cliente", "God kveld, har dere tid i morgen til en kontroll?"],
        ["bot", "God kveld. Klinikken er stengt nå, men jeg kan sette opp timen. I morgen formiddag eller ettermiddag?"],
        ["cliente", "Formiddag. Jeg heter Laura Martín."],
        ["bot", "Notert: i morgen klokken 10:00, Laura Martín. Timen er forespurt og venter på at klinikken bekrefter den."]
      ]
    },
    restaurante: {
      negocio: "Guachinche",
      es: [
        ["cliente", "Buenas, ¿tenéis mesa mañana en el guachinche para cuatro, sobre las nueve?"],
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
      negocio: "Óptica en Santa Cruz",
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
      negocio: "Peluquería en La Laguna",
      es: [
        ["cliente", "¿Me apuntas el sábado en La Laguna para corte y color? Por la mañana si puede ser."],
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
      negocio: "Apartamento en Costa Adeje",
      es: [
        ["cliente", "Hola, aterrizamos el viernes a las 22:10. ¿El apartamento de Costa Adeje está libre de viernes a lunes?"],
        ["bot", "Hola. Ahora no estoy en recepción, pero puedo anotarlo. ¿Viernes a lunes, llegada sobre las 22:10, para cuántas personas?"],
        ["cliente", "Dos adultos. A nombre de Helen Berger."],
        ["bot", "Anotado: viernes a lunes, 2 adultos, Helen Berger, llegada tarde. La llegada queda pedida, pendiente de que el alojamiento la confirme."]
      ],
      en: [
        ["cliente", "Hi, we land Friday at 22:10. Is the flat free Friday to Monday?"],
        ["bot", "Hi. Reception is closed, but I can note it. Friday to Monday, landing about 22:10. How many guests?"],
        ["cliente", "Two adults. Name: Helen Berger."],
        ["bot", "Noted: Friday to Monday, 2 adults, Helen Berger, late arrival. The arrival request is pending until the host confirms it."]
      ],
      de: [
        ["cliente", "Hallo, wir landen Freitag um 22:10. Ist die Wohnung von Freitag bis Montag frei?"],
        ["bot", "Hallo. Die Rezeption ist zu, aber ich notiere es. Freitag bis Montag, Ankunft gegen 22:10. Wie viele Personen?"],
        ["cliente", "Zwei Erwachsene. Name: Helen Berger."],
        ["bot", "Notiert: Freitag bis Montag, 2 Erwachsene, Helen Berger, späte Ankunft. Die Ankunft ist angefragt, bis die Unterkunft sie bestätigt."]
      ],
      fr: [
        ["cliente", "Bonsoir, nous atterrissons vendredi à 22 h 10. L'appartement est-il libre de vendredi à lundi ?"],
        ["bot", "Bonsoir. Je ne suis pas à l'accueil, mais je peux le noter. Vendredi à lundi, arrivée vers 22 h 10. Pour combien de personnes ?"],
        ["cliente", "Deux adultes. Au nom de Helen Berger."],
        ["bot", "Noté : vendredi à lundi, 2 adultes, Helen Berger, arrivée tardive. La demande d'arrivée reste en attente jusqu'à ce que l'hôte la confirme."]
      ],
      it: [
        ["cliente", "Buonasera, atterriamo venerdì alle 22:10. L'appartamento è libero da venerdì a lunedì?"],
        ["bot", "Buonasera. Non sono in reception, ma posso annotarlo. Da venerdì a lunedì, arrivo verso le 22:10. Per quante persone?"],
        ["cliente", "Due adulti. A nome di Helen Berger."],
        ["bot", "Segnato: da venerdì a lunedì, 2 adulti, Helen Berger, arrivo tardi. L'arrivo è richiesto, in attesa che la struttura lo confermi."]
      ],
      nl: [
        ["cliente", "Goedenavond, we landen vrijdag om 22:10. Is het appartement vrij van vrijdag tot maandag?"],
        ["bot", "Goedenavond. Ik ben niet bij de receptie, maar ik kan het noteren. Vrijdag tot maandag, aankomst rond 22:10. Voor hoeveel personen?"],
        ["cliente", "Twee volwassenen. Op naam van Helen Berger."],
        ["bot", "Genoteerd: vrijdag tot maandag, 2 volwassenen, Helen Berger, late aankomst. De aankomst is aangevraagd, in afwachting van bevestiging door de accommodatie."]
      ],
      sv: [
        ["cliente", "God kväll, vi landar på fredag klockan 22:10. Är lägenheten ledig från fredag till måndag?"],
        ["bot", "God kväll. Jag är inte i receptionen, men jag kan anteckna det. Fredag till måndag, ankomst runt 22:10. Hur många personer?"],
        ["cliente", "Två vuxna. I namnet Helen Berger."],
        ["bot", "Noterat: fredag till måndag, 2 vuxna, Helen Berger, sen ankomst. Ankomsten är begärd och väntar på att boendet bekräftar den."]
      ],
      nb: [
        ["cliente", "God kveld, vi lander fredag klokken 22:10. Er leiligheten ledig fra fredag til mandag?"],
        ["bot", "God kveld. Jeg er ikke i resepsjonen, men jeg kan notere det. Fredag til mandag, ankomst rundt 22:10. Hvor mange personer?"],
        ["cliente", "To voksne. I navnet Helen Berger."],
        ["bot", "Notert: fredag til mandag, 2 voksne, Helen Berger, sen ankomst. Ankomsten er forespurt og venter på at overnattingsstedet bekrefter den."]
      ]
    },
    taller: {
      negocio: "Rent a car · Sur",
      es: [
        ["cliente", "Acabamos de aterrizar en el aeropuerto del Sur. ¿Tienen un coche para mañana a las 9?"],
        ["bot", "Hola. El mostrador ya cerró, pero te lo anoto. ¿Mañana a las 9:00, coche pequeño, a nombre de quién?"],
        ["cliente", "Mario. Dos adultos, una semana."],
        ["bot", "Anotado: mañana 9:00, aeropuerto del Sur, Mario, una semana. Queda pedido, pendiente de que el rent a car lo confirme."]
      ],
      en: [
        ["cliente", "We’ve just landed at the South Airport. Do you have a car for tomorrow at 9?"],
        ["bot", "Hi. The desk is closed, but I can note it. Tomorrow at 9:00, a small car. What name?"],
        ["cliente", "Mario. Two adults, one week."],
        ["bot", "Noted: tomorrow 9:00, South Airport, Mario, one week. The request is pending until the rental company confirms it."]
      ],
      de: [
        ["cliente", "Wir sind gerade am Südfughafen gelandet. Haben Sie morgen um 9 ein Auto?"],
        ["bot", "Guten Abend. Der Schalter hat zu, aber ich notiere es. Morgen 9:00 Uhr, kleiner Wagen. Auf welchen Namen?"],
        ["cliente", "Mario. Zwei Erwachsene, eine Woche."],
        ["bot", "Notiert: morgen 9:00 Uhr, Südfughafen, Mario, eine Woche. Die Anfrage ist offen, bis die Autovermietung sie bestätigt."]
      ],
      fr: [
        ["cliente", "On vient d'atterrir à l'aéroport Sud. Vous avez une voiture demain à 9 h ?"],
        ["bot", "Bonsoir. Le comptoir est fermé, mais je le note. Demain à 9 h, petite voiture. À quel nom ?"],
        ["cliente", "Mario. Deux adultes, une semaine."],
        ["bot", "Noté : demain 9 h, aéroport Sud, Mario, une semaine. La demande reste en attente jusqu'à ce que le loueur la confirme."]
      ],
      it: [
        ["cliente", "Siamo appena atterrati all'aeroporto Sud. Avete un'auto domani alle 9?"],
        ["bot", "Buonasera. Il banco è chiuso, ma lo annoto. Domani alle 9:00, auto piccola. A che nome?"],
        ["cliente", "Mario. Due adulti, una settimana."],
        ["bot", "Segnato: domani alle 9:00, aeroporto Sud, Mario, una settimana. Confermo l'auto qui."]
      ],
      nl: [
        ["cliente", "We zijn net geland op de zuidelijke luchthaven. Hebben jullie morgen om 9 een auto?"],
        ["bot", "Goedenavond. De balie is dicht, maar ik noteer het. Morgen om 9:00, een kleine auto. Op welke naam?"],
        ["cliente", "Mario. Twee volwassenen, een week."],
        ["bot", "Genoteerd: morgen 9:00, zuidelijke luchthaven, Mario, een week. De aanvraag staat open tot het verhuurbedrijf hem bevestigt."]
      ],
      sv: [
        ["cliente", "Vi har just landat på södra flygplatsen. Har ni en bil imorgon klockan 9?"],
        ["bot", "God kväll. Disken har stängt, men jag antecknar det. Imorgon klockan 9:00, en liten bil. I vilket namn?"],
        ["cliente", "Mario. Två vuxna, en vecka."],
        ["bot", "Noterat: imorgon 9:00, södra flygplatsen, Mario, en vecka. Förfrågan väntar på att biluthyrningen bekräftar den."]
      ],
      nb: [
        ["cliente", "Vi landet nettopp på sørflyplassen. Har dere en bil i morgen klokken 9?"],
        ["bot", "God kveld. Skranken er stengt, men jeg noterer det. I morgen klokken 9:00, en liten bil. I hvilket navn?"],
        ["cliente", "Mario. To voksne, en uke."],
        ["bot", "Notert: i morgen 9:00, sørflyplassen, Mario, en uke. Forespørselen venter på at bilutleien bekrefter den."]
      ]
    }
  };

  var CANARIO = {
    clinica: [
      ["cliente", "Mi niño, ¿ustedes tienen hueco mañana en La Laguna para una revisión?"],
      ["bot", "Ahorita la consulta está cerrada, pero se la dejo apuntada. ¿Mañana por la mañana o por la tarde?"],
      ["cliente", "Por la mañana. Me llamo Laura Martín."],
      ["bot", "Les dejo pedida la cita de mañana a las 10:00, Laura. Queda pendiente de que la consulta la confirme."]
    ],
    restaurante: [
      ["cliente", "Chacho, ¿ustedes tienen mesa mañana en el guachinche para cuatro, sobre las nueve?"],
      ["bot", "Ya cerramos, mi niño, pero se la anoto. ¿Mañana a las 21:00, para 4, dentro o en la terraza?"],
      ["cliente", "Terraza. A nombre de Pablo."],
      ["bot", "Anotado: mañana 21:00, 4, terraza, Pablo. Si alguien tiene una alergia, díganmelo y lo dejo en la reserva."]
    ],
    optica: [
      ["cliente", "Se me rompió una patilla, ¿ustedes pueden mirarla mañana?"],
      ["bot", "La óptica está cerrada ahorita, pero les dejo un hueco. ¿Mañana a las 11:30 les viene bien?"],
      ["cliente", "Sí. Soy Andrés Ruiz. Son de metal."],
      ["bot", "Queda mañana a las 11:30, Andrés, arreglo de patilla. Traigan las gafas. Si al final no pueden, respondan aquí."]
    ],
    peluqueria: [
      ["cliente", "¿Me apuntan el sábado en La Laguna para corte y color? Por la mañana, si puede ser."],
      ["bot", "Ya cerramos, mi niña, pero miro el sábado. ¿A las 10:30, corte y color, les encaja?"],
      ["cliente", "Hace fuerte cosa que no vengo. Soy Nuria, el color de siempre."],
      ["bot", "Apuntada: sábado 10:30, Nuria, corte y color de la última vez. Si quieren otra hora, díganmelo."]
    ],
    apartamento: [
      ["cliente", "Aterrizamos el viernes a las 22:10. ¿Ustedes tienen el apartamento de Costa Adeje libre de viernes a lunes?"],
      ["bot", "Ahorita no estoy en recepción, pero se lo anoto. ¿Viernes a lunes, llegada sobre las 22:10, para cuántos?"],
      ["cliente", "Dos adultos. A nombre de Helen Berger."],
      ["bot", "Anotado: viernes a lunes, 2 adultos, Helen, llegada tarde. La llegada queda pedida, pendiente de que el alojamiento la confirme."]
    ],
    taller: [
      ["cliente", "Chacho, acabamos de aterrizar en el Sur. ¿Ustedes tienen un coche mañana a las 9?"],
      ["bot", "El mostrador ya cerró, mi niño, pero se lo anoto. ¿Mañana a las 9:00, coche pequeño, a nombre de quién?"],
      ["cliente", "Mario. Dos adultos, una semana."],
      ["bot", "Anotado: mañana 9:00, aeropuerto del Sur, Mario, una semana. Queda pedido, pendiente de que el rent a car lo confirme."]
    ]
  };

  var IDIOMAS = { es: "es", en: "en", de: "de", fr: "fr", it: "it", nl: "nl", sv: "sv", nb: "nb" };
  var negocioUrl = "";
  try {
    negocioUrl = (new URLSearchParams(location.search).get("negocio") || "").replace(/[<>]/g, "").trim().slice(0, 40);
  } catch (e) { negocioUrl = ""; }
  if (negocioUrl) {
    location.replace("probar/?negocio=" + encodeURIComponent(negocioUrl));
    return;
  }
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
    var lineas = (idioma === "es" && window.Canario && Canario.activo() && CANARIO[sector]) ? CANARIO[sector] : CHATS[sector][idioma];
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
    if (negocioUrl) {
      pintar(["bot", (window.Canario && Canario.activo())
        ? "Hola. Soy el asistente de " + negocioUrl + ". Ahorita estamos cerrados, pero les cojo la cita."
        : "Hola. Soy el asistente de " + negocioUrl + ". Estamos cerrados, pero te cojo la cita."]);
    }
    if (nombre) nombre.textContent = negocioUrl || CHATS[sector].negocio;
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
  if (repetir) repetir.addEventListener("click", function () { empezar(); });

  window.addEventListener("canario", function () { if (!demoViva) empezar(); });

  /* ---------- Demo interactiva: cita por WhatsApp, siempre pendiente de confirmar ---------- */
  var prueba = document.getElementById("chat-prueba");
  var rapidas = document.getElementById("chat-rapidas");
  var paso = 0, datos = {};
  var RAPIDAS = [
    ["¿Tienes hueco mañana a las 10?", "¿Cuánto cuesta?", "¿Contestas en alemán?"],
    ["Mañana", "Pasado mañana", "El viernes"],
    ["10:00", "12:30", "17:00"],
    ["Me llamo Ana", "Soy Pedro"],
    ["Pedir otra cita"]
  ];
  function canario() { return idioma === "es" && window.Canario && Canario.activo(); }
  function pintarRapidas() {
    if (!rapidas) return;
    rapidas.innerHTML = "";
    RAPIDAS[paso].forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip-btn chip-rapido"; b.textContent = t;
      b.addEventListener("click", function () { enviar(t); });
      rapidas.appendChild(b);
    });
  }
  function responder(texto) {
    var t = texto.toLowerCase();
    if (paso === 4) { paso = 0; datos = {}; }
    if (paso === 0) {
      if (/cu[aá]nto|precio|cuesta|tarifa/.test(t)) return canario() ? "Eso lo manda el negocio, mi niño: yo no me invento precios. Te dejo el recado y te lo confirman. ¿Quieres pedir cita?" : "Los precios los pone el negocio y yo no me los invento. Te dejo el recado y te lo confirman. ¿Quieres pedir cita?";
      if (/alem[aá]n|ingl[eé]s|franc[eé]s|idioma|deutsch|english/.test(t)) return "Sí, contesto en el idioma en que me escribas. ¿Quieres que te deje una cita pedida?";
      paso = 1;
      return canario() ? "Buenas. Ahora está cerrado, pero te dejo la cita pedida. ¿Qué día te viene bien?" : "Hola. El negocio está cerrado ahora, pero te dejo la cita pedida. ¿Qué día te viene bien?";
    }
    if (paso === 1) { datos.dia = texto.replace(/[.!?]+$/, ""); paso = 2; return "Apuntado: " + datos.dia.toLowerCase() + ". ¿A qué hora?"; }
    if (paso === 2) { datos.hora = texto.replace(/[.!?]+$/, ""); paso = 3; return "Perfecto. ¿A nombre de quién la dejo?"; }
    if (paso === 3) {
      datos.nombre = texto.replace(/^(me llamo|soy|mi nombre es)\s+/i, "").replace(/[.!?]+$/, "");
      paso = 4;
      return "Te dejo pedida la cita: " + datos.dia.toLowerCase() + ", " + datos.hora + ", a nombre de " + datos.nombre + ". Queda pendiente de que el negocio la confirme." + (canario() ? " Ahorita mismo se lo digo." : "") + " Esto es una demo.";
    }
    return "Esto es una demo. Pulsa «Pedir otra cita» para empezar de nuevo.";
  }
  var demoViva = false;
  function enviar(texto) {
    texto = (texto || "").trim();
    if (!texto) return;
    pausado = true;
    if (botonPausa) botonPausa.textContent = "Seguir";
    limpiarTiempo(); quitarEscribiendo();
    if (!demoViva) { demoViva = true; log.textContent = ""; paso = 0; datos = {}; }
    if (window.Canario && Canario.detectar(texto)) Canario.activar();
    pintar(["cliente", texto]);
    var resp = responder(texto);
    var puntos = document.createElement("div");
    puntos.className = "escribiendo"; puntos.setAttribute("aria-hidden", "true"); puntos.innerHTML = "<i></i><i></i><i></i>";
    if (!reducir) log.appendChild(puntos);
    pintarRapidas();
    if (rapidas) rapidas.classList.add("espera");
    setTimeout(function () {
      quitarEscribiendo();
      pintar(["bot", resp]);
      if (rapidas) rapidas.classList.remove("espera");
      log.scrollTop = log.scrollHeight;
    }, reducir ? 0 : 650);
  }
  if (prueba) {
    prueba.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var campo = document.getElementById("chat-texto");
      var texto = (campo.value || "").trim();
      campo.value = "";
      enviar(texto);
    });
  }
  pintarRapidas();
  var empezarOrig = empezar;
  empezar = function () { demoViva = false; paso = 0; datos = {}; pintarRapidas(); empezarOrig(); };

  empezar();
})();
