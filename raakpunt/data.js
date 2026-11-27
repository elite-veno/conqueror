// Question bank for Raakpunt.
// Estimation: scale 'log' (f = ratio at which you score 0) or 'abs' (tol = distance at which you score 0).
const EST = [
  { q: "How tall is the Eiffel Tower, antennas included?", a: 330, unit: "meters", scale: "log", f: 2, fact: "A new antenna added in 2022 brought it to 330 meters." },
  { q: "How tall is Mount Everest?", a: 8849, unit: "meters", scale: "log", f: 2, fact: "China and Nepal re-measured it together in 2020: 8,848.86 meters." },
  { q: "How long is the river Rhine?", a: 1230, unit: "km", scale: "log", f: 3, fact: "It runs from the Swiss Alps to the North Sea, past six countries." },
  { q: "In what year did the Berlin Wall fall?", a: 1989, unit: "year", scale: "abs", tol: 40, fact: "The border crossings in Berlin opened on 9 November 1989." },
  { q: "How many bones does an adult human have?", a: 206, unit: "bones", scale: "log", f: 2, fact: "A newborn has about 300; many fuse together later." },
  { q: "What is the average distance from the Earth to the Moon?", a: 384400, unit: "km", scale: "log", f: 3, fact: "Light covers it in just over 1.3 seconds." },
  { q: "In what year did humans first land on the Moon?", a: 1969, unit: "year", scale: "abs", tol: 40, fact: "Apollo 11 landed on 20 July 1969." },
  { q: "How many keys does a standard piano have?", a: 88, unit: "keys", scale: "log", f: 2, fact: "52 white keys and 36 black keys." },
  { q: "How fast does sound travel through air at 20 °C?", a: 343, unit: "m/s", scale: "log", f: 3, fact: "That is about 1,235 km per hour." },
  { q: "How fast does light travel in a vacuum?", a: 299792, unit: "km/s", scale: "log", f: 3, fact: "Exactly 299,792.458 km per second; the meter is defined by it." },
  { q: "How deep is the deepest point of the Mariana Trench?", a: 10935, unit: "meters", scale: "log", f: 2, fact: "The deepest point is called Challenger Deep. Measurements range from about 10,900 to 11,000 meters." },
  { q: "Around what year did Gutenberg print his famous Bible?", a: 1455, unit: "year", scale: "abs", tol: 150, fact: "It was one of the first books in Europe printed with movable type." },
  { q: "How big is the Netherlands, water included?", a: 41543, unit: "km²", scale: "log", f: 3, fact: "Without inland and coastal water, the land area is about 33,700 km²." },
  { q: "How high is the Vaalserberg, the highest hill in the European Netherlands?", a: 322, unit: "meters", scale: "log", f: 2, fact: "In the whole Kingdom, Mount Scenery on Saba (887 m) is higher." },
  { q: "In what year did the Titanic sink?", a: 1912, unit: "year", scale: "abs", tol: 50, fact: "On 15 April 1912, on its maiden voyage." },
  { q: "How many elements are in the periodic table?", a: 118, unit: "elements", scale: "log", f: 2, fact: "The last one named is oganesson (118)." },
  { q: "How long is the Elfstedentocht, the Dutch eleven-cities skating tour?", a: 200, unit: "km", scale: "log", f: 2, fact: "The last one was skated in 1997." },
  { q: "How long is a marathon?", a: 42.195, unit: "km", scale: "log", f: 1.5, fact: "The odd distance dates from the 1908 London Olympics." },
  { q: "What is the men's 100 meter world record?", a: 9.58, unit: "seconds", scale: "abs", tol: 2, fact: "Usain Bolt ran 9.58 in Berlin in 2009." },
  { q: "What is the diameter of the Earth?", a: 12742, unit: "km", scale: "log", f: 3, fact: "On average; the Earth is slightly wider at the equator than pole to pole." },
  { q: "In what year was the football club Ajax founded?", a: 1900, unit: "year", scale: "abs", tol: 50, fact: "On 18 March 1900, in an Amsterdam café." },
  { q: "How tall is the Burj Khalifa in Dubai?", a: 828, unit: "meters", scale: "log", f: 2, fact: "The tallest building in the world since 2010." },
  { q: "How far is Amsterdam from Paris as the crow flies?", a: 430, unit: "km", scale: "log", f: 2, fact: "By road it is about 500 km." },
  { q: "How many people live on Earth (2025)?", a: 8.2e9, unit: "people", scale: "log", f: 3, fact: "According to the UN, the population passed 8 billion in November 2022." },
  { q: "About how many languages are spoken in the world?", a: 7000, unit: "languages", scale: "log", f: 3, fact: "About 40% of them are endangered." },
  { q: "How long is the Afsluitdijk, the big Dutch dam?", a: 32, unit: "km", scale: "log", f: 2, fact: "It was closed in 1932." },
  { q: "How tall is the Dom Tower in Utrecht?", a: 112, unit: "meters", scale: "log", f: 2, fact: "The tallest church tower in the Netherlands." },
  { q: "How fast can a cheetah run?", a: 110, unit: "km/h", scale: "log", f: 2, fact: "It can only keep that top speed up for a few hundred meters." },
  { q: "How old was the oldest person ever, with a verified age?", a: 122, unit: "years", scale: "abs", tol: 30, fact: "Jeanne Calment of France lived 122 years and 164 days." },
  { q: "About how many neurons are in the human brain?", a: 86e9, unit: "neurons", scale: "log", f: 4, fact: "About 86 billion, according to a widely used 2009 count." },
  { q: "How many seconds are in a day?", a: 86400, unit: "seconds", scale: "log", f: 3, fact: "24 × 60 × 60 = 86,400." },
  { q: "At what temperature does iron melt?", a: 1538, unit: "°C", scale: "log", f: 2, fact: "Tungsten has the highest melting point of any metal: 3,422 °C." },
  { q: "In what year did Columbus first reach the Americas?", a: 1492, unit: "year", scale: "abs", tol: 100, fact: "He landed on an island in the Bahamas." },
  { q: "How many countries are in Africa?", a: 54, unit: "countries", scale: "log", f: 2, fact: "Algeria is the largest by area, Nigeria by population." },
  { q: "How many member states does the United Nations have?", a: 193, unit: "member states", scale: "log", f: 2, fact: "The newest member is South Sudan, which joined in 2011." },
  { q: "How tall is Kilimanjaro?", a: 5895, unit: "meters", scale: "log", f: 2, fact: "The highest mountain in Africa." },
  { q: "How long is the Nile?", a: 6650, unit: "km", scale: "log", f: 3, fact: "Whether the Nile or the Amazon is longest depends on where you put the source." },
  { q: "What is the average distance from the Earth to the Sun?", a: 149.6e6, unit: "km", scale: "log", f: 3, fact: "That distance is one astronomical unit (AU)." },
  { q: "In what year did Vincent van Gogh die?", a: 1890, unit: "year", scale: "abs", tol: 60, fact: "He died in Auvers-sur-Oise, aged 37." },
  { q: "In what year did Rembrandt finish The Night Watch?", a: 1642, unit: "year", scale: "abs", tol: 80, fact: "It shows the militia company of Captain Frans Banninck Cocq." },
  { q: "About how many liters of blood does an adult have?", a: 5, unit: "liters", scale: "log", f: 2, fact: "About 7% of body weight." },
  { q: "In what year did euro coins and notes come into circulation?", a: 2002, unit: "year", scale: "abs", tol: 25, fact: "On 1 January 2002. As an accounting currency the euro existed from 1999." },
  { q: "How many people live in Belgium (2024)?", a: 11.8e6, unit: "people", scale: "log", f: 2, fact: "About 11.8 million." },
  { q: "How fast does the ISS orbit the Earth?", a: 28000, unit: "km/h", scale: "log", f: 3, fact: "It goes around about every 90 minutes." },
  { q: "At about what altitude does the ISS fly?", a: 400, unit: "km", scale: "log", f: 3, fact: "Air drag slowly pulls it down, so it is boosted back up now and then." },
  { q: "How many floors does the Burj Khalifa have?", a: 163, unit: "floors", scale: "log", f: 2, fact: "It has almost 60 elevators." },
  { q: "In what year was the great North Sea flood in the Netherlands?", a: 1953, unit: "year", scale: "abs", tol: 40, fact: "On the night of 31 January 1953. The Delta Works followed." },
  { q: "In what year did the first iPhone come out?", a: 2007, unit: "year", scale: "abs", tol: 20, fact: "Steve Jobs presented it in January 2007." },
  { q: "In what year was Google founded?", a: 1998, unit: "year", scale: "abs", tol: 20, fact: "Larry Page and Sergey Brin started it as Stanford students." },
  { q: "How many people live in the city of Amsterdam (2024)?", a: 930000, unit: "people", scale: "log", f: 2, fact: "About 930,000." },
  { q: "About how many bicycles are there in the Netherlands?", a: 23e6, unit: "bicycles", scale: "log", f: 3, fact: "More than one bike per person." },
  { q: "How hot is the surface of the Sun?", a: 5500, unit: "°C", scale: "log", f: 3, fact: "The core is about 15 million °C." },
  { q: "About how many times does an adult heart beat per day?", a: 100000, unit: "beats", scale: "log", f: 3, fact: "At 70 beats per minute you get just over 100,000." },
  { q: "How many minutes are in a 365-day year?", a: 525600, unit: "minutes", scale: "log", f: 3, fact: "365 × 24 × 60 = 525,600." },
  { q: "How deep is the ocean on average?", a: 3700, unit: "meters", scale: "log", f: 2, fact: "About 3.7 km." },
  { q: "How many teeth does an adult have, wisdom teeth included?", a: 32, unit: "teeth", scale: "log", f: 1.6, fact: "A child has 20 baby teeth." },
  { q: "How long does sunlight take to reach the Earth?", a: 499, unit: "seconds", scale: "log", f: 2, fact: "About 8 minutes and 20 seconds." },
  { q: "How old is the universe?", a: 13.8e9, unit: "years", scale: "log", f: 3, fact: "About 13.8 billion years." },
  { q: "How long is the equator?", a: 40075, unit: "km", scale: "log", f: 2, fact: "The meter was once meant to be one ten-millionth of the distance from pole to equator." },
  { q: "At what temperature does water boil on top of Mount Everest?", a: 70, unit: "°C", scale: "abs", tol: 30, fact: "Because of the low air pressure, water boils at about 70 °C up there." },
  { q: "How tall is the Euromast in Rotterdam, including the Euroscoop?", a: 185, unit: "meters", scale: "log", f: 2, fact: "The Euroscoop was added on top in 1970." },
  { q: "In what year did the Netherlands win the European football championship?", a: 1988, unit: "year", scale: "abs", tol: 30, fact: "In the final against the Soviet Union, Van Basten scored his famous volley." },
  { q: "In what year was the Dutch East India Company (VOC) founded?", a: 1602, unit: "year", scale: "abs", tol: 100, fact: "It was one of the first companies to sell shares to the public." },
  { q: "In what year was Rembrandt born?", a: 1606, unit: "year", scale: "abs", tol: 100, fact: "He was born in Leiden." },
  { q: "What percentage of the Earth's surface is covered by water?", a: 71, unit: "%", scale: "abs", tol: 30, fact: "About 71%, almost all of it salt water." },
  { q: "What percentage of the Netherlands lies below sea level?", a: 26, unit: "%", scale: "abs", tol: 25, fact: "About a quarter. Without dikes and dunes, around 60% would flood." },
  { q: "How fast was Usain Bolt at his top speed?", a: 44.7, unit: "km/h", scale: "log", f: 2, fact: "He reached it during his 2009 world record run." },
  { q: "How long is a football pitch at a World Cup?", a: 105, unit: "meters", scale: "log", f: 2, fact: "FIFA uses 105 by 68 meters for major tournaments." }
];

