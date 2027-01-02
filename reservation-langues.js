/* Calculateur et formulaire de reservation en neerlandais et en anglais.
   Charge seulement avec ?lang=nl ou ?lang=en : la version francaise n'est pas concernee.
   Chaque ligne : texte francais affiche sur la page | neerlandais | anglais */
(function(){
if(!window.LANG)return;
var I=LANG==='nl'?1:2;
var D=[
["Tarification transparente","Duidelijke prijzen","Clear pricing"],
["Calculez votre tarif","Bereken uw prijs","Calculate your fare"],
["en temps réel","meteen","instantly"],
["Entrez vos adresses et obtenez un prix exact immédiatement. Aucune surprise à l'arrivée.","Vul uw adressen in en u ziet meteen de juiste prijs. Geen verrassingen achteraf.","Enter your addresses and get an exact price right away. No surprises on arrival."],
["Vous préférez consulter la grille complète ?","Liever de volledige prijslijst?","Prefer the full price list?"],
["Voir tous nos tarifs par commune","Bekijk al onze prijzen per gemeente (in het Frans)","See all our fares by town (in French)"],
["— Charleroi à partir de 60 € et Zaventem à partir de 80 € selon votre localité.","— Charleroi vanaf 60 € en Zaventem vanaf 80 €, afhankelijk van uw gemeente.","— Charleroi from €60 and Zaventem from €80 depending on your town."],
["De quoi avez-vous besoin ?","Wat hebt u nodig?","What do you need?"],
["✈️ Navette aéroport","✈️ Luchthavenvervoer","✈️ Airport transfer"],
["🚗 Trajet privé","🚗 Privérit","🚗 Private trip"],
["Zaventem, Charleroi ou tout autre aéroport — avec suivi de vol inclus.","Zaventem, Charleroi of een andere luchthaven — wij volgen uw vlucht op.","Zaventem, Charleroi or any other airport — flight tracking included."],
["Type de course","Soort rit","Type of trip"],
["→ Aller simple","→ Enkele rit","→ One way"],
["⇄ Aller-retour même jour","⇄ Heen en terug, zelfde dag","⇄ Return, same day"],
["⇄ Aller-retour date différente","⇄ Heen en terug, andere dag","⇄ Return, different day"],
["Votre vol","Uw vlucht","Your flight"],
["Vos deux adresses, le nombre de passagers, et vous voyez le prix tout de suite. Aucune surprise à l'arrivée.","Uw twee adressen, het aantal passagiers en u ziet meteen de prijs. Geen verrassingen achteraf.","Your two addresses, the number of passengers, and you see the price right away. No surprises on arrival."],
["Adresse ou aéroport","Adres of luchthaven","Address or airport"],
["Aller simple","Enkele rit","One way"],["Aller-retour","Heen en terug","Return"],["Choisir →","Kiezen →","Choose →"],
["Prix fixe TTC","Vaste prijs, taksen inbegrepen","Fixed price, taxes included"],
["💬 Une question ? Demander sur WhatsApp","💬 Een vraag? Stel ze via WhatsApp","💬 Any questions? Ask on WhatsApp"],
["Vous prenez l'avion ? Touchez Charleroi ou Zaventem sous l'adresse, pour avoir le bon prix.","Neemt u het vliegtuig? Tik op Charleroi of Zaventem onder het adres voor de juiste prijs.","Taking a flight? Tap Charleroi or Zaventem under the address to get the right price."],
["🚗 Trajet sans avion","🚗 Rit zonder vlucht","🚗 Trip without a flight"],["🛬 De l'aéroport à votre adresse","🛬 Van de luchthaven naar uw adres","🛬 From the airport to your address"],
["Valises et enfants","Koffers en kinderen","Luggage and children"],["Grandes valises *","Grote koffers *","Large suitcases *"],["Petites valises / cabine *","Kleine koffers / handbagage *","Small suitcases / cabin bags *"],
["Numéro de vol (si connu)","Vluchtnummer (indien bekend)","Flight number (if known)"],["Numéro de vol du 2e trajet (si connu)","Vluchtnummer 2e rit (indien bekend)","Flight number, 2nd trip (if known)"],["🚗 Trajet privé : gare, restaurant, hôpital, soirée…","🚗 Privérit: station, restaurant, ziekenhuis, avondje uit…","🚗 Private trip: station, restaurant, hospital, evening out…"],["Mettez simplement vos deux adresses, le prix s'adapte tout seul.","Vul gewoon uw twee adressen in, de prijs past zich vanzelf aan.","Just enter your two addresses, the price adapts automatically."],["Il manque l'aéroport : touchez Charleroi ou Zaventem sous une adresse, ou écrivez-en un autre.","De luchthaven ontbreekt: tik op Charleroi of Zaventem onder een adres, of vul een andere in.","The airport is missing: tap Charleroi or Zaventem under an address, or type another one."],["Pas d'avion ? Choisissez « Trajet privé » en haut.","Geen vlucht? Kies bovenaan « Privérit ».","No flight? Choose “Private trip” at the top."],["→ Aller simple","→ Enkele rit","→ One way"],["⇄ Aller-retour","⇄ Heen en terug","⇄ Return"],
["Combien de temps avant le vol voulez-vous être à l'aéroport ? *","Hoe lang voor uw vlucht wilt u op de luchthaven zijn? *","How long before your flight do you want to be at the airport? *"],
["1h30 avant","1u30 ervoor","1h30 before"],["2h00 avant (conseillé)","2u00 ervoor (aanbevolen)","2h00 before (recommended)"],["2h30 avant","2u30 ervoor","2h30 before"],["3h00 avant (vols lointains)","3u00 ervoor (verre vluchten)","3h00 before (long-haul flights)"],
["Numéro de vol *","Vluchtnummer *","Flight number *"],["Numéro de vol retour *","Vluchtnummer terugvlucht *","Return flight number *"],
["Je n'ai pas encore mon numéro de vol","Ik heb mijn vluchtnummer nog niet","I don't have my flight number yet"],
["Je ne connais pas encore mon vol de retour","Ik ken mijn terugvlucht nog niet","I don't know my return flight yet"],["Je ne connais pas encore l'heure du retour","Ik ken het uur van de terugrit nog niet","I don't know the return time yet"],
["Au retour, déposez-moi à une autre adresse","Breng mij bij de terugrit naar een ander adres","On the way back, take me to a different address"],["Au retour, venez me chercher à une autre adresse","Haal mij voor de terugrit op een ander adres op","For the return, pick me up at a different address"],
["Aller : vers l'aéroport","Heen: naar de luchthaven","Outbound: to the airport"],["Retour : depuis l'aéroport","Terug: van de luchthaven","Return: from the airport"],["Aller : de l'aéroport à votre adresse","Heen: van de luchthaven naar uw adres","Outbound: from the airport to your address"],["Retour : vers l'aéroport","Terug: naar de luchthaven","Return: to the airport"],
["Date du vol retour *","Datum van uw terugvlucht *","Return flight date *"],["Heure de décollage du vol retour *","Vertrekuur van uw terugvlucht *","Return flight take-off time *"],["Date du vol retour","Datum van uw terugvlucht","Return flight date"],["Heure de décollage du vol retour","Vertrekuur van uw terugvlucht","Return flight take-off time"],
["Prix aller-retour","Prijs heen en terug","Return price"],["À l'aéroport","Op de luchthaven","At the airport"],
["Indiquez la date du retour.","Vul de datum van de terugrit in.","Please enter the return date."],["Le retour ne peut pas être avant l'aller.","De terugrit kan niet vóór de heenrit zijn.","The return cannot be before the outbound trip."],
["L'aller et le retour ont la même date et la même heure. Si vous n'avez pas besoin du retour, touchez « Modifier le trajet » et choisissez « Aller simple ».","Heen- en terugrit hebben dezelfde datum en hetzelfde uur. Hebt u geen terugrit nodig? Tik op « Rit wijzigen » en kies « Enkele rit ».","The outbound and return trips have the same date and time. If you don't need the return, tap “Change the trip” and choose “One way”."],
["Choisissez combien de temps à l'avance vous voulez être à l'aéroport.","Kies hoe lang op voorhand u op de luchthaven wilt zijn.","Please choose how long before the flight you want to be at the airport."],
["Indiquez le numéro de vol, ou cochez la case juste en dessous.","Vul het vluchtnummer in of vink het vakje hieronder aan.","Please enter the flight number, or tick the box just below."],["Indiquez le numéro de vol retour, ou cochez la case juste en dessous.","Vul het nummer van uw terugvlucht in of vink het vakje hieronder aan.","Please enter the return flight number, or tick the box just below."],
["(ski, vélo, minivan, remarque...)","(ski, fiets, minibus, opmerking...)","(ski, bike, minivan, remarks...)"],
["Choisissez","Kies","Please choose"],["Indiquez le nombre, ou « Aucune ».","Kies het aantal of « Geen ».","Please choose a number, or “None”."],["aucune valise","geen koffers","no suitcases"],
["🚐 Il faut un minivan pour toutes ces valises : le prix ci-dessus est adapté.","🚐 Voor al deze koffers is een minibus nodig: de prijs hierboven is aangepast.","🚐 All these suitcases need a minivan: the price above has been updated."],
["(marge, ski, vélo, minivan, remarque...)","(marge, ski, fiets, minibus, opmerking...)","(margin, ski, bike, minivan, remarks...)"],
["Ce trajet se fait à une autre adresse","Deze rit gaat naar een ander adres","This trip uses a different address"],["Autre adresse *","Ander adres *","Other address *"],
["✈️ Je pars (décollage)","✈️ Ik vertrek (opstijgen)","✈️ I'm leaving (take-off)"],
["🛬 Je reviens (atterrissage)","🛬 Ik kom aan (landing)","🛬 I'm arriving (landing)"],
["Vous atterrissez d'abord, puis nous vous reconduisons à l'aéroport. Pour rentrer seulement chez vous, choisissez « Aller simple ».","U landt eerst en later brengen wij u terug naar de luchthaven. Wilt u alleen naar huis gebracht worden? Kies dan « Enkele rit ».","You land first, and later we take you back to the airport. If you only need a ride from the airport, choose “One way”."],
["Date","Datum","Date"],
["Où venons-nous vous chercher ?","Waar halen wij u op?","Where shall we pick you up?"],
["Vers quel aéroport ?","Naar welke luchthaven?","Which airport are you going to?"],
["À quel aéroport atterrissez-vous ?","Op welke luchthaven landt u?","Which airport do you land at?"],
["Où vous déposons-nous ?","Waar brengen wij u naartoe?","Where shall we take you?"],
["+ Valises ou minivan (facultatif)","+ Koffers of minibus (niet verplicht)","+ Suitcases or minivan (optional)"],
["Vos coordonnées","Uw gegevens","Your details"],["Email (facultatif)","E-mail (niet verplicht)","Email (optional)"],
["Modifier le trajet","Rit wijzigen","Change the trip"],
["Heure de décollage","Vertrekuur van uw vlucht","Take-off time"],
["Heure d'atterrissage","Landingsuur","Landing time"],
["Heure de décollage (2e trajet)","Vertrekuur van uw vlucht (2e rit)","Take-off time (2nd trip)"],
["Adresse de départ","Vertrekadres","Pick-up address"],
["Adresse d'arrivée","Aankomstadres","Drop-off address"],
["↩ Retour même jour","↩ Terugrit dezelfde dag","↩ Return the same day"],
["Heure d'atterrissage au retour","Landingsuur bij terugkeer","Landing time on return"],
["Heure de prise en charge","Ophaaluur","Pick-up time"],
["Heure de prise en charge au retour","Ophaaluur voor de terugrit","Pick-up time for the return"],
["🏠 Même adresses (inversées)","🏠 Zelfde adressen (omgekeerd)","🏠 Same addresses (reversed)"],
["🔁 Mêmes adresses (inversées)","🔁 Zelfde adressen (omgekeerd)","🔁 Same addresses (reversed)"],
["✏️ Adresses différentes","✏️ Andere adressen","✏️ Different addresses"],
["Lieu de récupération (retour)","Ophaaladres (terugrit)","Pick-up place (return)"],
["↩ Trajet retour","↩ Terugrit","↩ Return trip"],
["Date de retour","Datum terugrit","Return date"],
["Départ retour","Vertrek terugrit","Return pick-up"],
["Arrivée retour","Aankomst terugrit","Return drop-off"],
["Véhicule","Voertuig","Vehicle"],
["🚗 Berline (1-3 pers.)","🚗 Berline (1-3 pers.)","🚗 Saloon car (1-3 people)"],
["🚐 Minivan (à partir de +15€, 4-7 pers.)","🚐 Minibus (vanaf +15€, 4-7 pers.)","🚐 Minivan (from +€15, 4-7 people)"],
["Berline","Berline","Saloon car"],["Minivan","Minibus","Minivan"],
["Passagers","Passagiers","Passengers"],
["Grandes valises","Grote koffers","Large suitcases"],
["Petites valises / cabine","Kleine koffers / handbagage","Small suitcases / cabin bags"],
["Aucune","Geen","None"],["Aucun","Geen","None"],
["Calculer le prix","Prijs berekenen","Calculate the price"],
["⏳ Calcul en cours...","⏳ Even berekenen...","⏳ Calculating..."],
["⏳ Calcul de la distance...","⏳ Afstand berekenen...","⏳ Calculating the distance..."],
["Votre tarif","Uw prijs","Your fare"],
["Prix fixe, toutes taxes comprises","Vaste prijs, alle taksen inbegrepen","Fixed price, all taxes included"],
["Réserver ce trajet →","Deze rit reserveren →","Book this trip →"],
["💬 Demander sur WhatsApp","💬 Vragen via WhatsApp","💬 Ask on WhatsApp"],
["Tarifs fixes · Prix identique nuit et week-end · Péages et parking compris","Vaste prijzen · Zelfde prijs 's nachts en in het weekend · Tol en parking inbegrepen","Fixed fares · Same price at night and weekends · Tolls and parking included"],
["Restaurant, gare, hôpital, rendez-vous, soirée — d'une adresse à une autre, dans un rayon de 40 km. À partir de 45 € l'aller.","Restaurant, station, ziekenhuis, afspraak, avondje uit — van adres naar adres, binnen een straal van 40 km. Vanaf 45 € per enkele rit.","Restaurant, station, hospital, appointment, evening out — door to door, within 40 km. From €45 one way."],
["Aller simple ou aller-retour ?","Enkele rit of heen en terug?","One way or return?"],
["⇄ Aller-retour","⇄ Heen en terug","⇄ Return"],
["✈️ D'abord vers l'aéroport","✈️ Eerst naar de luchthaven","✈️ To the airport first"],
["🛬 D'abord depuis l'aéroport","🛬 Eerst van de luchthaven","🛬 From the airport first"],
["🚐 Minivan requis pour 4 passagers et plus.","🚐 Minibus nodig vanaf 4 passagiers.","🚐 A minivan is needed for 4 passengers or more."],
["🚐 Minivan requis pour 4 grandes valises et plus.","🚐 Minibus nodig vanaf 4 grote koffers.","🚐 A minivan is needed for 4 large suitcases or more."],
["🚐 Minivan requis : 3 passagers + 3 grandes valises dépasse la capacité de la Berline.","🚐 Minibus nodig: 3 passagiers + 3 grote koffers passen niet in de berline.","🚐 Minivan needed: 3 passengers + 3 large suitcases do not fit in the saloon car."],
["⚠️ Limite Berline : la 3ème valise voyagera sur la banquette arrière.","⚠️ Maximum voor de berline: de 3e koffer reist mee op de achterbank.","⚠️ Saloon car limit: the 3rd suitcase will travel on the back seat."],
["Aller-retour date différente :","Heen en terug op een andere dag:","Return on a different day:"],
["Acompte à l'aller, solde au retour.","Voorschot bij de heenrit, saldo bij de terugrit.","Deposit on the first trip, balance on the return."],
["✓ Inclus dans le prix :","✓ Inbegrepen in de prijs:","✓ Included in the price:"],
["🏠 Prise en charge à domicile · ✈️ Dépôt à l'aéroport","🏠 Ophaling aan huis · ✈️ Afzetten aan de luchthaven","🏠 Pick-up at your door · ✈️ Drop-off at the airport"],
["🚶 Accompagnement jusqu'au terminal · 🕐 Attente & accompagnement au retour","🚶 Begeleiding tot aan de terminal · 🕐 Wachten en begeleiding bij terugkeer","🚶 Escort to the terminal · 🕐 Waiting and escort on return"],
["💧 Bouteilles d'eau offertes aller & retour","💧 Gratis flesje water, heen en terug","💧 Free bottled water both ways"],
["Trajet privé","Privérit","Private trip"],
["Aller-retour : deux prises en charge, sans frais d'attente.","Heen en terug: twee ophalingen, zonder wachtkosten.","Return: two pick-ups, no waiting fee."],
["🏠 Prise en charge à l'adresse de votre choix","🏠 Ophaling op het adres van uw keuze","🏠 Pick-up at the address of your choice"],
["🕐 Aucun frais d'attente si nous vous ramenons","🕐 Geen wachtkosten als wij u terugbrengen","🕐 No waiting fee if we take you back"],
["💶 Péages et parking compris · Prix identique nuit et week-end","💶 Tol en parking inbegrepen · Zelfde prijs 's nachts en in het weekend","💶 Tolls and parking included · Same price at night and weekends"],
["Ex: Rue Saint-Éloi, Carnières...","Bv. Kerkstraat 12, Halle","E.g. Grand Place 1, Mons"],
["Ex: Brussels Airport, Zaventem...","Bv. Brussels Airport, Zaventem","E.g. Brussels Airport, Zaventem"],
["Ex: Brussels Airport...","Bv. Brussels Airport","E.g. Brussels Airport"],
["Ex: Carnières, Mons...","Bv. Bergen, Halle","E.g. Mons, Binche"],
["Réservation","Reservatie","Booking"],["Réservez votre","Reserveer nu","Book your"],["trajet maintenant","uw rit","trip now"],
["Remplissez le formulaire et nous vous confirmons dans les plus brefs délais avec le prix exact et l'heure de prise en charge.","Vul het formulier in en wij bevestigen zo snel mogelijk de juiste prijs en het ophaaluur.","Fill in the form and we will confirm the exact price and pick-up time as soon as possible."],
["Téléphone","Telefoon","Phone"],["Message direct","Rechtstreeks bericht","Direct message"],["Email","E-mail","Email"],["E-mail","E-mail","Email"],
["Disponibilité","Beschikbaarheid","Availability"],["7j/7 · 24h/24","7 dagen op 7 · 24 uur op 24","7 days a week · 24 hours a day"],
["Ne pas remplir","Niet invullen","Do not fill in"],
["Prénom *","Voornaam *","First name *"],["Nom *","Naam *","Last name *"],["Téléphone *","Telefoon *","Phone *"],
["Combien de trajets ?","Hoeveel ritten?","How many trips?"],["→ Un seul trajet","→ Eén rit","→ One trip"],["⇄ Aller-retour (2 trajets)","⇄ Heen en terug (2 ritten)","⇄ Return (2 trips)"],
["Votre trajet","Uw rit","Your trip"],["Votre premier trajet","Uw eerste rit","Your first trip"],
["✈️ Vers l'aéroport","✈️ Naar de luchthaven","✈️ To the airport"],["🛬 Depuis l'aéroport","🛬 Van de luchthaven","🛬 From the airport"],["🚗 Sans avion","🚗 Zonder vlucht","🚗 No flight"],
["Nous vous conduisons à l'aéroport pour votre départ.","Wij brengen u naar de luchthaven voor uw vertrek.","We take you to the airport for your departure."],
["Nous vous conduisons à l'aéroport, puis nous venons vous rechercher à votre retour.","Wij brengen u naar de luchthaven en halen u weer op bij uw terugkeer.","We take you to the airport, then pick you up when you come back."],
["Nous venons vous chercher à l'aéroport : nous suivons votre vol et vous attendons à la sortie.","Wij halen u op aan de luchthaven: we volgen uw vlucht en wachten u op bij de uitgang.","We pick you up at the airport: we track your flight and wait for you at the exit."],
["Vous atterrissez d'abord, puis nous vous reconduisons à l'aéroport plus tard. Vous voulez seulement rentrer chez vous ? Choisissez « Aller simple ».","U landt eerst en later brengen wij u terug naar de luchthaven. Wilt u alleen naar huis gebracht worden? Kies dan « Enkele rit ».","You land first, and later we take you back to the airport. Do you only need a ride from the airport? Choose “One way”."],
["Gare, restaurant, hôpital, rendez-vous… sans vol à prendre.","Station, restaurant, ziekenhuis, afspraak… zonder vlucht.","Station, restaurant, hospital, appointment… no flight involved."],
["Vers l'aéroport","Naar de luchthaven","To the airport"],["Retour de l'aéroport","Terug van de luchthaven","Back from the airport"],["De l'aéroport à votre adresse","Van de luchthaven naar uw adres","From the airport to your address"],["Aller","Heenrit","Outbound"],["Retour","Terugrit","Return"],
["Où venons-nous vous chercher ? *","Waar mogen we u ophalen? *","Where shall we pick you up? *"],["Aéroport de destination *","Naar welke luchthaven? *","Which airport? *"],
["Tapez puis choisissez votre adresse dans la liste. Sinon, écrivez bien la commune.","Typ en kies uw adres in de lijst. Staat het er niet bij? Vermeld dan zeker de gemeente.","Type, then choose your address from the list. If it is not there, be sure to include the town."],
["Date du départ *","Vertrekdatum *","Departure date *"],["Heure de décollage *","Vertrekuur van uw vlucht *","Take-off time *"],["Numéro de vol","Vluchtnummer","Flight number"],
["Date du retour *","Datum van terugkeer *","Return date *"],["Heure d'atterrissage au retour *","Landingsuur bij terugkeer *","Landing time on return *"],
["Je ne connais pas encore l'heure de ce trajet","Ik ken het uur van deze rit nog niet","I don't know the time of this trip yet"],["Numéro de vol (2e trajet)","Vluchtnummer (2e rit)","Flight number (2nd trip)"],
["À quel aéroport atterrissez-vous ? *","Op welke luchthaven landt u? *","Which airport do you land at? *"],["Où vous déposons-nous ? *","Waar mogen we u afzetten? *","Where shall we drop you off? *"],
["Date d'atterrissage *","Landingsdatum *","Landing date *"],["Heure d'atterrissage *","Landingsuur *","Landing time *"],["Date de votre départ *","Datum van uw vertrek *","Date of your departure *"],
["Adresse de départ *","Vertrekadres *","Pick-up address *"],["Adresse d'arrivée *","Aankomstadres *","Drop-off address *"],["Date *","Datum *","Date *"],["Heure de prise en charge *","Ophaaluur *","Pick-up time *"],["Heure de prise en charge au retour *","Ophaaluur voor de terugrit *","Pick-up time for the return *"],
["Passagers *","Passagiers *","Passengers *"],["+ Options supplémentaires","+ Extra opties","+ More options"],["(bagages, marge, siège bébé, véhicule...)","(bagage, marge, kinderzitje, voertuig...)","(luggage, extra time, child seat, vehicle...)"],
["Marge souhaitée avant vol","Hoe lang voor uw vlucht wilt u er zijn?","How long before your flight do you want to arrive?"],
["1h30 — Vols court-courriers","1u30 — Korte vluchten","1h30 — Short-haul flights"],["2h00 — Standard recommandé","2u00 — Aanbevolen","2h00 — Recommended"],["2h30 — Vols long-courriers","2u30 — Lange vluchten","2h30 — Long-haul flights"],["3h00 — Grande précaution","3u00 — Extra zekerheid","3h00 — Extra safe"],
["⚠️ Prévoyez plus de temps aux heures de pointe","⚠️ Voorzie meer tijd tijdens de spits","⚠️ Allow more time at rush hour"],
["Équipement supplémentaire","Extra uitrusting","Extra equipment"],["Matériel ski / sport","Ski- / sportmateriaal","Ski / sports equipment"],["Vélo","Fiets","Bicycle"],
["Siège bébé / enfant","Baby- / kinderzitje","Baby / child seat"],["Pas besoin","Niet nodig","Not needed"],["1 siège bébé (0-13 kg)","1 babyzitje (0-13 kg)","1 baby seat (0-13 kg)"],["2 sièges bébés","2 babyzitjes","2 baby seats"],["1 siège enfant (15-36 kg)","1 kinderzitje (15-36 kg)","1 child seat (15-36 kg)"],["2 sièges enfants","2 kinderzitjes","2 child seats"],["1 réhausseur (22-36 kg)","1 zitverhoger (22-36 kg)","1 booster seat (22-36 kg)"],["Combinaison (précisez en notes)","Combinatie (vermeld bij opmerkingen)","Combination (please specify in the notes)"],
["Véhicule préféré","Gewenst voertuig","Preferred vehicle"],["Automatique selon passagers","Automatisch volgens aantal passagiers","Automatic, based on passengers"],["Berline — max 3 passagers","Berline — max. 3 passagiers","Saloon car — max 3 passengers"],["Minivan (à partir de +15€) — max 7 passagers","Minibus (vanaf +15€) — max. 7 passagiers","Minivan (from +€15) — max 7 passengers"],
["Notes supplémentaires","Opmerkingen","Additional notes"],["Informations complémentaires, demandes spéciales...","Extra informatie, speciale wensen...","Additional information, special requests..."],
["Vérifier ma demande →","Mijn aanvraag nakijken →","Check my request →"],
["Vous verrez un résumé avant l'envoi. Nous vous recontactons dès que possible par téléphone ou WhatsApp pour confirmer la disponibilité et votre réservation au tarif indiqué.","U ziet eerst een overzicht. Daarna nemen wij zo snel mogelijk contact op via telefoon of WhatsApp om de beschikbaarheid en uw reservatie aan de vermelde prijs te bevestigen.","You will see a summary first. We will then contact you as soon as possible by phone or WhatsApp to confirm availability and your booking at the price shown."],
["Rue, numéro et commune","Straat, nummer en gemeente","Street, number and town"],["Ex : Aéroport de Charleroi","Bv. Charleroi Airport","E.g. Charleroi Airport"],["Ex: FR1234 — pour suivre un éventuel retard","Bv. FR1234 — om vertraging op te volgen","E.g. FR1234 — so we can track any delay"],["Ex: SN3725","Bv. SN3725","E.g. SN3725"],
["💬 Confirmer sur WhatsApp","💬 Bevestigen via WhatsApp","💬 Confirm on WhatsApp"],
/* resume */
["Vérifiez votre demande","Kijk uw aanvraag na","Check your request"],["Elle n'est pas encore envoyée.","Ze is nog niet verstuurd.","It has not been sent yet."],
["Départ","Vertrek","From"],["Arrivée","Aankomst","To"],["Vol","Vlucht","Flight"],["Nom","Naam","Name"],["Bagages","Bagage","Luggage"],["Siège enfant","Kinderzitje","Child seat"],["Notes","Opmerkingen","Notes"],["Vous","Uw gegevens","Your details"],["Prix","Prijs","Price"],
["à nous communiquer","nog door te geven","to be confirmed"],["aucun indiqué","niet opgegeven","none given"],["non demandé","niet gevraagd","not requested"],
["Prix pour les 2 trajets","Prijs voor de 2 ritten","Price for both trips"],["Calcul en cours…","Even berekenen…","Calculating…"],
["Estimation : nous vous confirmons le prix fixe.","Schatting: wij bevestigen u de vaste prijs.","Estimate: we will confirm the fixed price."],["Nous vous donnons le prix fixe en vous recontactant.","Wij geven u de vaste prijs wanneer we contact opnemen.","We will give you the fixed price when we contact you."],
["Il n'y a pas de numéro de maison dans l'adresse de départ. Ajoutez-le si possible.","Er staat geen huisnummer in het vertrekadres. Voeg het toe als dat kan.","There is no house number in the pick-up address. Please add it if possible."],
["Il n'y a pas de numéro de maison dans l'adresse d'arrivée. Ajoutez-le si possible.","Er staat geen huisnummer in het aankomstadres. Voeg het toe als dat kan.","There is no house number in the drop-off address. Please add it if possible."],
["Votre trajet est dans moins de 24 heures : appelez-nous aussi au","Uw rit is binnen 24 uur: bel ons ook op","Your trip is in less than 24 hours: please also call us on"],
["Confirmer et envoyer ma demande","Bevestigen en versturen","Confirm and send my request"],["← Modifier","← Wijzigen","← Edit"],["WhatsApp s'ouvrira ensuite avec le même résumé.","Daarna opent WhatsApp met hetzelfde overzicht.","WhatsApp will then open with the same summary."],["Envoi en cours...","Bezig met versturen...","Sending..."],
["Demande envoyée !","Aanvraag verstuurd!","Request sent!"],["💬 Envoyer aussi sur WhatsApp","💬 Ook via WhatsApp versturen","💬 Also send on WhatsApp"],["💬 Envoyer sur WhatsApp","💬 Versturen via WhatsApp","💬 Send on WhatsApp"],["📞 Appeler","📞 Bellen","📞 Call"],
["Merci ! Nous vous recontactons très rapidement par téléphone ou WhatsApp pour confirmer votre réservation.","Bedankt! Wij nemen heel snel contact op via telefoon of WhatsApp om uw reservatie te bevestigen.","Thank you! We will contact you very soon by phone or WhatsApp to confirm your booking."],
["Demande préparée, mais l'envoi automatique a échoué","Uw aanvraag is klaar, maar het automatisch versturen is mislukt","Your request is ready, but it could not be sent automatically"],
["Pas d'inquiétude : une fenêtre WhatsApp vient de s'ouvrir avec tous vos détails pré-remplis — merci de cliquer sur Envoyer pour que votre demande nous parvienne bien. Vous pouvez aussi nous appeler directement.","Geen zorgen: WhatsApp is geopend met al uw gegevens. Druk op Versturen zodat uw aanvraag bij ons aankomt. U kunt ons ook gewoon bellen.","Don't worry: WhatsApp has opened with all your details filled in. Please press Send so that your request reaches us. You can also call us directly."],
["€ est celui que vous paierez.","€ is wat u betaalt.","€ is what you will pay."],
/* erreurs */
["Indiquez votre prénom.","Vul uw voornaam in.","Please enter your first name."],["Indiquez votre nom.","Vul uw naam in.","Please enter your last name."],
["Indiquez un numéro complet : nous vous confirmons la course par téléphone ou WhatsApp.","Vul een volledig nummer in: wij bevestigen uw rit via telefoon of WhatsApp.","Please enter a full number: we confirm your trip by phone or WhatsApp."],
["Cette adresse e-mail semble incomplète.","Dit e-mailadres lijkt onvolledig.","This email address looks incomplete."],
["Indiquez une adresse.","Vul een adres in.","Please enter an address."],
["Quel aéroport ? Écrivez par exemple « Aéroport de Charleroi ».","Welke luchthaven? Schrijf bijvoorbeeld « Charleroi Airport ».","Which airport? For example, write “Charleroi Airport”."],
["L'adresse d'arrivée est la même que celle de départ.","Het aankomstadres is hetzelfde als het vertrekadres.","The drop-off address is the same as the pick-up address."],
["Vous partez d'un aéroport : choisissez « Je reviens (atterrissage) » plus haut, ou corrigez cette adresse.","U vertrekt vanaf een luchthaven: kies hierboven « Ik kom aan (landing) » of verbeter dit adres.","You are leaving from an airport: choose “I'm arriving (landing)” above, or correct this address."],
["Vous allez vers un aéroport : choisissez « Je pars (décollage) » plus haut, ou corrigez cette adresse.","U gaat naar een luchthaven: kies hierboven « Ik vertrek (opstijgen) » of verbeter dit adres.","You are going to an airport: choose “I'm leaving (take-off)” above, or correct this address."],
["Indiquez la date.","Vul de datum in.","Please enter the date."],["Cette date est déjà passée.","Deze datum is al voorbij.","This date has already passed."],["Indiquez l'heure.","Vul het uur in.","Please enter the time."],["Cette heure est déjà passée.","Dit uur is al voorbij.","This time has already passed."],
["Indiquez la date du deuxième trajet.","Vul de datum van de tweede rit in.","Please enter the date of the second trip."],["Le deuxième trajet ne peut pas être avant le premier.","De tweede rit kan niet vóór de eerste zijn.","The second trip cannot be before the first."],
["Indiquez l'heure, ou cochez la case juste en dessous.","Vul het uur in of vink het vakje hieronder aan.","Please enter the time, or tick the box just below."],
["Vos deux trajets ont la même date et la même heure. Si vous n'avez besoin que d'un trajet, choisissez « Un seul trajet » plus haut. ","Uw twee ritten hebben dezelfde datum en hetzelfde uur. Hebt u maar één rit nodig? Kies dan hierboven « Eén rit ».","Both trips have the same date and time. If you only need one trip, choose “One trip” above."],
/* alertes du calculateur */
["Veuillez entrer les adresses de départ et d'arrivée.","Vul het vertrek- en aankomstadres in.","Please enter the pick-up and drop-off addresses."],
["Plusieurs communes ont des rues du même nom : sans la commune, le prix serait faux.","Dezelfde straatnaam bestaat in verschillende gemeenten: zonder gemeente klopt de prijs niet.","Several towns have streets with the same name: without the town, the price would be wrong."],
["Nous n'avons pas pu situer l'adresse de départ.","Wij konden het vertrekadres niet vinden.","We could not find the pick-up address."],["Nous n'avons pas pu situer l'adresse d'arrivée.","Wij konden het aankomstadres niet vinden.","We could not find the drop-off address."],
["Choisissez-la dans la liste qui s'affiche pendant la frappe, ou appelez-nous au 0471 69 26 50 ou 0472 72 91 10 : nous vous donnons le prix tout de suite.","Kies het in de lijst die tijdens het typen verschijnt, of bel ons op 0471 69 26 50 of 0472 72 91 10: wij geven u meteen de prijs.","Choose it from the list that appears as you type, or call us on 0471 69 26 50 or 0472 72 91 10: we will give you the price straight away."],
["Vérifiez que vous avez bien sélectionné vos adresses dans la liste déroulante. Si le trajet est réellement aussi long, appelez-nous au 0471 69 26 50 ou 0472 72 91 10 pour un devis sur mesure.","Kijk na of u uw adressen in de lijst hebt gekozen. Is de rit echt zo lang? Bel ons op 0471 69 26 50 of 0472 72 91 10 voor een offerte op maat.","Please check that you chose your addresses from the list. If the trip really is that long, call us on 0471 69 26 50 or 0472 72 91 10 for a tailored quote."],
["Nous n'avons pas pu situer l'adresse du trajet retour. Choisissez-la dans la liste qui s'affiche pendant la frappe, ou appelez-nous au 0471 69 26 50 ou 0472 72 91 10.","Wij konden het adres van de terugrit niet vinden. Kies het in de lijst die tijdens het typen verschijnt, of bel ons op 0471 69 26 50 of 0472 72 91 10.","We could not find the return address. Choose it from the list that appears as you type, or call us on 0471 69 26 50 or 0472 72 91 10."],
["Le trajet retour semble anormalement long. Vérifiez son adresse, ou appelez-nous au 0471 69 26 50 ou 0472 72 91 10.","De terugrit lijkt abnormaal lang. Kijk het adres na of bel ons op 0471 69 26 50 of 0472 72 91 10.","The return trip seems unusually long. Check the address, or call us on 0471 69 26 50 or 0472 72 91 10."],
["Pour ce trajet, contactez-nous directement au 0471 69 26 50 ou 0472 72 91 10 : nous établirons un devis sur mesure.","Bel ons voor deze rit op 0471 69 26 50 of 0472 72 91 10: wij maken een offerte op maat.","For this trip, please call us on 0471 69 26 50 or 0472 72 91 10 for a tailored quote."],
["Impossible de calculer la distance. Vérifiez les adresses ou contactez-nous au 0471 69 26 50 ou 0472 72 91 10.","De afstand kan niet worden berekend. Kijk de adressen na of bel ons op 0471 69 26 50 of 0472 72 91 10.","The distance could not be calculated. Check the addresses or call us on 0471 69 26 50 or 0472 72 91 10."],
/* liste d'adresses */
["🔎 Recherche des adresses…","🔎 Adressen zoeken…","🔎 Searching for addresses…"],["Adresse introuvable. Essayez avec la commune (ex. « Rue de Mons, Binche »).","Adres niet gevonden. Probeer met de gemeente erbij (bv. « Kerkstraat, Halle »).","Address not found. Try adding the town (e.g. “Rue de Mons, Binche”)."],
["Votre adresse n'est pas dans la liste ? Continuez simplement : votre adresse sera localisée au calcul du prix. Ou appelez-nous au","Staat uw adres niet in de lijst? Ga gewoon verder: wij zoeken het op bij de prijsberekening. Of bel ons op","Is your address not in the list? Just carry on: it will be located when the price is calculated. Or call us on"],
["Continuez simplement : votre adresse sera localisée au calcul du prix. Ou appelez-nous au","Ga gewoon verder: uw adres wordt opgezocht bij de prijsberekening. Of bel ons op","Just carry on: your address will be located when the price is calculated. Or call us on"],
["Aéroport","Luchthaven","Airport"],["Gare","Station","Station"],["Commune (centre)","Gemeente (centrum)","Town (centre)"],["Commune (centre) — adresse exacte à confirmer","Gemeente (centrum) — juist adres te bevestigen","Town (centre) — exact address to be confirmed"],["Déjà utilisée","Eerder gebruikt","Used before"],
/* cookies, pied de page */
["Nous utilisons des cookies pour mesurer l'audience du site (Google Analytics). Vous pouvez accepter ou refuser à tout moment.","Wij gebruiken cookies om het bezoek aan de site te meten (Google Analytics). U kunt altijd aanvaarden of weigeren.","We use cookies to measure site traffic (Google Analytics). You can accept or refuse at any time."],
["En savoir plus","Meer weten (in het Frans)","Learn more (in French)"],["Refuser","Weigeren","Refuse"],["Accepter","Aanvaarden","Accept"],
["Transport privé Hainaut · Navette Zaventem · Navette Charleroi","Privévervoer Henegouwen · Zaventem · Charleroi","Private transport Hainaut · Zaventem · Charleroi"],
["Mentions légales","Wettelijke vermeldingen (in het Frans)","Legal notice (in French)"],["Politique de confidentialité","Privacybeleid (in het Frans)","Privacy policy (in French)"],["Confidentialité","Privacy (in het Frans)","Privacy (in French)"],["© 2026 Facciolini Mobility — Carnières, Belgique","© 2026 Facciolini Mobility — Carnières, België","© 2026 Facciolini Mobility — Carnières, Belgium"]
];
var N=LANG==='nl';
/* textes avec un nombre, un prix ou un prenom */
var P=[
[/^(\d) passagers?$/,function(m){return m[1]+(N?' passagier'+(m[1]>1?'s':''):' passenger'+(m[1]>1?'s':''));}],
[/^(\d) passagers — Minivan \(à partir de \+15€\)$/,function(m){return m[1]+(N?' passagiers — Minibus (vanaf +15€)':' passengers — Minivan (from +€15)');}],
[/^((?:\d\+? (?:grandes?|petites?) valises?|Matériel ski \/ sport|Vélo)(?:, )?)+$/,function(m){return m[0].split(', ').map(valise).join(', ');}],
[/^Trajet ([12]) : (.+)$/,function(m){return (N?'Rit ':'Trip ')+m[1]+': '+tr(m[2]);}],
[/^(.+) · Prix fixe TTC$/,function(m){var t={'Aller simple':['Enkele rit','One way'],'Aller-retour même jour':['Heen en terug, zelfde dag','Return, same day'],'Aller-retour date différente':['Heen en terug, andere dag','Return, different day'],'Trajet privé aller-retour':['Privérit heen en terug','Private return trip'],'Trajet privé':['Privérit','Private trip']}[m[1]];return (t?t[I-1]:m[1])+(N?' · Vaste prijs, taksen inbegrepen':' · Fixed price, taxes included');}],
[/^· prise en charge (\d+) € \(zone (éloignée|proche)\) \+ (\d+) km$/,function(m){return N?'· ophaling '+m[1]+' € ('+(m[2]==='proche'?'dichtbij':'verder weg')+') + '+m[3]+' km':'· pick-up €'+m[1]+' ('+(m[2]==='proche'?'nearby':'further away')+') + '+m[3]+' km';}],
[/^📍 Distance : (\d+) km · Durée estimée : (.+)$/,function(m){return (N?'📍 Afstand: ':'📍 Distance: ')+m[1]+' km · '+(N?'Geschatte duur: ':'Estimated time: ')+m[2];}],
[/^Il manque la commune\. .*\(ex\. « (.*) »\)\.$/,function(m){return N?'De gemeente ontbreekt. Kies uw adres in de lijst of voeg de gemeente toe (bv. « '+m[1]+' »).':'The town is missing. Choose your address from the list, or add the town at the end (e.g. “'+m[1]+'”).';}],
[/^La distance calculée \((\d+) km\) semble anormale\.$/,function(m){return N?'De berekende afstand ('+m[1]+' km) lijkt niet te kloppen.':'The calculated distance ('+m[1]+' km) seems wrong.';}],
[/^Ce départ est situé à plus de (\d+) km de notre base\.$/,function(m){return N?'Dit vertrekadres ligt op meer dan '+m[1]+' km van onze standplaats.':'This pick-up address is more than '+m[1]+' km from our base.';}],
[/^Merci (.*) ! Nous vous recontactons très rapidement par téléphone ou WhatsApp pour confirmer votre réservation( et vous donner votre tarif fixe\.|\. Le tarif annoncé de)$/,function(m){var f=/fixe/.test(m[2]);
  return N?'Bedankt '+m[1]+'! Wij nemen heel snel contact op via telefoon of WhatsApp om uw reservatie te bevestigen'+(f?' en u de vaste prijs te geven.':'. De vermelde prijs van'):'Thank you '+m[1]+'! We will contact you very soon by phone or WhatsApp to confirm your booking'+(f?' and give you your fixed price.':'. The quoted price of');}],
[/^est celui que vous paierez\.$/,function(){return N?'is de prijs die u betaalt.':'is the price you will pay.';}]
];
function valise(t){
  var m=/^(\d\+?) (grande|petite)s? valises?$/.exec(t);if(!m)return tr(t);
  var un=m[1]==='1';
  return m[1]+' '+(N?(m[2]==='grande'?'grote':'kleine')+' koffer'+(un?'':'s'):(m[2]==='grande'?'large':'small')+' suitcase'+(un?'':'s'));
}
function cle(t){return String(t).replace(/[\s\u00a0\u202f]+/g,' ').replace(/[’]/g,"'").trim();}
var M={},FAIT={};
D.forEach(function(l){M[cle(l[0])]=l[I];FAIT[cle(l[I])]=1;});
function tr(t){
  var k=cle(t);if(!k)return t;
  if(Object.prototype.hasOwnProperty.call(M,k))return M[k];
  for(var i=0;i<P.length;i++){var m=P[i][0].exec(k);if(m)return P[i][1](m);}
  return t;
}
window.trLangue=tr;
/* message WhatsApp envoye par le client : dans sa langue (le mail reste en francais) */
var W=[["NOUVELLE RESERVATION -","NIEUWE RESERVATIE -","NEW BOOKING -"],["Bonjour, je souhaite réserver ce trajet :","Goedendag, ik wil graag deze rit reserveren:","Hello, I would like to book this trip:"],
["Aller-retour même jour","Heen en terug, zelfde dag","Return, same day"],["Aller-retour","Heen en terug","Return"],["Aller simple","Enkele rit","One way"],["ATTERRISSAGE - recuperation a l'aeroport","LANDING - ophaling aan de luchthaven","LANDING - pick-up at the airport"],["Trajet sans avion","Rit zonder vlucht","Trip without a flight"],
["Heure d'atterrissage:","Landingsuur:","Landing time:"],["Heure de prise en charge:","Ophaaluur:","Pick-up time:"],["Heure de decollage:","Vertrekuur vlucht:","Take-off time:"],["Marge souhaitee avant vol:","Aankomst voor de vlucht:","Arrive before the flight:"],
["Depart:","Vertrek:","From:"],["Arrivee:","Aankomst:","To:"],["Départ :","Vertrek:","From:"],["Arrivée :","Aankomst:","To:"],["Date :","Datum:","Date:"],["Numero de vol:","Vluchtnummer:","Flight number:"],["Passagers:","Passagiers:","Passengers:"],["Passagers :","Passagiers:","Passengers:"],["Bagages:","Bagage:","Luggage:"],["Siege:","Kinderzitje:","Child seat:"],
["Retour (vers l'aeroport):","2e rit (naar de luchthaven):","2nd trip (to the airport):"],["Retour le même jour :","Terug dezelfde dag:","Return the same day:"],["Retour:","Terug:","Return:"],["Retour :","Terug:","Return:"],["Trajet retour :","Terugrit:","Return trip:"],["Vol aller:","Vlucht heen:","Outbound flight:"],["Vol retour:","Vlucht 2e rit:","2nd trip flight:"],["Notes:","Opmerkingen:","Notes:"],
["Tarif estime:","Geschatte prijs:","Estimated price:"],["Prix affiché sur le site :","Prijs op de site:","Price shown on the site:"],["Distance:","Afstand:","Distance:"],["Vehicule:","Voertuig:","Vehicle:"]];
window.trMessage=function(txt){
  return txt.split('\n').map(function(l){
    for(var i=0;i<W.length;i++)if(l.indexOf(W[i][0])===0){
      var reste=l.slice(W[i][0].length);
      /* jamais toucher a ce que le client a ecrit */
      if(!/^(Depart|Arrivee|Départ|Arrivée|Notes|Trajet retour)/.test(W[i][0])){
        reste=reste.replace('(aller-retour :',N?'(heen en terug:':'(return:').replace(/ a (\d\d:\d\d)/,(N?' om ':' at ')+'$1').replace('(atterrissage)','(landing)').replace('(decollage)',N?'(vertrek vlucht)':'(take-off)').replace('(prise en charge)',N?'(ophaling)':'(pick-up)').replace('(heure a confirmer)',N?'(uur te bevestigen)':'(time to be confirmed)').replace('(estimation auto)',N?'(schatting)':'(estimate)').replace('Berline',tr('Berline')).replace('Minivan',tr('Minivan'))
          .replace(/\d\+? (grande|petite)s? valises?/g,valise).replace('Materiel ski / sport',tr('Matériel ski / sport')).replace('Velo',tr('Vélo'))
          .replace(/(\d) sieges? bebe/,(N?'$1 babyzitje(s)':'$1 baby seat(s)')).replace(/(\d) sieges? enfants?/,(N?'$1 kinderzitje(s)':'$1 child seat(s)')).replace('1 rehausseur',N?'1 zitverhoger':'1 booster seat').replace('Combinaison sieges',N?'combinatie van zitjes':'combination of seats');
      }
      return W[i][I]+reste;
    }
    return l;
  }).join('\n');
};
/* ---------- application a la page ---------- */
function noeud(n){
  var t=n.nodeValue;if(!/[a-zà-ü]/i.test(t))return;
  if(n.parentNode&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName))return;
  var r=tr(t);if(r===t||cle(r)===cle(t))return;
  n.nodeValue=(/^\s/.test(t)?' ':'')+r+(/\s$/.test(t)?' ':'');
}
function parcourir(r){
  if(r.nodeType===3){noeud(r);return;}if(r.nodeType!==1)return;
  var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),l=[];while(w.nextNode())l.push(w.currentNode);l.forEach(noeud);
  [r].concat([].slice.call(r.querySelectorAll('[placeholder]'))).forEach(ph);
}
function ph(e){if(e.placeholder){var r=tr(e.placeholder);if(r!==e.placeholder)e.placeholder=r;}}
var alerte=window.alert;
window.alert=function(t){alerte.call(window,String(t).split('\n\n').map(tr).join('\n\n'));};
var racines=[document.getElementById('calculateur'),document.getElementById('reservation'),document.getElementById('cookie-banner'),document.querySelector('footer')].filter(Boolean);
racines.forEach(parcourir);
var ob=new MutationObserver(function(ms){ms.forEach(function(m){
  if(m.type==='childList')m.addedNodes.forEach(parcourir);else if(m.type==='characterData')noeud(m.target);else ph(m.target);});});
