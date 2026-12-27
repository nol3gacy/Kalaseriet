// Theme landing pages (/kalas/tema/<slug>) for searches like "piratkalas".
// Each page lists every age of a theme; the copy is unique per theme.
export type ThemePage = {
  slug: string
  /** Product.theme values gathered on the page. */
  themes: string[]
  /** Visible heading and link text — the search term. */
  heading: string
  description: string
  seoHeading: string
  paragraphs: string[]
  /** Blog theme guide slug (/kalasbloggen/<guide>), if one exists. */
  guide?: string
}

export const themePages: ThemePage[] = [
  {
    slug: 'piratkalas',
    themes: ['pirat'],
    guide: 'tema-piratkalas',
    heading: 'Piratkalas',
    description: 'Piratkalas för barn: kompletta kalaspaket med skattjakt-känsla, lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett piratkalas',
    paragraphs: [
      'Ett piratkalas har allt barn i förskoleåldern älskar: skatter att leta efter, en kapten att lyda och en rejäl portion bus. Temat fungerar lika bra inomhus i vardagsrummet som ute i trädgården, och det kräver inga dyra rekvisita. En sjal runt huvudet, en ritad ögonlapp och en kartong som skattkista räcker långt.',
      'Låt kalaset följa en enkel berättelse: gästerna mönstrar på som besättning, klarar några prov för att visa att de är riktiga pirater och belönas till sist med en skatt att dela på. Då håller barnen ihop och förstår vad som händer härnäst, vilket är extra viktigt för fyra- och femåringar.',
      'Våra piratpaket finns för 4- och 5-åringar. Varje paket innehåller 20 färdiga lekar och aktiviteter, 20 recept, en inbjudan att skriva ut och fylla i, diplom till alla barn, länk till spellistor, tips på dekorationer samt checklista och körschema. Välj åldern som passar barnet, så är lekarna anpassade efter vad den åldern orkar och tycker är roligt.',
    ],
  },
  {
    slug: 'superhjaltekalas',
    themes: ['superhjälte'],
    guide: 'tema-superhjaltekalas',
    heading: 'Superhjältekalas',
    description: 'Superhjältekalas för 4-, 5- och 6-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett superhjältekalas',
    paragraphs: [
      'På ett superhjältekalas får varje barn vara hjälte för en dag. Temat passar gäster som gillar att springa, klättra och tävla, och det är lätt att klä ut sig: en mantel av en gammal handduk eller ett tygstycke och en egen hjältelogga gör susen. Många barn kommer gärna utklädda om du skriver det i inbjudan.',
      'Bygg kalaset kring uppdrag. Hjältarna behöver träna snabbhet, styrka och samarbete innan de är redo att rädda dagen, och varje klarat uppdrag ger en ny ledtråd. Det ger fart åt kalaset och gör det lätt att avsluta med tårta när världen är räddad.',
      'Superhjältekalaset finns för 4-, 5- och 6-åringar, så lekarna växer med barnet. Varje paket innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, länk till spellistor, dekorationstips samt checklista och körschema att skriva ut.',
    ],
  },
  {
    slug: 'dinosauriekalas',
    themes: ['dinosaurie'],
    guide: 'tema-dinosauriekalas',
    heading: 'Dinosauriekalas',
    description: 'Dinosauriekalas för 4- och 5-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett dinosauriekalas',
    paragraphs: [
      'Dinosaurier fascinerar barn som kan alla namnen utantill, men också de som bara gillar att låta som en T-rex. Ett dinosauriekalas ger plats för både vilda lekar och lugnare stunder, som att gräva fram fossiler i en sandlåda eller en balja med ris.',
      'Tänk på kalaset som en expedition: gästerna är forskare som letar efter spår, ägg och ben, och kalasets höjdpunkt blir det stora fyndet. Gröna tallrikar, papperslöv på väggarna och några plastdinosaurier på bordet räcker för att skapa urtidskänsla.',
      'Dinosauriekalaset finns för 4- och 5-åringar. I varje paket ingår 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer och en checklista med körschema så att dagen flyter på.',
    ],
  },
  {
    slug: 'rymdkalas',
    themes: ['rymd', 'astronaut'],
    guide: 'tema-rymdkalas',
    heading: 'Rymdkalas',
    description: 'Rymdkalas för 4 till 8 år: Rymdkalaset och Astronautkalaset med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett rymdkalas',
    paragraphs: [
      'Ett rymdkalas tar gästerna bort från jorden för en eftermiddag. Släck ner, häng upp några stjärnor och låt barnen bli besättning på en raket, så är stämningen satt. Temat passar både barn som drömmer om planeter och barn som mest vill räkna ner till uppskjutning.',
      'För de yngre fungerar Rymdkalaset, med enkla lekar om planeter, stjärnor och rymdvarelser. Äldre barn som vill ha mer utmaning passar bättre för Astronautkalaset, där uppdragen kräver samarbete och lite klurighet, ungefär som en riktig astronaututbildning.',
      'Rymdkalaset finns för 4- och 5-åringar och Astronautkalaset för 6- och 7–8-åringar. Varje paket innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, länk till spellistor, dekorationstips samt checklista och körschema.',
    ],
  },
  {
    slug: 'safarikalas',
    themes: ['safari'],
    guide: 'tema-safarikalas',
    heading: 'Safarikalas',
    description: 'Safarikalas för 4- och 5-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett safarikalas',
    paragraphs: [
      'Ett safarikalas passar barn som kan härma alla djurläten och gärna kryper runt på golvet som lejon. Temat är tacksamt eftersom det går att göra med det du redan har hemma: gosedjur blir vilda djur att spana efter, en kikare av två toarullar räcker som utrustning och en filt blir savann.',
      'Gör kalaset till en upptäcktsfärd. Gästerna är safariguider som ska hitta, känna igen och ta hand om djuren, och varje fynd tar dem ett steg närmare målet. Gröna och bruna färger, leopardmönster och lite djungelljud i högtalaren gör resten av stämningen.',
      'Safarikalaset finns för 4- och 5-åringar. Varje paket innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, dekorationstips samt checklista och körschema.',
    ],
  },
  {
    slug: 'cirkuskalas',
    themes: ['cirkus'],
    guide: 'tema-cirkuskalas',
    heading: 'Cirkuskalas',
    description: 'Cirkuskalas för 6, 7 och 8 år: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett cirkuskalas',
    paragraphs: [
      'På ett cirkuskalas är alla gäster artister. Sex- till åttaåringar gillar att visa vad de kan, och cirkustemat ger dem en scen: balansera, jonglera med sjalar, göra konster eller vara clown. Ingen behöver vara bäst, publiken applåderar ändå.',
      'Låt kalaset sluta med en föreställning. Under kalaset övar barnen in sina nummer i lekarna, och i slutet får de uppträda för varandra eller för föräldrarna vid hämtningen. Randiga dukar, ballonger och en hemmagjord manege av ett rep på golvet räcker långt.',
      'Cirkuskalaset finns för 6-åringar och för 7- och 8-åringar. I varje paket ingår 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, länk till spellistor, tips på dekorationer och en checklista med körschema.',
    ],
  },
  {
    slug: 'robotkalas',
    themes: ['robot'],
    guide: 'tema-robotkalas',
    heading: 'Robotkalas',
    description: 'Robotkalas för 4- och 5-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett robotkalas',
    paragraphs: [
      'Små barn älskar att röra sig som robotar, med stela armar, pipande ljud och knappar som startar och stoppar. Därför fungerar ett robotkalas så bra för fyra- och femåringar: lekarna bygger på att lyssna på kommandon, vilket är både roligt och lätt att förstå.',
      'Spara kartonger, toarullar och aluminiumfolie veckan före kalaset, så kan gästerna bygga varsin robothjälm eller robotkompis att ta med hem. Silver, blinkande lampor och ett par pipande ljud från spellistan räcker för att göra vardagsrummet till en robotfabrik.',
      'Robotkalaset finns för 4- och 5-åringar. Varje paket innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut, diplom, länk till spellistor, dekorationstips samt checklista och körschema.',
    ],
  },
  {
    slug: 'sportkalas',
    themes: ['sport'],
    guide: 'tema-sportkalas',
    heading: 'Sportkalas',
    description: 'Sportkalas för 6, 7 och 8 år: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett sportkalas',
    paragraphs: [
      'Ett sportkalas är rätt val för barn som har svårt att sitta still. Sex- till åttaåringar älskar stationer, tidtagning och lag, och ett sportkalas ger utlopp för all energi innan det är dags för tårta. Det fungerar bäst utomhus, men många grenar går att göra inne med lite plats.',
      'Dela in gästerna i lag och låt dem samla poäng genom olika grenar, gärna en blandning av snabbhet, precision och samarbete så att alla får chansen att lyckas. Avsluta med prisutdelning där alla får diplom, så slutar kalaset i glädje i stället för i besvikelse.',
      'Sportkalaset finns för 6-åringar och för 7- och 8-åringar. I varje paket ingår 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, länk till spellistor, tips på dekorationer och en checklista med körschema.',
    ],
  },
  {
    slug: 'vetenskapskalas',
    themes: ['vetenskap'],
    guide: 'tema-vetenskapskalas',
    heading: 'Vetenskapskalas',
    description: 'Vetenskapskalas för 6, 7 och 8 år: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett vetenskapskalas',
    paragraphs: [
      'Ett vetenskapskalas passar nyfikna barn som alltid frågar varför. I sex- till åttaårsåldern tycker många att det är magiskt när något bubblar, byter färg eller flyger, och det mesta går att göra med bikarbonat, ättika, ballonger och vatten från köket.',
      'Klä gästerna i förkläden eller gamla vita skjortor som labbrockar, och låt dem bli forskare för en dag. Barnen gissar först vad som kommer att hända och testar sedan, så blir varje experiment en liten tävling. Lägg en plastduk på bordet, det kan bli kladdigt.',
      'Vetenskapskalaset finns för 6-åringar och för 7- och 8-åringar. Varje paket innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, länk till spellistor, dekorationstips samt checklista och körschema.',
    ],
  },
  {
    slug: 'aventyrskalas',
    themes: ['äventyr'],
    guide: 'tema-aventyrskalas',
    heading: 'Äventyrskalas',
    description: 'Äventyrskalas för 4- och 5-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett äventyrskalas',
    paragraphs: [
      'Ett äventyrskalas är för barn som vill ut och upptäcka. Temat är friare än pirater eller dinosaurier, så det passar en blandad barngrupp där alla inte gillar samma sak. Det går lika bra att genomföra i en park eller skogsdunge som hemma i lägenheten.',
      'Rita en enkel karta över kalasplatsen och låt gästerna följa den från station till station. Små gåtor, gömda föremål och en hemlig slutpunkt ger fyra- och femåringar precis lagom mycket spänning. Ryggsäckar, ficklampor och kompassen från förrådet gör dem till riktiga upptäcktsresande.',
      'Äventyrskalaset finns för 4- och 5-åringar. I varje paket ingår 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer och en checklista med körschema.',
    ],
  },
  {
    slug: 'prinsesskalas',
    guide: 'tema-prinsesskalas',
    themes: ['prins prinsessa', 'prins &'],
    heading: 'Prinsesskalas',
    description: 'Prinsesskalas för 4-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett prinsesskalas',
    paragraphs: [
      'Ett prins- och prinsesskalas är för barn som drömmer om slott, kronor och sagor. Temat är lätt att klä ut sig till: en krona av guldpapper, en mantel eller en finklänning ur utklädningslådan räcker. Skriv gärna i inbjudan att både prinsar och prinsessor är välkomna, så känner sig alla hemma.',
      'Låt kalaset vara en dag på slottet. Gästerna anländer till ett kungligt välkomnande, klarar några uppdrag för riket och firar till sist med en festmåltid och tårta. En tydlig berättelse hjälper fyraåringar att hänga med och gör det lätt att gå från en aktivitet till nästa.',
      'Prins & Prinsesskalaset finns för 4-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
  {
    slug: 'djungelkalas',
    guide: 'tema-djungelkalas',
    themes: ['djungel'],
    heading: 'Djungelkalas',
    description: 'Djungelkalas för 4-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett djungelkalas',
    paragraphs: [
      'På ett djungelkalas blir vardagsrummet en regnskog full av djur. Temat passar barn som gillar att röra sig, härma djurläten och leta efter saker, och det behövs inte mycket rekvisita: gröna band från taket, gosedjur gömda i rummet och några djuröron av papper skapar stämningen.',
      'Bygg kalaset som en expedition genom djungeln. Gästerna blir upptäcktsresande som letar efter djur, tar sig förbi hinder och samlas till sist för att fira. Korta stationer med en tydlig början och ett slut passar fyraåringar bäst.',
      'Djungelkalaset finns för 4-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
  {
    slug: 'ninjakalas',
    guide: 'tema-ninjakalas',
    themes: ['ninja'],
    heading: 'Ninjakalas',
    description: 'Ninjakalas för 6-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett ninjakalas',
    paragraphs: [
      'Ett ninjakalas är för barn som vill vara snabba, smidiga och tysta som skuggor. Temat ger gott om rörelse och passar bra för en livlig barngrupp. Ett pannband i svart eller i barnets favoritfärg är allt som behövs för att alla ska bli ninjor.',
      'Låt kalaset vara en ninjaskola. Gästerna tränar balans, smyger och fokus, och varje klarat prov tar dem närmare målet att bli riktiga ninjor. Sexåringar gillar utmaningar med lite tävling, men se till att alla klarar sig vidare.',
      'Ninjakalaset finns för 6-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
  {
    slug: 'detektivkalas',
    guide: 'tema-detektivkalas',
    themes: ['detektiv'],
    heading: 'Detektivkalas',
    description: 'Detektivkalas för 6-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett detektivkalas',
    paragraphs: [
      'På ett detektivkalas får gästerna lösa ett mysterium tillsammans. Temat passar nyfikna sexåringar som gillar ledtrådar, gåtor och att leta. Ett förstoringsglas, en anteckningsbok och en hatt gör vem som helst till detektiv.',
      'Bygg kalaset kring ett fall som ska lösas. Varje aktivitet ger en ny ledtråd, och till sist pusslar detektiverna ihop svaret. Låt barnen arbeta i små grupper så att alla får vara med och hitta något.',
      'Detektivkalaset finns för 6-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
  {
    slug: 'spokkalas',
    guide: 'tema-spokkalas',
    themes: ['spök'],
    heading: 'Spökkalas',
    description: 'Spökkalas för 6-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett spökkalas',
    paragraphs: [
      'Ett spökkalas bjuder på lagom mycket spänning för sexåringar som gillar att rysa lite. Det passar extra bra kring Halloween men fungerar hela året. Lakan med hål, ficklampor och lite dämpat ljus gör mycket för stämningen.',
      'Håll det mysigt snarare än läskigt. Låt spökena vara busiga och snälla, och ha alltid ljuset nära till hands för den som tycker att det blir för mycket. En tydlig ordning från välkomst till tårta gör att alla känner sig trygga.',
      'Spökkalaset finns för 6-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
  {
    slug: 'discokalas',
    guide: 'tema-discokalas',
    themes: ['disco'],
    heading: 'Discokalas',
    description: 'Discokalas för 7- och 8-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett discokalas',
    paragraphs: [
      'Ett discokalas är för barn som älskar musik och att dansa. Sju- och åttaåringar tycker om att visa upp sina danssteg och tävla lite, och temat kräver nästan ingen förberedelse: släck taklampan, sätt på färgade lampor eller en discokula och höj musiken.',
      'Varva dans med lugnare stunder så att energin räcker hela kalaset. Dansstopp, egna koreografier och en röd matta när gästerna kommer gör det till en riktig fest. Fråga gärna barnet i förväg vilka låtar som måste spelas.',
      'Discokalaset finns för 7- och 8-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
  {
    slug: 'vilda-vastern-kalas',
    guide: 'tema-vilda-vastern-kalas',
    themes: ['vilda västern'],
    heading: 'Vilda västern-kalas',
    description: 'Vilda västern-kalas för 5-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett vilda västern-kalas',
    paragraphs: [
      'Ett vilda västern-kalas gör gästerna till cowboys och cowgirls för en dag. Femåringar älskar att rida på käpphästar, leta guld och hålla ordning i stan som sheriff. Hattar, scarfar och en sheriffstjärna av papper är allt som behövs för att klä ut sig.',
      'Låt kalaset vara en dag på ranchen. Gästerna anländer till saloonen, klarar några prov som riktiga cowboys och samlas till sist kring lägerelden för tårta. Korta aktiviteter med tydliga regler passar femåringar bäst.',
      'Vilda västern-kalaset finns för 5-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
  {
    slug: 'filmkvallskalas',
    guide: 'tema-filmkvallskalas',
    themes: ['filmkväll'],
    heading: 'Filmkvällskalas',
    description: 'Filmkvällskalas för 7- och 8-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett filmkvällskalas',
    paragraphs: [
      'Ett filmkvällskalas är ett lugnare kalas för sju- och åttaåringar som gillar att mysa. Temat passar bra när det är mörkt ute, i en mindre lägenhet eller för ett sovkalas. Filtar, kuddar på golvet och en egen biljettkassa gör vardagsrummet till en biograf.',
      'Varva filmen med lekar före och efter så att det blir ett kalas och inte bara en film. Välj film i förväg tillsammans med barnet och kolla åldersgränsen, så slipper du diskussioner när gästerna har kommit. Popcorn i strutar hör till.',
      'Filmkvällskalaset finns för 7- och 8-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
  {
    slug: 'konstnarskalas',
    guide: 'tema-konstnarskalas',
    themes: ['konstnär'],
    heading: 'Konstnärskalas',
    description: 'Konstnärskalas för 7- och 8-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett konstnärskalas',
    paragraphs: [
      'På ett konstnärskalas får gästerna skapa egna konstverk att ta med hem. Temat passar kreativa sju- och åttaåringar och fungerar lika bra för barn som inte gillar att tävla. Gamla skjortor som målarrockar och en plastduk på bordet är bra att ha.',
      'Gör kalaset till en ateljé eller ett galleri. Låt barnen prova några olika tekniker och avsluta med en vernissage där varje konstverk visas upp. Torkplats för målningarna och påsar att bära hem dem i sparar mycket stress i slutet.',
      'Konstnärskalaset finns för 7- och 8-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
  {
    slug: 'pysselkalas',
    guide: 'tema-pysselkalas',
    themes: ['pyssla', 'pyssel'],
    heading: 'Pysselkalas',
    description: 'Pysselkalas för 7- och 8-åringar: kalaspaket med lekar, recept, inbjudan och diplom. Ladda ner direkt för 129 kr och skriv ut hemma.',
    seoHeading: 'Så ordnar du ett pysselkalas',
    paragraphs: [
      'Ett pysselkalas är för barn som tycker om att göra saker med händerna. Sju- och åttaåringar klarar mer avancerade pyssel och blir stolta över det de gjort. Material från hemmet räcker långt: papper, lim, garn, tejp och sådant som annars hade slängts.',
      'Ställ i ordning pysselstationerna innan gästerna kommer och låt barnen gå runt i sin egen takt. Planera några korta lekar mellan pysslen så att alla får röra sig. Det barnen gjort fungerar fint som kalaspåse att ta med hem.',
      'Pysselkalaset finns för 7- och 8-åringar. Paketet innehåller 20 färdiga lekar och aktiviteter, 20 recept, inbjudan att skriva ut och fylla i, diplom, länk till spellistor, tips på dekorationer samt checklista och körschema.',
    ],
  },
]

export function themePageFor(productTheme: string) {
  return themePages.find(t => t.themes.includes(productTheme))
}

/** By product name ("Astronautkalaset" -> rymdkalas), for pages that only get names (/tack). */
export function themePageForName(productName: string) {
  const name = productName.toLowerCase()
  return themePages.find(t => t.themes.some(theme => name.startsWith(theme)))
}