// Rarity: name one answer. The rarer, the more points.
// Points: 10 Common, 30 Known, 60 Sharp, 85 Rare, 100 Bullseye.
// Aliases starting with * count when the word appears anywhere in your answer.
const RAR = [
  { q: "Name a country that borders Germany.", list: [
    ["Netherlands", 10, ["holland", "the netherlands"]], ["France", 10], ["Belgium", 30], ["Austria", 30], ["Switzerland", 30],
    ["Poland", 60], ["Denmark", 60], ["Czechia", 85, ["czech republic"]], ["Luxembourg", 100]],
    reject: { "italy": "Italy doesn't border Germany; Austria and Switzerland are in between." } },
  { q: "Name a planet in our solar system.", list: [
    ["Mars", 10], ["Earth", 10], ["Jupiter", 10], ["Saturn", 30], ["Venus", 30],
    ["Mercury", 60], ["Uranus", 60], ["Neptune", 85]],
    reject: { "pluto": "Pluto has been a dwarf planet since 2006.", "sun": "The Sun is a star.", "moon": "The Moon is a moon." } },
  { q: "Name a province of the Netherlands.", list: [
    ["North Holland", 10, ["noord holland"]], ["South Holland", 10, ["zuid holland"]], ["Utrecht", 10], ["North Brabant", 30, ["noord brabant", "brabant"]],
    ["Limburg", 30], ["Gelderland", 30], ["Friesland", 30, ["fryslan"]], ["Groningen", 30], ["Zeeland", 60], ["Overijssel", 60],
    ["Drenthe", 85], ["Flevoland", 100]],
    reject: { "holland": "Holland is two provinces: North and South Holland.", "amsterdam": "Amsterdam is a city, in North Holland." } },
  { q: "Name a country in South America.", list: [
    ["Brazil", 10], ["Argentina", 10], ["Chile", 30], ["Colombia", 30], ["Peru", 30],
    ["Suriname", 60], ["Venezuela", 60], ["Ecuador", 60], ["Bolivia", 60], ["Uruguay", 85], ["Paraguay", 85], ["Guyana", 100]],
    reject: { "french guiana": "French Guiana is part of France, not a country.", "mexico": "Mexico is in North America.", "panama": "Panama is in Central America." } },
  { q: "Name a color of the rainbow.", list: [
    ["Red", 10], ["Blue", 10], ["Yellow", 10], ["Green", 10], ["Orange", 30], ["Violet", 60, ["purple"]], ["Indigo", 100]],
    reject: { "pink": "Pink isn't one of the seven.", "white": "White light is all of them together." } },
  { q: "Name a noble gas.", list: [
    ["Helium", 10], ["Neon", 30], ["Argon", 60], ["Krypton", 60], ["Xenon", 85], ["Radon", 100], ["Oganesson", 100]],
    reject: { "hydrogen": "Hydrogen is very reactive, so not noble.", "nitrogen": "Nitrogen isn't a noble gas." } },
  { q: "Name a sign of the zodiac.", list: [
    ["Leo", 10], ["Scorpio", 10], ["Aries", 30], ["Taurus", 30], ["Gemini", 30], ["Pisces", 30],
    ["Cancer", 60], ["Virgo", 60], ["Libra", 60], ["Sagittarius", 60], ["Capricorn", 85], ["Aquarius", 85]],
    reject: { "ophiuchus": "Ophiuchus sits on the ecliptic, but isn't one of the twelve signs." } },
  { q: "Name an official language of the United Nations.", list: [
    ["English", 10], ["French", 10], ["Spanish", 30], ["Russian", 30], ["Chinese", 60, ["mandarin"]], ["Arabic", 85]],
    reject: { "german": "German is not an official UN language.", "portuguese": "Portuguese is not an official UN language." } },
  { q: "Name a Dutch Wadden Island.", list: [
    ["Texel", 10], ["Terschelling", 30], ["Ameland", 30], ["Vlieland", 60], ["Schiermonnikoog", 60],
    ["Griend", 100], ["Rottumeroog", 100], ["Rottumerplaat", 100], ["Noorderhaaks", 100]] },
  { q: "Name a continent.", list: [
    ["Europe", 10], ["Asia", 10], ["Africa", 10], ["North America", 30], ["South America", 30], ["America", 30, ["the americas"]],
    ["Oceania", 60, ["australia"]], ["Antarctica", 85]] },
  { q: "Name an instrument that plays in a symphony orchestra.", list: [
    ["Violin", 10], ["Trumpet", 10], ["Flute", 30], ["Cello", 30], ["Clarinet", 30], ["Trombone", 30],
    ["Piano", 30], ["Double bass", 60, ["contrabass", "bass"]], ["Oboe", 60], ["French horn", 60, ["horn"]], ["Tuba", 60], ["Timpani", 60, ["kettle drum", "kettledrum"]],
    ["Harp", 60], ["Triangle", 60], ["Bass drum", 60], ["Viola", 85], ["Bassoon", 85], ["Piccolo", 85],
    ["Cymbals", 85, ["cymbal"]], ["Contrabassoon", 100], ["Celesta", 100], ["Cor anglais", 100, ["english horn"]], ["Tubular bells", 100]],
    reject: { "guitar": "Guitars aren't a standard part of a symphony orchestra.", "saxophone": "The saxophone is only an occasional guest in orchestras." } },
  { q: "Name a letter of the Greek alphabet.", list: [
    ["Alpha", 10], ["Beta", 10], ["Gamma", 30], ["Delta", 30], ["Pi", 30], ["Omega", 30], ["Sigma", 30],
    ["Lambda", 60], ["Epsilon", 60], ["Theta", 60], ["Mu", 60], ["Phi", 60], ["Tau", 60],
    ["Psi", 85], ["Rho", 85], ["Zeta", 85], ["Eta", 85], ["Kappa", 85], ["Chi", 85], ["Nu", 85], ["Xi", 85], ["Omicron", 85],
    ["Upsilon", 85, ["ypsilon"]], ["Iota", 100]] },
  { q: "Name a G7 country.", list: [
    ["United States", 10, ["usa", "us", "america", "united states of america"]], ["Germany", 10], ["France", 30], ["Japan", 30],
    ["United Kingdom", 30, ["uk", "great britain", "britain", "england"]], ["Italy", 60], ["Canada", 85]],
    reject: { "russia": "Russia was in the group until 2014 (G8), but not anymore.", "china": "China isn't a G7 member." } },
  { q: "Name a month with 31 days.", list: [
    ["January", 10], ["December", 10], ["July", 30], ["August", 30], ["March", 30], ["May", 60], ["October", 85]],
    reject: { "june": "June has 30 days.", "september": "September has 30 days.", "april": "April has 30 days.", "november": "November has 30 days.", "february": "February has 28 or 29 days." } },
  { q: "Name someone who was ever a member of The Beatles.", list: [
    ["John Lennon", 10, ["lennon"]], ["Paul McCartney", 10, ["mccartney"]], ["Ringo Starr", 30, ["ringo", "starr"]],
    ["George Harrison", 60, ["harrison"]], ["Pete Best", 100], ["Stuart Sutcliffe", 100, ["sutcliffe"]]],
    reject: { "yoko ono": "Yoko Ono was never a Beatle." } },
  { q: "Name a color of the Olympic rings.", list: [
    ["Red", 10], ["Blue", 10], ["Yellow", 30], ["Green", 30], ["Black", 85]],
    reject: { "white": "White is the flag's background, not a ring." } },
  { q: "Name one of the Seven Wonders of the Ancient World.", list: [
    ["Great Pyramid of Giza", 10, ["*pyramid"]], ["Hanging Gardens of Babylon", 30, ["*hanging gardens", "*gardens of babylon"]],
    ["Colossus of Rhodes", 30, ["*colossus"]], ["Lighthouse of Alexandria", 60, ["*lighthouse", "*pharos"]],
    ["Temple of Artemis", 85, ["*artemis"]], ["Statue of Zeus at Olympia", 85, ["*zeus"]], ["Mausoleum at Halicarnassus", 100, ["*mausoleum"]]],
    reject: { "great wall of china": "The Great Wall is one of the New Seven Wonders (2007).", "colosseum": "The Colosseum is one of the New Seven Wonders (2007)." } },
  { q: "Name a chess piece.", list: [
    ["King", 10], ["Queen", 10], ["Knight", 30, ["horse"]], ["Rook", 30, ["castle"]], ["Pawn", 60], ["Bishop", 60]] },
  { q: "Name a country or territory where Dutch is an official language.", list: [
    ["Netherlands", 10, ["holland", "the netherlands"]], ["Belgium", 30], ["Suriname", 60], ["Aruba", 85], ["Curaçao", 85, ["curacao"]], ["Sint Maarten", 100, ["saint martin"]]],
    reject: { "south africa": "South Africa has Afrikaans, not Dutch, as an official language." } },
  { q: "Name the capital of a Nordic country or territory.", list: [
    ["Stockholm", 10], ["Oslo", 10], ["Copenhagen", 30], ["Helsinki", 30], ["Reykjavik", 60, ["reykjavík"]],
    ["Tórshavn", 100, ["torshavn"]], ["Mariehamn", 100], ["Nuuk", 100]] }
];