racines.forEach(function(r){ob.observe(r,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['placeholder']});});
/* page reduite au calculateur et a la reservation, menu dans la langue */
document.documentElement.lang=LANG;
document.title=N?'Luchthavenvervoer reserveren | Facciolini Mobility':'Book your airport transfer | Facciolini Mobility';
var page=N?'/nl/luchthavenvervoer-zaventem':'/en/airport-transfer';
var logo=document.querySelector('#header .logo');if(logo)logo.href=page;
var nav=document.querySelector('#header nav');
if(nav)nav.innerHTML='<a href="'+page+'">'+(N?'Info':'About our service')+'</a><a href="#calculateur">'+(N?'Prijs':'Price')+'</a><a href="#reservation" class="nav-cta">'+(N?'Reserveren':'Book')+'</a>';
var menu=document.getElementById('mobileMenu');
if(menu)menu.innerHTML='<span class="mobile-close" onclick="toggleMenu()">✕</span><a href="'+page+'">'+(N?'Info':'About our service')+'</a><a href="#calculateur" onclick="toggleMenu()">'+(N?'Prijs':'Price')+'</a><a href="#reservation" onclick="toggleMenu()">'+(N?'Reserveren':'Book')+'</a><a href="/" lang="fr">Français</a>';
var lt=document.querySelector('.lang-top');
if(lt)lt.innerHTML='<a href="/" lang="fr" title="Français">FR</a>'+(N?'<a href="/?lang=en#reservation" lang="en" title="English">EN</a>':'<a href="/?lang=nl#reservation" lang="nl" title="Nederlands">NL</a>');
var wf=document.querySelector('.wa-float');
if(wf)wf.href='https://wa.me/32471692650?text='+encodeURIComponent(N?'Goedendag, ik zou graag een rit reserveren.':'Hello, I would like to book a trip.');
var ch=document.getElementById('langue-choix');
if(ch)ch.innerHTML=N?'<a href="/#reservation" lang="fr">Français</a> · <a href="/?lang=en#reservation" lang="en">English</a>':'<a href="/#reservation" lang="fr">Français</a> · <a href="/?lang=nl#reservation" lang="nl">Nederlands</a>';
function ancre(){var c=location.hash&&document.getElementById(location.hash.slice(1));if(c)window.scrollTo({top:c.getBoundingClientRect().top+window.pageYOffset-60,behavior:'instant'});}
ancre();window.addEventListener('load',ancre);
})();
