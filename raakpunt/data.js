// Vragenbank voor Raakpunt.
// Schattingsvragen: scale 'log' (f = factor waarbij je 0 punten krijgt) of 'abs' (tol = afwijking waarbij je 0 punten krijgt).
const EST = [
  { q: "Hoe hoog is de Eiffeltoren, inclusief antennes?", a: 330, unit: "meter", scale: "log", f: 2, fact: "Sinds er in 2022 een nieuwe antenne bovenop kwam, is de toren 330 meter hoog." },
  { q: "Hoe hoog is de Mount Everest?", a: 8849, unit: "meter", scale: "log", f: 2, fact: "China en Nepal maten de berg in 2020 samen opnieuw: 8.848,86 meter." },
  { q: "Hoe lang is de Rijn?", a: 1230, unit: "km", scale: "log", f: 3, fact: "De Rijn stroomt van de Zwitserse Alpen naar de Noordzee, langs zes landen." },
  { q: "In welk jaar viel de Berlijnse Muur?", a: 1989, unit: "jaar", scale: "abs", tol: 40, fact: "Op 9 november 1989 gingen de grensovergangen in Berlijn open." },
  { q: "Hoeveel botten heeft een volwassen mens?", a: 206, unit: "botten", scale: "log", f: 2, fact: "Een pasgeboren baby heeft er ongeveer 300; veel groeien later samen." },
  { q: "Wat is de gemiddelde afstand van de aarde tot de maan?", a: 384400, unit: "km", scale: "log", f: 3, fact: "Licht doet er iets meer dan 1,3 seconde over." },
  { q: "In welk jaar landden de eerste mensen op de maan?", a: 1969, unit: "jaar", scale: "abs", tol: 40, fact: "Apollo 11 landde op 20 juli 1969." },
  { q: "Hoeveel toetsen heeft een standaard piano?", a: 88, unit: "toetsen", scale: "log", f: 2, fact: "52 witte en 36 zwarte toetsen." },
  { q: "Hoe snel gaat geluid door lucht van 20 °C?", a: 343, unit: "m/s", scale: "log", f: 3, fact: "Dat is ongeveer 1.235 km per uur." },
  { q: "Hoe snel gaat licht in vacuüm?", a: 299792, unit: "km/s", scale: "log", f: 3, fact: "Precies 299.792,458 km per seconde; de meter is er zelfs mee gedefinieerd." },
  { q: "Hoe diep is het diepste punt van de Marianentrog?", a: 10935, unit: "meter", scale: "log", f: 2, fact: "Het diepste punt heet Challenger Deep. Metingen liggen rond 10.900 tot 11.000 meter." },
  { q: "Rond welk jaar drukte Gutenberg zijn beroemde bijbel?", a: 1455, unit: "jaar", scale: "abs", tol: 150, fact: "De Gutenbergbijbel was een van de eerste boeken gedrukt met losse letters in Europa." },
  { q: "Hoe groot is Nederland, inclusief water?", a: 41543, unit: "km²", scale: "log", f: 3, fact: "Zonder binnenwater en kustzee is het landoppervlak ongeveer 33.700 km²." },
  { q: "Hoe hoog is de Vaalserberg?", a: 322, unit: "meter", scale: "log", f: 2, fact: "Het hoogste punt van Europees Nederland. In het hele Koninkrijk wint Mount Scenery op Saba (887 m)." },
  { q: "In welk jaar zonk de Titanic?", a: 1912, unit: "jaar", scale: "abs", tol: 50, fact: "Op 15 april 1912, tijdens de eerste reis." },
  { q: "Hoeveel elementen staan er in het periodiek systeem?", a: 118, unit: "elementen", scale: "log", f: 2, fact: "Het laatst benoemde element is oganesson (118)." },
  { q: "Hoe lang is de Elfstedentocht?", a: 200, unit: "km", scale: "log", f: 2, fact: "De laatste tocht werd verreden in 1997." },
  { q: "Hoe lang is een marathon?", a: 42.195, unit: "km", scale: "log", f: 1.5, fact: "De vreemde afstand stamt van de Olympische Spelen van 1908 in Londen." },
  { q: "Wat is het wereldrecord op de 100 meter sprint (mannen)?", a: 9.58, unit: "seconden", scale: "abs", tol: 2, fact: "Usain Bolt liep 9,58 in Berlijn, in 2009." },
  { q: "Wat is de diameter van de aarde?", a: 12742, unit: "km", scale: "log", f: 3, fact: "Gemiddeld; aan de evenaar is de aarde iets dikker dan van pool tot pool." },
  { q: "In welk jaar werd Ajax opgericht?", a: 1900, unit: "jaar", scale: "abs", tol: 50, fact: "Op 18 maart 1900, in een café in Amsterdam." },
  { q: "Hoe hoog is de Burj Khalifa in Dubai?", a: 828, unit: "meter", scale: "log", f: 2, fact: "Sinds 2010 het hoogste gebouw ter wereld." },
  { q: "Hoe ver is Amsterdam hemelsbreed van Parijs?", a: 430, unit: "km", scale: "log", f: 2, fact: "Over de weg is het ongeveer 500 km." },
  { q: "Hoeveel mensen leven er op aarde (2025)?", a: 8.2e9, unit: "mensen", scale: "log", f: 3, fact: "De grens van 8 miljard ging volgens de VN in november 2022 over." },
  { q: "Hoeveel talen worden er ongeveer gesproken in de wereld?", a: 7000, unit: "talen", scale: "log", f: 3, fact: "Ongeveer 40% daarvan wordt met uitsterven bedreigd." },
  { q: "Hoe lang is de Afsluitdijk?", a: 32, unit: "km", scale: "log", f: 2, fact: "De dijk werd in 1932 gesloten." },
  { q: "Hoe hoog is de Domtoren in Utrecht?", a: 112, unit: "meter", scale: "log", f: 2, fact: "De hoogste kerktoren van Nederland." },
  { q: "Hoe hard kan een jachtluipaard rennen?", a: 110, unit: "km/u", scale: "log", f: 2, fact: "Die topsnelheid houdt hij maar enkele honderden meters vol." },
  { q: "Hoe oud werd de oudste mens ooit met een officieel bewezen leeftijd?", a: 122, unit: "jaar", scale: "abs", tol: 30, fact: "De Française Jeanne Calment werd 122 jaar en 164 dagen." },
  { q: "Hoeveel zenuwcellen (neuronen) zitten er ongeveer in het menselijk brein?", a: 86e9, unit: "neuronen", scale: "log", f: 4, fact: "Ongeveer 86 miljard, volgens een veelgebruikte telling uit 2009." },
  { q: "Hoeveel seconden heeft een dag?", a: 86400, unit: "seconden", scale: "log", f: 3, fact: "24 × 60 × 60 = 86.400." },
  { q: "Bij welke temperatuur smelt ijzer?", a: 1538, unit: "°C", scale: "log", f: 2, fact: "Wolfraam heeft het hoogste smeltpunt van alle metalen: 3.422 °C." },
  { q: "In welk jaar kwam Columbus voor het eerst aan in Amerika?", a: 1492, unit: "jaar", scale: "abs", tol: 100, fact: "Hij landde op een eiland in de Bahama's." },
  { q: "Hoeveel landen telt Afrika?", a: 54, unit: "landen", scale: "log", f: 2, fact: "Algerije is het grootste in oppervlakte, Nigeria het grootste in inwoners." },
  { q: "Hoeveel lidstaten hebben de Verenigde Naties?", a: 193, unit: "lidstaten", scale: "log", f: 2, fact: "Het laatst toegetreden land is Zuid-Soedan, in 2011." },
  { q: "Hoe hoog is de Kilimanjaro?", a: 5895, unit: "meter", scale: "log", f: 2, fact: "De hoogste berg van Afrika." },
  { q: "Hoe lang is de Nijl?", a: 6650, unit: "km", scale: "log", f: 3, fact: "Of de Nijl of de Amazone de langste is, hangt af van waar je de bron legt." },
  { q: "Wat is de gemiddelde afstand van de aarde tot de zon?", a: 149.6e6, unit: "km", scale: "log", f: 3, fact: "Die afstand heet één astronomische eenheid (AE)." },
  { q: "In welk jaar overleed Vincent van Gogh?", a: 1890, unit: "jaar", scale: "abs", tol: 60, fact: "Hij stierf in Auvers-sur-Oise, 37 jaar oud." },
  { q: "In welk jaar maakte Rembrandt De Nachtwacht af?", a: 1642, unit: "jaar", scale: "abs", tol: 80, fact: "De officiële titel gaat over de schutterij van kapitein Frans Banninck Cocq." },
  { q: "Hoeveel liter bloed heeft een volwassene ongeveer?", a: 5, unit: "liter", scale: "log", f: 2, fact: "Ongeveer 7% van het lichaamsgewicht." },
  { q: "In welk jaar kon je voor het eerst met euromunten en -biljetten betalen?", a: 2002, unit: "jaar", scale: "abs", tol: 25, fact: "Op 1 januari 2002. Als rekenmunt bestond de euro al sinds 1999." },
  { q: "Hoeveel inwoners heeft België (2024)?", a: 11.8e6, unit: "inwoners", scale: "log", f: 2, fact: "Ongeveer 11,8 miljoen." },
  { q: "Hoe snel vliegt het ISS rond de aarde?", a: 28000, unit: "km/u", scale: "log", f: 3, fact: "Het station draait ongeveer elke 90 minuten een rondje." },
  { q: "Op welke hoogte vliegt het ISS ongeveer?", a: 400, unit: "km", scale: "log", f: 3, fact: "Door luchtweerstand zakt het langzaam en moet het af en toe omhoog worden geduwd." },
  { q: "Hoeveel verdiepingen heeft de Burj Khalifa?", a: 163, unit: "verdiepingen", scale: "log", f: 2, fact: "Er zijn bijna 60 liften." },
  { q: "In welk jaar was de Watersnoodramp in Zeeland?", a: 1953, unit: "jaar", scale: "abs", tol: 40, fact: "In de nacht van 31 januari op 1 februari 1953; daarna kwamen de Deltawerken." },
  { q: "In welk jaar kwam de eerste iPhone uit?", a: 2007, unit: "jaar", scale: "abs", tol: 20, fact: "Steve Jobs presenteerde hem in januari 2007." },
  { q: "In welk jaar werd Google opgericht?", a: 1998, unit: "jaar", scale: "abs", tol: 20, fact: "Larry Page en Sergey Brin begonnen het als studenten aan Stanford." },
  { q: "Hoeveel inwoners heeft de gemeente Amsterdam (2024)?", a: 930000, unit: "inwoners", scale: "log", f: 2, fact: "Ongeveer 930.000." },
  { q: "Hoeveel fietsen zijn er ongeveer in Nederland?", a: 23e6, unit: "fietsen", scale: "log", f: 3, fact: "Dat is meer dan één fiets per inwoner." },
  { q: "Hoe heet is het oppervlak van de zon?", a: 5500, unit: "°C", scale: "log", f: 3, fact: "De kern is ongeveer 15 miljoen °C." },
  { q: "Hoe vaak klopt een volwassen hart ongeveer per dag?", a: 100000, unit: "slagen", scale: "log", f: 3, fact: "Bij 70 slagen per minuut kom je op ruim 100.000." },
  { q: "Hoeveel minuten heeft een jaar van 365 dagen?", a: 525600, unit: "minuten", scale: "log", f: 3, fact: "365 × 24 × 60 = 525.600." },
  { q: "Hoe diep is de oceaan gemiddeld?", a: 3700, unit: "meter", scale: "log", f: 2, fact: "Ongeveer 3,7 km." },
  { q: "Hoeveel tanden heeft een volwassene, inclusief verstandskiezen?", a: 32, unit: "tanden", scale: "log", f: 1.6, fact: "Een kind heeft 20 melktanden." },
  { q: "Hoe lang doet zonlicht erover om de aarde te bereiken?", a: 499, unit: "seconden", scale: "log", f: 2, fact: "Ongeveer 8 minuten en 20 seconden." },
  { q: "Hoe oud is het heelal?", a: 13.8e9, unit: "jaar", scale: "log", f: 3, fact: "Ongeveer 13,8 miljard jaar." },
  { q: "Hoe lang is de evenaar?", a: 40075, unit: "km", scale: "log", f: 2, fact: "De meter was ooit bedoeld als een tienmiljoenste van de afstand van pool tot evenaar." },
  { q: "Bij welke temperatuur kookt water op de top van de Mount Everest?", a: 70, unit: "°C", scale: "abs", tol: 30, fact: "Door de lage luchtdruk kookt water daar al rond 70 °C." },
  { q: "Hoe hoog is de Euromast in Rotterdam, met de Euroscoop erbij?", a: 185, unit: "meter", scale: "log", f: 2, fact: "De Euroscoop kwam er in 1970 bovenop." },
  { q: "In welk jaar won Nederland het EK voetbal?", a: 1988, unit: "jaar", scale: "abs", tol: 30, fact: "In de finale tegen de Sovjet-Unie scoorde Van Basten zijn beroemde volley." },
  { q: "In welk jaar werd de VOC opgericht?", a: 1602, unit: "jaar", scale: "abs", tol: 100, fact: "De VOC gaf als een van de eerste bedrijven aandelen uit aan het publiek." },
  { q: "In welk jaar werd Rembrandt geboren?", a: 1606, unit: "jaar", scale: "abs", tol: 100, fact: "Hij werd geboren in Leiden." },
  { q: "Welk percentage van het aardoppervlak is bedekt met water?", a: 71, unit: "%", scale: "abs", tol: 30, fact: "Ongeveer 71%, waarvan bijna alles zout water is." },
  { q: "Welk percentage van Nederland ligt onder zeeniveau?", a: 26, unit: "%", scale: "abs", tol: 25, fact: "Ongeveer een kwart. Zonder dijken en duinen zou zo'n 60% overstromen." },
  { q: "Hoe hard kan Usain Bolt op zijn snelst rennen?", a: 44.7, unit: "km/u", scale: "log", f: 2, fact: "Die topsnelheid haalde hij tijdens zijn wereldrecord in 2009." },
  { q: "Hoe lang is een voetbalveld op een WK?", a: 105, unit: "meter", scale: "log", f: 2, fact: "FIFA schrijft 105 bij 68 meter voor bij grote toernooien." }
];

// Zeldzaamheidsvragen: noem één antwoord. Hoe zeldzamer, hoe meer punten.
// t: 10 Gewoon, 30 Bekend, 60 Scherp, 85 Zeldzaam, 100 Raakpunt.
// Aliassen met * ervoor tellen als het woord ergens in je antwoord staat.
const RAR = [
  { q: "Noem een land dat grenst aan Duitsland.", list: [
    ["Nederland", 10, ["holland"]], ["Frankrijk", 10], ["België", 30, ["belgie"]], ["Oostenrijk", 30], ["Zwitserland", 30],
    ["Polen", 60], ["Denemarken", 60], ["Tsjechië", 85, ["tsjechie", "tsjechische republiek", "czechia"]], ["Luxemburg", 100]],
    reject: { "italie": "Italië grenst niet aan Duitsland; Oostenrijk en Zwitserland zitten ertussen." } },
  { q: "Noem een planeet in ons zonnestelsel.", list: [
    ["Mars", 10], ["Aarde", 10, ["de aarde"]], ["Jupiter", 10], ["Saturnus", 30, ["saturn"]], ["Venus", 30],
    ["Mercurius", 60, ["mercury"]], ["Uranus", 60], ["Neptunus", 85, ["neptune"]]],
    reject: { "pluto": "Pluto is sinds 2006 een dwergplaneet.", "zon": "De zon is een ster.", "maan": "De maan is een maan." } },
  { q: "Noem een Nederlandse provincie.", list: [
    ["Noord-Holland", 10], ["Zuid-Holland", 10], ["Utrecht", 10], ["Noord-Brabant", 30, ["brabant"]], ["Limburg", 30],
    ["Gelderland", 30], ["Friesland", 30, ["fryslan"]], ["Groningen", 30], ["Zeeland", 60], ["Overijssel", 60],
    ["Drenthe", 85], ["Flevoland", 100]] },
  { q: "Noem een land in Zuid-Amerika.", list: [
    ["Brazilië", 10, ["brazilie"]], ["Argentinië", 10, ["argentinie"]], ["Chili", 30], ["Colombia", 30], ["Peru", 30],
    ["Suriname", 30], ["Venezuela", 60], ["Ecuador", 60], ["Bolivia", 60], ["Uruguay", 85], ["Paraguay", 85], ["Guyana", 100]],
    reject: { "frans guyana": "Frans-Guyana is een deel van Frankrijk, geen land.", "mexico": "Mexico ligt in Noord-Amerika." } },
  { q: "Noem een kleur van de regenboog.", list: [
    ["Rood", 10], ["Blauw", 10], ["Geel", 10], ["Groen", 10], ["Oranje", 30], ["Violet", 60, ["paars"]], ["Indigo", 100]] },
  { q: "Noem een edelgas.", list: [
    ["Helium", 10], ["Neon", 30], ["Argon", 60], ["Krypton", 60], ["Xenon", 85], ["Radon", 100], ["Oganesson", 100]] },
  { q: "Noem een sterrenbeeld van de dierenriem.", list: [
    ["Leeuw", 10], ["Schorpioen", 10], ["Ram", 30], ["Stier", 30], ["Tweelingen", 30], ["Vissen", 30],
    ["Kreeft", 60], ["Maagd", 60], ["Weegschaal", 60], ["Boogschutter", 60], ["Steenbok", 85], ["Waterman", 85]],
    reject: { "slangendrager": "De Slangendrager ligt wel op de ecliptica, maar hoort niet bij de twaalf tekens." } },
  { q: "Noem een officiële taal van de Verenigde Naties.", list: [
    ["Engels", 10], ["Frans", 10], ["Spaans", 30], ["Russisch", 30], ["Chinees", 60, ["mandarijn", "mandarijn chinees"]], ["Arabisch", 85]] },
  { q: "Noem een Nederlands Waddeneiland.", list: [
    ["Texel", 10], ["Terschelling", 30], ["Ameland", 30], ["Vlieland", 60], ["Schiermonnikoog", 60],
    ["Griend", 100], ["Rottumeroog", 100], ["Rottumerplaat", 100], ["Noorderhaaks", 100]] },
  { q: "Noem een continent.", list: [
    ["Europa", 10], ["Azië", 10, ["azie"]], ["Afrika", 10], ["Noord-Amerika", 30], ["Zuid-Amerika", 30], ["Amerika", 30],
    ["Oceanië", 60, ["oceanie", "australie", "australië"]], ["Antarctica", 85, ["antarctis", "zuidpool"]]] },
  { q: "Noem een instrument dat in een symfonieorkest speelt.", list: [
    ["Viool", 10], ["Trompet", 10], ["Fluit", 30, ["dwarsfluit"]], ["Cello", 30], ["Klarinet", 30], ["Trombone", 30, ["schuiftrompet"]],
    ["Piano", 30, ["vleugel"]], ["Contrabas", 60], ["Hobo", 60], ["Hoorn", 60, ["waldhoorn"]], ["Tuba", 60], ["Pauken", 60, ["pauk"]],
    ["Harp", 60], ["Triangel", 60], ["Grote trom", 60], ["Altviool", 85], ["Fagot", 85], ["Piccolo", 85, ["piccolofluit"]],
    ["Bekkens", 85, ["bekken", "cimbalen"]], ["Contrafagot", 100], ["Celesta", 100], ["Engelse hoorn", 100], ["Buisklokken", 100]] },
  { q: "Noem een letter uit het Griekse alfabet.", list: [
    ["Alfa", 10, ["alpha"]], ["Bèta", 10, ["beta"]], ["Gamma", 30], ["Delta", 30], ["Pi", 30], ["Omega", 30], ["Sigma", 30],
    ["Lambda", 60], ["Epsilon", 60], ["Theta", 60], ["Mu", 60], ["Phi", 60, ["fi"]], ["Tau", 60],
    ["Psi", 85], ["Rho", 85], ["Zeta", 85], ["Eta", 85], ["Kappa", 85], ["Chi", 85], ["Nu", 85], ["Xi", 85], ["Omikron", 85, ["omicron"]],
    ["Ypsilon", 85, ["upsilon"]], ["Jota", 100, ["iota"]]] },
  { q: "Noem een land van de G7.", list: [
    ["Verenigde Staten", 10, ["vs", "usa", "amerika"]], ["Duitsland", 10], ["Frankrijk", 30], ["Japan", 30],
    ["Verenigd Koninkrijk", 30, ["vk", "engeland", "groot brittannie", "uk"]], ["Italië", 60, ["italie"]], ["Canada", 85]],
    reject: { "rusland": "Rusland zat er tot 2014 bij (G8), maar nu niet meer.", "china": "China is geen lid van de G7." } },
  { q: "Noem een maand met 31 dagen.", list: [
    ["Januari", 10], ["December", 10], ["Juli", 30], ["Augustus", 30], ["Maart", 30], ["Mei", 60], ["Oktober", 85]] },
  { q: "Noem een lid van The Beatles (ooit).", list: [
    ["John Lennon", 10, ["lennon", "john"]], ["Paul McCartney", 10, ["mccartney", "paul"]], ["Ringo Starr", 30, ["ringo", "starr"]],
    ["George Harrison", 60, ["harrison", "george"]], ["Pete Best", 100, ["best"]], ["Stuart Sutcliffe", 100, ["sutcliffe", "stuart"]]] },
  { q: "Noem een kleur van de Olympische ringen.", list: [
    ["Rood", 10], ["Blauw", 10], ["Geel", 30], ["Groen", 30], ["Zwart", 85]],
    reject: { "wit": "Wit is de achtergrond van de vlag, geen ring." } },
  { q: "Noem een van de zeven wereldwonderen van de Oudheid.", list: [
    ["Piramide van Gizeh", 10, ["*piramide", "*pyramide"]], ["Hangende tuinen van Babylon", 30, ["*hangende tuinen", "*tuinen van babylon"]],
    ["Kolossus van Rhodos", 30, ["*kolossus", "*colossus", "*kolos"]], ["Vuurtoren van Alexandrië", 60, ["*vuurtoren", "*pharos"]],
    ["Tempel van Artemis", 85, ["*artemis"]], ["Zeusbeeld van Olympia", 85, ["*zeus"]], ["Mausoleum van Halicarnassus", 100, ["*mausoleum"]]],
    reject: { "chinese muur": "De Chinese Muur hoort bij de nieuwe zeven wereldwonderen (2007)." } },
  { q: "Noem een schaakstuk.", list: [
    ["Koning", 10], ["Dame", 10, ["koningin"]], ["Paard", 30], ["Toren", 30], ["Pion", 60, ["boer"]], ["Loper", 60]] },
  { q: "Noem een land waar Nederlands een officiële taal is.", list: [
    ["Nederland", 10], ["België", 30, ["belgie"]], ["Suriname", 60], ["Aruba", 85], ["Curaçao", 85, ["curacao"]], ["Sint Maarten", 100]],
    reject: { "zuid afrika": "In Zuid-Afrika is Afrikaans officieel, niet Nederlands." } },
  { q: "Noem een hoofdstad van een Noords land (Scandinavië, Finland of IJsland).", list: [
    ["Stockholm", 10], ["Oslo", 10], ["Kopenhagen", 30, ["copenhagen"]], ["Helsinki", 30], ["Reykjavik", 60, ["reykjavík"]],
    ["Tórshavn", 100, ["torshavn"]], ["Mariehamn", 100], ["Nuuk", 100]] }
];
