// From kalaseriet.se CMS export
export type BlogPost = {
  slug: string
  title: string
  summary: string
  body: string  // HTML
  category: string
  date: string
  imageUrl: string
}

const SV_MONTHS: Record<string, string> = {
  januari: '01', februari: '02', mars: '03', april: '04', maj: '05', juni: '06',
  juli: '07', augusti: '08', september: '09', oktober: '10', november: '11', december: '12',
}

/**
 * Converts the human date string ("25 juni 2026") to ISO 8601 for Article
 * structured data. Schema dates must match what's visible on the page —
 * a mismatch is an inconsistency signal to Google.
 */
export function isoDate(date: string): string {
  const m = date.trim().match(/^(\d{1,2})\s+(\p{L}+)\s+(\d{4})$/u)
  if (!m) return ''
  const [, day, month, year] = m
  const mm = SV_MONTHS[month.toLowerCase()]
  return mm ? `${year}-${mm}-${day.padStart(2, '0')}` : ''
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'bjuda-hela-klassen-kalas',
    title: 'Bjuda hela klassen eller inte? Så gör du rättvist',
    summary: 'För- och nackdelar med att bjuda hela klassen, vad förskolan och skolan brukar säga, och fyra rättvisa sätt att bjuda färre utan att någon känner sig utanför.',
    body: `<h2>Att bjuda hela klassen känns rättvist men kan bli stort och dyrt. Att bjuda några få är enklare men kan göra att någon blir ledsen. Här går vi igenom båda vägarna och hur du gör för att det ska kännas rättvist för alla barn.</h2>
<h3>Vad säger förskolan och skolan?</h3><p>Många förskolor och skolor har en regel: delas inbjudningarna ut i gruppen, så ska alla i gruppen få en. Det är för att inget barn ska se de andra få ett kuvert och själv bli utan. Fråga läraren vad som gäller hos er innan du bestämmer dig.</p>
<h3>Fördelar med att bjuda hela klassen</h3><ul><li>Ingen blir utanför, och du slipper välja.</li><li>Barnen lär känna varandra bättre, vilket märks i klassen efteråt.</li><li>Det blir enkelt att dela ut inbjudningarna i skolan.</li></ul>
<h3>Nackdelar</h3><ul><li>20–25 barn kräver en lokal, fler vuxna och mer mat.</li><li>Det kan bli för mycket för ett barn som är blygt eller lätt blir trött.</li><li>Kostnaden per barn gör det dyrt.</li></ul>
<h3>Fyra rättvisa sätt att bjuda färre</h3>
<h3>1. Bjud en tydlig grupp</h3><p>Bjud alla i samma lilla grupp på förskolan, eller alla som barnet har i sin basgrupp. När urvalet följer en grupp som redan finns blir det lättare att förklara.</p>
<h3>2. Åldern plus en</h3><p>Barnet bjuder lika många som det fyller, plus ett. Regeln gör urvalet begripligt både för barnet och för andra föräldrar. Läs mer i guiden om <a href="/kalasbloggen/hur-manga-barn-bjuda-kalas">hur många barn man ska bjuda</a>.</p>
<h3>3. Skicka inbjudan hem</h3><p>Vill du bjuda några få, skicka inbjudan via sms eller e-post till föräldrarna i stället för att dela ut den i skolan. Be barnet att inte prata om kalaset i klassen.</p>
<h3>4. Två mindre kalas</h3><p>Ett litet kalas hemma med de närmaste vännerna och ett enkelt fika för klassen i skolan, om läraren tillåter det. Då får alla vara med på något sätt.</p>
<h3>Undvik att bjuda alla utom en</h3><p>Att bjuda hela klassen utom ett eller två barn är det som gör mest ont. Bjud hellre en mindre och tydligare grupp.</p>
<h3>Tre tips om du bjuder hela klassen</h3><ul><li>Hyr en lokal eller ha kalaset utomhus när vädret tillåter.</li><li>Be två–tre föräldrar stanna och hjälpa till.</li><li>Välj lekar som fungerar för många, som stafetter och skattjakt i lag. Läs våra <a href="/kalasbloggen/lekar-inomhus-barnkalas">inomhuslekar</a> för fler idéer.</li></ul>
<p>Oavsett hur många du bjuder skriver du ut inbjudan och diplomen från våra <a href="/kalas">kalaspaket</a> i så många exemplar du behöver. Se till exempel paketen för <a href="/kalas/7-8-aringar">7–8-åringar</a>, där klasskalas är vanligast.</p>`,
    category: 'Tips',
    date: '2 januari 2027',
    imageUrl: '/wf/images/covers/discokalaset-for-7-8-aringar.jpg',
  },
  {
    slug: 'hur-manga-barn-bjuda-kalas',
    title: 'Hur många barn ska man bjuda på kalaset?',
    summary: 'Tumregler för hur många gäster som passar barnets ålder, hemmets storlek och antalet vuxna, och hur du räknar med att några inte kommer.',
    body: `<h2>Fler gäster blir inte alltid roligare. För många barn i ett litet vardagsrum blir stökigt, och födelsedagsbarnet kan bli trött och ledset på sitt eget kalas. Här är tumreglerna som hjälper dig att hitta ett lagom antal.</h2>
<h3>Tumregeln: åldern plus en</h3><p>En gammal och användbar regel är att bjuda lika många barn som födelsedagsbarnet fyller, plus ett. En fyraåring bjuder fem, en sexåring sju. Det ger en grupp som är lätt att leda och där alla hinner leka med födelsedagsbarnet. Regeln är en utgångspunkt, inte ett tak.</p>
<h3>Lagom antal per ålder</h3><ul><li><strong>3–4 år:</strong> 4–6 barn. Många har en förälder med sig, så räkna med fler vuxna i rummet.</li><li><strong>5–6 år:</strong> 6–10 barn. Lagom för lagtävlingar och en skattjakt i två lag.</li><li><strong>7–8 år:</strong> 8–12 barn, eller hela klassen om lokalen räcker.</li></ul>
<h3>Räkna med vuxna</h3><p>En vuxen per fyra till fem barn är lagom för de yngsta, och en per sex–åtta barn från sju år. Med tolv femåringar behöver du alltså två–tre vuxna, inklusive dig själv.</p>
<h3>Räkna med ytan</h3><p>Ett vanligt vardagsrum rymmer ungefär åtta–tio barn som leker. Blir listan längre: hyr en lokal, flytta ut i trädgården eller välj lekar som går att göra vid bordet. Se våra <a href="/kalasbloggen/lekar-inomhus-barnkalas">inomhuslekar för små ytor</a>.</p>
<h3>Räkna med budgeten</h3><p>Mat, godispåsar och pris kostar per barn. Bestäm en summa per gäst, så blir det lätt att se hur många du har råd med. Läs mer om <a href="/kalasbloggen/budget-barnkalas-tips">kalas på budget</a>.</p>
<h3>Hela klassen eller inte?</h3><p>Många förskolor och skolor har en regel om att alla i gruppen ska bjudas om inbjudningarna delas ut där. Vill du bjuda färre, skicka inbjudan hem till föräldrarna i stället. Ett alternativ är att bjuda alla flickor eller alla pojkar, men det blir ofta någon som känner sig utanför.</p>
<h3>Tre tips</h3><ul><li>Räkna med att en eller två lämnar återbud, särskilt under förkylningssäsongen.</li><li>Låt födelsedagsbarnet vara med och välja vilka som ska bjudas.</li><li>Skriv sista svarsdag i inbjudan, så vet du antalet en vecka i förväg. Här finns <a href="/kalasbloggen/text-till-kalasinbjudan">färdiga texter till kalasinbjudan</a>.</li></ul>
<p>I våra <a href="/kalas">kalaspaket</a> skriver du ut inbjudan och diplomen i så många exemplar som du behöver, oavsett hur många som kommer. Paketen har också 20 lekar, recept och ett körschema.</p>`,
    category: 'Tips',
    date: '1 januari 2027',
    imageUrl: '/wf/images/covers/safarikalaset-for-4-aringar.jpg',
  },
  {
    slug: 'korschema-barnkalas',
    title: 'Körschema för barnkalaset, timme för timme',
    summary: 'Ett körschema från tre veckor före till sista gästen, med vem som gör vad under kalasdagen. Kopiera och fyll i ditt eget.',
    body: `<h2>Ett körschema gör att du slipper hålla allt i huvudet. När kalaset väl börjar vet du vad som kommer härnäst, och den andra vuxna vet vad den ska göra. Här är ett schema i två delar: förberedelserna veckorna före och själva dagen, timme för timme.</h2>
<h3>Tre veckor före</h3><ul><li>Bestäm datum, tid och tema tillsammans med barnet.</li><li>Gör gästlistan och skicka inbjudan. Se våra <a href="/kalasbloggen/text-till-kalasinbjudan">färdiga texter till kalasinbjudan</a>.</li><li>Fråga om allergier i inbjudan.</li></ul>
<h3>En vecka före</h3><ul><li>Räkna in svaren och påminn dem som inte svarat.</li><li>Välj lekar, och skriv dem i den ordning de ska göras.</li><li>Handla det som håller: dekorationer, priser, godispåsar, saft.</li><li>Skriv ut diplom, lekinstruktioner och de inbjudningar som ska delas ut på papper.</li></ul>
<h3>Dagen före</h3><ul><li>Baka tårtan eller muffinsen och förbered maten som tål att stå.</li><li>Gör skattjakten färdig och göm ledtrådarna.</li><li>Plocka undan det som kan gå sönder.</li><li>Gör en spellista och kontrollera högtalaren.</li></ul>
<h3>Kalasdagen, timme för timme (två timmar)</h3>
<p><strong>−1:00 Förberedelser.</strong> Duka, blåsa ballonger, ställa fram pyssel till dem som kommer först. Ladda telefonen för bilder.</p>
<p><strong>0:00 Gästerna kommer.</strong> En vuxen tar emot vid dörren och tar hand om ytterkläder och presenter. Den andra sitter med barnen vid pysslet eller en enkel lek.</p>
<p><strong>0:15 Första leken.</strong> Börja med något alla kan och som får igång gruppen, till exempel frysdans eller djurrörelser.</p>
<p><strong>0:30 Två–tre lekar till.</strong> Varva en lek med fart och en lugnare. Ha nästa lek redo innan den förra är slut.</p>
<p><strong>0:50 Mat och tårta.</strong> Sången, ljusen och bilden. En vuxen skär och delar ut, den andra fyller på saft.</p>
<p><strong>1:15 Kalasets höjdpunkt.</strong> Skattjakten, pinjatan eller hinderbanan. Det är det barnen kommer att prata om efteråt.</p>
<p><strong>1:40 Paket.</strong> Låt födelsedagsbarnet öppna paketen när alla sitter samlade, eller spara dem till efter kalaset om gruppen är stor.</p>
<p><strong>1:50 Avslutning.</strong> Diplom till alla, godispåse i handen och tack vid dörren.</p>
<h3>Vem gör vad?</h3><ul><li><strong>Vuxen 1, lekledaren:</strong> leder lekarna och håller tiden.</li><li><strong>Vuxen 2, värden:</strong> tar emot gäster, sköter mat och dryck och hjälper den som blir ledsen.</li><li><strong>Födelsedagsbarnet:</strong> får välja en lek och dela ut diplomen.</li></ul>
<h3>Tre tips</h3><ul><li>Skriv ut schemat och sätt det på kylskåpet, så att alla vuxna ser det.</li><li>Ha en reservlek för när något går fortare än planerat.</li><li>Det gör ingenting om schemat spricker. Barnen märker inte att något hoppades över.</li></ul>
<p>Hur långt ska kalaset vara för olika åldrar? Läs <a href="/kalasbloggen/hur-lange-ska-ett-barnkalas-vara">hur länge ett barnkalas ska vara</a>. Vill du slippa göra schemat själv? Alla våra <a href="/kalas">kalaspaket</a> har en färdig checklista och ett körschema, plus 20 lekar, recept, inbjudan och diplom.</p>`,
    category: 'Tips',
    date: '31 december 2026',
    imageUrl: '/wf/images/covers/cirkuskalaset-for-6-aringar.jpg',
  },
  {
    slug: 'lekar-inomhus-barnkalas',
    title: 'Lekar inomhus för barnkalas: 15 lekar för små ytor',
    summary: 'Kalas i lägenheten? Här är 15 inomhuslekar som fungerar i ett vardagsrum, utan att något går sönder eller grannarna klagar.',
    body: `<h2>De flesta barnkalas i Sverige hålls inomhus, och ofta i en vanlig lägenhet. Det går utmärkt, så länge lekarna är byggda för en liten yta. Här är femton som fungerar i ett vardagsrum, sorterade efter hur mycket plats och ljud de tar.</h2>
<h3>Lekar vid bordet eller på golvet</h3>
<h3>1. Kims lek</h3><p>Saker på en bricka, en handduk över och en sak som försvinner. Tar ingen plats alls och fungerar från fyra år.</p>
<h3>2. Viska vidare</h3><p>Alla sitter i ring och viskar ett ord vidare. Det blir alltid fel, och det är det roliga.</p>
<h3>3. Ritgissning</h3><p>En ritar på ett stort papper, de andra gissar. Låt de yngsta rita djur och de äldre rita saker från temat.</p>
<h3>4. Blinkleken</h3><p>En hemlig blinkare får de andra att somna genom att blinka åt dem. Passar sju–åttaåringar runt bordet efter tårtan.</p>
<h3>5. Memory med lock</h3><p>Samla lock från burkar, lägg par av klistermärken under och låt barnen leta. Inget springande.</p>
<h3>Lekar som rör sig lite</h3>
<h3>6. Frysdans</h3><p>Dansa när musiken spelar, frys när den tystnar. Behöver bara en matta.</p>
<h3>7. Följa John</h3><p>En leder och hittar på rörelser på stället: hoppa, snurra, smyga. Fungerar i hallen om det behövs.</p>
<h3>8. Kom alla mina kycklingar, inomhus</h3><p>Byt springandet mot att hoppa jämfota eller gå baklänges, så blir tempot lagom för ett vardagsrum.</p>
<h3>9. Ballongen får inte landa</h3><p>Alla hjälps åt att hålla en ballong i luften. Räkna slagen högt. Ofarligt för både barn och lampor.</p>
<h3>10. Mjukisbowling</h3><p>Plastflaskor eller toarullar som kägglor och en mjuk boll. Ställ upp i hallen eller längs soffan.</p>
<h3>Lekar som använder hela lägenheten</h3>
<h3>11. Skattjakt mellan rummen</h3><p>Ledtrådar gömda i kylen, under kudden och i tvättkorgen. Stäng dörren till rum som inte ska vara med.</p>
<h3>12. Gömma nallen</h3><p>En vuxen gömmer en nalle, barnen letar och den vuxna säger "varmt" eller "kallt". Lugnare än kurragömma.</p>
<h3>13. Hinderbana av kuddar</h3><p>Kuddar att hoppa mellan, ett bord att krypa under och en filt att åla genom. Låt barnen gå en i taget.</p>
<h3>14. Fiskdamm bakom soffan</h3><p>En vuxen bakom soffan fäster små påsar på "kroken". Alla får fiska, alla får napp.</p>
<h3>15. Mörkerlek med ficklampa</h3><p>Släck ner och leta efter gömda stjärnor eller bokstäver med ficklampa. Gör det mot slutet, när energin behöver gå ner.</p>
<h3>Tre tips för kalas i lägenhet</h3><ul><li>Plocka undan det som kan gå sönder och ställ glasbordet i ett annat rum.</li><li>Säg till grannarna i förväg, eller lägg en lapp i trapphuset. Det gör det lättare för alla.</li><li>Varva lekar som rör sig med lekar vid bordet, så att ljudnivån går upp och ner.</li></ul>
<p>Alla våra <a href="/kalas">kalaspaket</a> innehåller 20 lekar med instruktioner, och de flesta fungerar inomhus. Se till exempel <a href="/kalas/tema/detektivkalas">detektivkalas</a>, <a href="/kalas/tema/filmkvallskalas">filmkvällskalas</a> och <a href="/kalas/tema/pysselkalas">pysselkalas</a>, som passar särskilt bra inne.</p>`,
    category: 'Tips',
    date: '30 december 2026',
    imageUrl: '/wf/images/covers/detektivkalaset-for-6-aringar.jpg',
  },
  {
    slug: 'hur-lange-ska-ett-barnkalas-vara',
    title: 'Hur länge ska ett barnkalas vara? Tider per ålder',
    summary: 'Hur långt ska kalaset vara för 4-, 5-, 6- och 8-åringar? Här är lagom längd per ålder, med ett körschema för varje.',
    body: `<h2>Ett barnkalas som är för långt slutar ofta i trötthet och gråt, och ett som är för kort hinner aldrig komma igång. Lagom längd beror mest på barnens ålder. Här är vad som brukar fungera, med ett enkelt körschema för varje ålder.</h2>
<h3>Lagom längd per ålder</h3><ul><li><strong>3–4 år:</strong> en och en halv timme. Små barn orkar inte mer, och många behöver hem till vila.</li><li><strong>5–6 år:</strong> två timmar. Tillräckligt för lekar, tårta och en skattjakt utan att det tar slut på krafterna.</li><li><strong>7–8 år:</strong> två till två och en halv timme. Äldre barn orkar längre tävlingar och kan gärna avsluta med en film eller lugn lek.</li><li><strong>9 år och uppåt:</strong> upp till tre timmar, eller ett övernattningskalas för den som vill.</li></ul>
<h3>Körschema: 1,5 timme för 4-åringar</h3><ul><li>0:00 Gästerna kommer, fri lek eller pyssel vid bordet.</li><li>0:15 Två korta lekar, till exempel frysdans och fiskdamm.</li><li>0:40 Tårta och saft.</li><li>1:00 Paket och en lugn lek.</li><li>1:20 Diplom och godispåse, sedan hämtning.</li></ul>
<h3>Körschema: 2 timmar för 5–6-åringar</h3><ul><li>0:00 Gästerna kommer och klär ut sig.</li><li>0:15 Tre lekar med fart.</li><li>0:50 Mat och tårta.</li><li>1:15 Skattjakt eller hinderbana.</li><li>1:45 Paket, diplom och avslutning.</li></ul>
<h3>Körschema: 2,5 timme för 7–8-åringar</h3><ul><li>0:00 Gästerna kommer, en enkel uppvärmningslek.</li><li>0:15 Lagtävlingar eller femkamp.</li><li>1:00 Middag och tårta.</li><li>1:30 Skattjakt med gåtor.</li><li>2:00 Lugnt slut med film, quiz eller prisutdelning.</li></ul>
<h3>Vilken tid på dagen?</h3><p>För de yngsta fungerar förmiddag eller tidig eftermiddag bäst, efter frukost eller efter vilan. Från sju–åtta år går det fint med kalas efter skolan eller tidig kväll, gärna med middag i stället för bara tårta.</p>
<h3>Tre tips</h3><ul><li>Skriv sluttiden på inbjudan, så att föräldrarna vet när de ska hämta.</li><li>Planera en lek mer än du tror att du hinner, och stryk den om tiden tar slut.</li><li>Lägg tårtan i mitten av kalaset. Sockret ger ny energi till lekarna efteråt.</li></ul>
<p>Vill du ha schemat klart? Alla våra <a href="/kalas">kalaspaket</a> innehåller en checklista och ett körschema, plus 20 lekar anpassade efter åldern: <a href="/kalas/4-aringar">4 år</a>, <a href="/kalas/5-aringar">5 år</a>, <a href="/kalas/6-aringar">6 år</a> och <a href="/kalas/7-8-aringar">7–8 år</a>. <a href="/sa-funkar-det">Så funkar det</a>.</p>`,
    category: 'Tips',
    date: '29 december 2026',
    imageUrl: '/wf/images/covers/rymdkalaset-for-5-aringar.jpg',
  },
  {
    slug: 'text-till-kalasinbjudan',
    title: 'Text till kalasinbjudan: 15 färdiga formuleringar',
    summary: 'Vad ska stå i inbjudan till barnkalaset? Här är en checklista och 15 texter att kopiera, för alla åldrar och teman.',
    body: `<h2>Inbjudan är det första gästerna ser av kalaset. Den ska vara rolig att få, men framför allt tydlig, så att föräldrarna vet när, var och hur de svarar. Här är vad som måste stå med, följt av femton texter du kan kopiera rakt av.</h2>
<h3>Det här ska alltid stå med</h3><ul><li>Vem som fyller år och hur många år.</li><li>Datum och tid, både start och slut, så att föräldrarna vet när de ska hämta.</li><li>Adress, och portkod eller våning om det behövs.</li><li>Sista dag att svara (OSA) och hur: sms till ett nummer är enklast.</li><li>Om barnen ska ha något särskilt med sig: utklädnad, ytterkläder för lek ute eller badkläder.</li><li>En fråga om allergier, så att du kan planera maten i tid.</li></ul>
<h3>Enkla texter för alla åldrar</h3>
<p><strong>1.</strong> "Hurra! Elsa fyller 5 år och vill fira med dig! Välkommen på kalas lördag 14 mars kl. 14–16 på Storgatan 5. OSA senast 7 mars till Anna, 070-123 45 67. Berätta gärna om allergier."</p>
<p><strong>2.</strong> "Nu blir Leo 4! Kom och fira med lekar, tårta och bus söndag 3 maj kl. 10–12. Adress: Björkvägen 12. Svara senast 26 april på 070-123 45 67."</p>
<p><strong>3.</strong> "Du är bjuden på kalas! Maja fyller 7 och firar med kompisarna fredag 6 februari kl. 17–19. Vi bjuder på middag och tårta. OSA senast 30 januari."</p>
<h3>Texter med tema</h3>
<p><strong>4. Piratkalas:</strong> "Ohoj, sjörövare! Kapten Theo fyller 5 och kallar hela besättningen till skattjakt. Kom utklädd som pirat lördag 18 april kl. 13–15. Svara kaptenen senast 11 april."</p>
<p><strong>5. Dinosauriekalas:</strong> "ROOOAR! Ella fyller 4 och bjuder alla små dinosaurier till kalas i urtiden. Vi ses söndag 24 maj kl. 14–16."</p>
<p><strong>6. Rymdkalas:</strong> "3 … 2 … 1 … LYFT! Astronaut Noah fyller 6 och behöver en besättning till sitt rymduppdrag lördag 7 mars kl. 15–17. Uppskjutning från Ekvägen 3."</p>
<p><strong>7. Prinsesskalas:</strong> "Hennes kungliga höghet Alice fyller 4 och bjuder in till slottsbal. Klä dig gärna fint! Söndag 12 april kl. 14–16."</p>
<p><strong>8. Superhjältekalas:</strong> "Hjältar sökes! Hugo fyller 5 och behöver hjälp att rädda världen. Kom med din superkraft lördag 9 maj kl. 11–13."</p>
<p><strong>9. Detektivkalas:</strong> "Ett mysterium väntar … Agent Wilma fyller 6 och behöver skarpa detektiver lördag 21 mars kl. 14–16. Ta med ditt bästa förstoringsglas."</p>
<p><strong>10. Discokalas:</strong> "Dags att dansa! Saga fyller 8 och bjuder till disco med glitter och musik fredag 13 mars kl. 18–20."</p>
<p><strong>11. Vilda västern-kalas:</strong> "EFTERLYST: cowboys och cowgirls till Oscars 5-årskalas! Belöning: tårta. Sist sedd på Lindgatan 8 lördag 25 april kl. 14–16."</p>
<h3>Bra formuleringar för det praktiska</h3>
<p><strong>12. Om presenter:</strong> "Inga presenter behövs, det bästa är att du kommer!" eller "Vill du ge något önskar sig Elsa böcker."</p>
<p><strong>13. Om hämtning:</strong> "Kalaset slutar kl. 16, välkommen att hämta vid dörren."</p>
<p><strong>14. Om utelek:</strong> "Vi leker ute en stund, så ta med kläder efter vädret."</p>
<p><strong>15. Om syskon:</strong> "Inbjudan gäller den som får kortet, så att det inte blir för många barn."</p>
<h3>Tre tips</h3><ul><li>Skicka inbjudan två–tre veckor före kalaset, och tre veckor inför helger och lov.</li><li>Delar du ut inbjudningar i skolan eller förskolan: bjud alla i gruppen, eller dela ut dem utanför verksamheten.</li><li>Skriv ditt nummer två gånger, i texten och längst ner. Lappar tappas bort.</li></ul>
<p>Alla våra <a href="/kalas">kalaspaket</a> har en färdig inbjudan att skriva ut och fylla i, i samma tema som lekarna och diplomen. Se till exempel <a href="/kalas/tema/piratkalas">piratkalas</a>, <a href="/kalas/tema/rymdkalas">rymdkalas</a> och <a href="/kalas/tema/detektivkalas">detektivkalas</a>.</p>`,
    category: 'Tips',
    date: '28 december 2026',
    imageUrl: '/wf/images/covers/piratkalaset-for-5-aringar.jpg',
  },
  {
    slug: 'lekar-for-4-aringar',
    title: 'Lekar för 4-åringar: 12 kalaslekar utan förlorare',
    summary: 'Kalaslekar som fyraåringar klarar och tycker om: korta, tydliga och utan att någon åker ut.',
    body: `<h2>Fyraåringar vill vara med hela tiden, inte sitta och titta på när de har åkt ut. De bästa lekarna för fyraårskalaset är korta, har en enda regel och slutar med att alla får något. Här är tolv som brukar fungera.</h2>
<h3>1. Fiskdamm</h3><p>En filt över en soffa eller två stolar och ett "fiskespö" med en klädnypa i snöret. Någon bakom filten fäster en liten påse på kroken. Alla får fiska, och alla får napp.</p>
<h3>2. Frysdans</h3><p>Dansa när musiken spelar och stå still som en staty när den tystnar. För fyraåringar behöver ingen åka ut: den som rör sig får bara göra en rolig min.</p>
<h3>3. Skattjakt med bilder</h3><p>Fyraåringar kan inte läsa ledtrådar, men de förstår bilder. Rita eller fota platserna (kylskåpet, sängen, tvättkorgen) och låt barnen springa från bild till bild tills skatten dyker upp.</p>
<h3>4. Hela havet stormar, utan stolar som tas bort</h3><p>Gå runt stolarna till musiken och sätt dig när den tystnar. Låt antalet stolar vara lika många som barnen, så blir det fart utan gråt.</p>
<h3>5. Djurrörelser</h3><p>Ropa ett djur och alla rör sig som det: hoppa som en groda, smyg som en katt, trampa som en elefant. Barnen får gärna turas om att välja djur.</p>
<h3>6. Ballong i luften</h3><p>Hjälps alla åt att hålla ballongen i luften? Räkna högt hur många slag ni klarar. Lätt, säkert och inget som går sönder.</p>
<h3>7. Följa John</h3><p>En vuxen går först och hittar på rörelser genom rummet, sedan får födelsedagsbarnet leda. Fungerar fint som paus mellan två livligare lekar.</p>
<h3>8. Kims lek med fem saker</h3><p>Lägg fem saker på en bricka, ta bort en under en handduk och låt barnen gissa vilken som försvann. Fem saker räcker för den här åldern.</p>
<h3>9. Mjukisbowling</h3><p>Ställ upp tomma plastflaskor eller toarullar och rulla en mjuk boll. Alla får rulla, och alla kägglor ställs upp igen.</p>
<h3>10. Ritstafett på stort papper</h3><p>Rulla ut ett långt papper på golvet och låt barnen rita tillsammans på temat. Bra när några behöver lugna ner sig.</p>
<h3>11. Viska vidare med rörelser</h3><p>I stället för ord skickar ni en rörelse runt ringen: en klapp, ett hopp, en vinkning. Fyraåringar tycker det är roligt när det blir fel.</p>
<h3>12. Diplom till alla</h3><p>Avsluta med att varje barn får ett diplom med sitt namn. <a href="/kalas/4-aringar">Kalaspaketen för 4-åringar</a> har tryckfärdiga diplom.</p>
<h3>Tre tips för fyraårskalaset</h3><ul><li>Håll varje lek till fem–tio minuter och ha nästa redo.</li><li>Undvik små godisbitar och smådelar som kan sättas i halsen.</li><li>Räkna med en vuxen per fyra–fem barn och ett kalas på en och en halv till två timmar.</li></ul>
<p>Populära teman för fyraåringar är <a href="/kalas/tema/piratkalas">piratkalas</a>, <a href="/kalas/tema/dinosauriekalas">dinosauriekalas</a>, <a href="/kalas/tema/safarikalas">safarikalas</a> och <a href="/kalas/tema/prinsesskalas">prinsesskalas</a>.</p> <p>Vill du slippa planera själv? Våra <a href="/kalas/4-aringar">kalaspaket för 4-åringar</a> innehåller 20 färdiga lekar med instruktioner, 20 recept, inbjudan, diplom och länk till en spellista.</p>`,
    category: 'Tips',
    date: '27 december 2026',
    imageUrl: '/wf/images/covers/piratkalaset-for-4-aringar.jpg',
  },
  {
    slug: 'lekar-for-5-aringar',
    title: 'Lekar för 5-åringar: 12 kalaslekar med lagom utmaning',
    summary: 'Femåringar klarar enkla regler, lag och små uppdrag. Här är tolv kalaslekar som passar åldern.',
    body: `<h2>Femåringar orkar mer än fyraåringar och vill gärna klara ett uppdrag, men de tycker fortfarande inte om att förlora. Välj lekar med enkla regler, där alla gör något hela tiden. Här är tolv favoriter.</h2>
<h3>1. Skattjakt med ritade ledtrådar</h3><p>Fem–sex ledtrådar med enkla bilder och ett ord eller två. Femåringar tycker om att hjälpas åt att lösa dem, och skatten kan vara något som alla delar på.</p>
<h3>2. Frysdans med figurer</h3><p>När musiken stannar ropar du en figur: "pirat!", "dinosaurie!", "robot!". Alla fryser i den ställningen.</p>
<h3>3. Hinderbana</h3><p>Kuddar att hoppa mellan, ett bord att krypa under och ett rep att balansera på. Låt barnen gå banan en i taget och heja på varandra.</p>
<h3>4. Ägglopp med potatis</h3><p>En potatis på en sked från ena sidan rummet till den andra. Kokta ägg fungerar också, och tappar man börjar man bara om där man är.</p>
<h3>5. Kom alla mina kycklingar</h3><p>Den klassiska tafattleken, bäst ute i trädgården. Den som blir tagen hjälper vargen, så ingen behöver stå bredvid.</p>
<h3>6. Charader med djur</h3><p>Låt barnen dra en lapp med en bild på ett djur och visa det utan ljud. De andra gissar. Det blir mycket skratt.</p>
<h3>7. Pinjata</h3><p>Fyll den med små saker, inte bara godis. Låt de yngsta slå först, och håll de andra på ordentligt avstånd.</p>
<h3>8. Sanning om födelsedagsbarnet</h3><p>Ställ enkla frågor ("Är födelsedagsbarnets favoritfärg blå?"), och den som tror ja står upp. Gör födelsedagsbarnet till kalasets stjärna.</p>
<h3>9. Ballongtävling i lag</h3><p>Två lag, en ballong var. Lagen ska ta ballongen fram och tillbaka mellan knäna. Båda lagen får applåder.</p>
<h3>10. Rörelsetärning</h3><p>Gör en stor tärning av en kartong med en rörelse på varje sida: hoppa, snurra, klappa, åla som en orm. Barnen turas om att kasta.</p>
<h3>11. Kims lek med åtta saker</h3><p>Samma lek som för de yngre, men med fler saker. Femåringar blir förvånansvärt duktiga.</p>
<h3>12. Diplomutdelning</h3><p>Avsluta med diplom till alla, gärna med ett eget pris för varje barn ("modigaste piraten", "snabbaste roboten"). <a href="/kalas/5-aringar">Kalaspaketen för 5-åringar</a> har diplom klara att skriva ut.</p>
<h3>Tre tips för femårskalaset</h3><ul><li>Varva fartfyllda lekar med en lugn, till exempel ritning eller saga.</li><li>Låt lagen vara blandade och byt ofta, så blir ingen ensam förlorare.</li><li>Två timmar räcker gott, med tårta ungefär halvvägs.</li></ul>
<p>Populära teman för femåringar är <a href="/kalas/tema/superhjaltekalas">superhjältekalas</a>, <a href="/kalas/tema/rymdkalas">rymdkalas</a>, <a href="/kalas/tema/robotkalas">robotkalas</a> och <a href="/kalas/tema/vilda-vastern-kalas">vilda västern-kalas</a>.</p> <p>Vill du ha allt klart? Våra <a href="/kalas/5-aringar">kalaspaket för 5-åringar</a> innehåller 20 färdiga lekar med instruktioner, 20 recept, inbjudan, diplom och länk till en spellista.</p>`,
    category: 'Tips',
    date: '27 december 2026',
    imageUrl: '/wf/images/covers/superhjaltekalaset-for-5-aringar.jpg',
  },
  {
    slug: 'lekar-for-7-8-aringar',
    title: 'Lekar för 7- och 8-åringar: 12 lekar med tävling',
    summary: 'Sju- och åttaåringar vill tävla, lösa gåtor och vara lite läskiga. Här är tolv kalaslekar för åldern.',
    body: `<h2>Sju- och åttaåringar vill ha riktiga regler, lag och en chans att vinna. De klarar att läsa ledtrådar, lösa gåtor och vänta på sin tur. Här är tolv kalaslekar som brukar hålla igång hela gänget.</h2>
<h3>1. Skattjakt med gåtor</h3><p>Skriv ledtrådarna som gåtor eller chiffer, där svaret pekar ut nästa gömställe. Dela gärna upp barnen i två lag med olika vägar till samma skatt.</p>
<h3>2. Blinkleken</h3><p>En hemlig "blinkare" får de andra att somna genom att blinka åt dem. Den som gissar rätt vinner rundan. Fungerar bra vid bordet.</p>
<h3>3. Femkamp</h3><p>Fem korta grenar: ballongblåsning, tändstickstorn, sockbollskast, balansgång och en frågesport. Poäng till lagen, och en pokal eller medaljer till alla på slutet.</p>
<h3>4. Ritgissning</h3><p>En ritar, laget gissar, innan sanduret är slut. Skriv ord som passar temat: "tältvagn", "robot", "spöke".</p>
<h3>5. Musikquiz</h3><p>Spela början på låtar barnen känner, och lagen skriver ner vilken det är. Låt födelsedagsbarnet välja några av låtarna.</p>
<h3>6. Gömma i mörkret</h3><p>Släck ner och leta med ficklampa. Bestäm tydligt vilka rum som gäller, och låt den som hittas hjälpa till att leta.</p>
<h3>7. Pappersflygplanstävling</h3><p>Alla viker ett flygplan och ni tävlar i längst flygtur och snyggast plan. Lägg en tejpbit som startlinje.</p>
<h3>8. Vem är jag?</h3><p>En lapp med en kändis eller figur i pannan, och barnet får ställa ja- eller nej-frågor tills det gissar rätt.</p>
<h3>9. Experimentstationer</h3><p>Bikarbonat och ättika i en flaska med en ballong över, eller mentos i läsk utomhus. Barnen går runt i små grupper.</p>
<h3>10. Stafett med uppdrag</h3><p>Varje lagmedlem springer till en lapp, gör uppdraget (tio hopp, säga alfabetet baklänges till F) och springer tillbaka.</p>
<h3>11. Bygg det högsta tornet</h3><p>Spagetti och marshmallows eller pappersmuggar. Lagen får tio minuter, och tornet måste stå själv i tio sekunder.</p>
<h3>12. Prisutdelning</h3><p>Avsluta med diplom och ett pris per barn, till exempel "bästa lagkamrat" eller "klurigaste lösningen". <a href="/kalas/7-8-aringar">Kalaspaketen för 7–8-åringar</a> har diplom klara att skriva ut.</p>
<h3>Tre tips för kalaset med 7–8-åringar</h3><ul><li>Lag gör tävlingarna roligare och mildrar förlusterna, byt lag mellan lekarna.</li><li>Ha en lek i reserv om något går snabbare än du tror.</li><li>Två och en halv timme brukar fungera, gärna med en film eller lugn lek mot slutet.</li></ul>
<p>Populära teman för sju- och åttaåringar är <a href="/kalas/tema/vetenskapskalas">vetenskapskalas</a>, <a href="/kalas/tema/discokalas">discokalas</a>, <a href="/kalas/tema/filmkvallskalas">filmkvällskalas</a> och <a href="/kalas/tema/sportkalas">sportkalas</a>.</p> <p>Vill du ha allt klart? Våra <a href="/kalas/7-8-aringar">kalaspaket för 7–8-åringar</a> innehåller 20 färdiga lekar med instruktioner, 20 recept, inbjudan, diplom och länk till en spellista.</p>`,
    category: 'Tips',
    date: '27 december 2026',
    imageUrl: '/wf/images/covers/vetenskapskalaset-for-7-8-aringar.jpg',
  },
  {
    slug: 'tema-vilda-vastern-kalas',
    title: 'Vilda västern-kalas: Guide till ranchen, lekar och meny',
    summary: 'Så gör du ett vilda västern-kalas för 5-åringar, med saloon, cowboylekar och mat kring lägerelden.',
    body: `<h2>Ett vilda västern-kalas gör gästerna till cowboys och cowgirls för en dag. Femåringar älskar att rida på käpphästar, leta guld och hålla ordning i stan som sheriff. Här är vår guide till en dag på ranchen.</h2>
<h3>Stämningen</h3><p>Brunt, rött och rutigt. En "saloon" med skylt vid dörren, höbalar av kuddar och filtar, rutiga dukar på bordet och en "Efterlyst"-affisch med födelsedagsbarnets foto.</p>
<h3>Inbjudningar</h3><p>Gör inbjudan som en efterlysningsaffisch: "Efterlyst: cowboys och cowgirls till kalas", med tid, plats och en belöning i form av tårta.</p>
<h3>Utklädnad</h3><p>En hatt, en scarf runt halsen och en sheriffstjärna av guldpapper. Stjärnorna kan gästerna klippa själva när de kommer.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Guldletningen</strong>: guldmålade stenar eller chokladpengar gömmer sig i sandlådan eller en låda med ris, och barnen vaskar fram dem.</li>
<li><strong>Käpphästracet</strong>: en kort bana runt möblerna på käpphäst eller med en pinne mellan benen.</li>
<li><strong>Lassokastet</strong>: kasta ringar av rep eller pappersringar över flaskor eller stolsben.</li>
<li><strong>Lägerelden</strong>: alla sätter sig runt en "eld" av ficklampor och rött papper, sjunger och äter tårta.</li>
</ul>
<h3>Maten</h3><p>Korv med bröd, "cowboybönor" i små skålar, majskolvar, saft i plastmuggar och en tårta formad som en cowboyhatt eller med en sheriffstjärna.</p>
<h3>Kalaspåsen</h3><p>Sheriffstjärnan, några chokladpengar och ett diplom som "Stans bästa sheriff".</p>
<p><a href="/kalas/tema/vilda-vastern-kalas">Vilda västern-kalaset finns för 5-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/vilda-vastern-kalaset-for-5-aringar.jpg',
  },
  {
    slug: 'tema-filmkvallskalas',
    title: 'Filmkvällskalas: Guide till biografen, lekar och meny',
    summary: 'Så gör du ett filmkvällskalas för 7- och 8-åringar, med en egen biograf hemma, lekar före filmen och popcorn.',
    body: `<h2>Ett filmkvällskalas är ett lugnare kalas för sju- och åttaåringar som gillar att mysa. Det passar när det är mörkt ute, i en mindre lägenhet eller som ett sovkalas. Här är vår guide till en egen biograf hemma.</h2>
<h3>Stämningen</h3><p>Filtar och kuddar på golvet framför skärmen, ljusslingor, en biljettkassa vid dörren och en "kiosk" där gästerna hämtar popcorn och dricka.</p>
<h3>Inbjudningar</h3><p>Gör inbjudan som en biobiljett med rad och plats. Välj filmen i förväg tillsammans med barnet, kontrollera åldersgränsen och skriv gärna vilken film det blir.</p>
<h3>Utklädnad</h3><p>Mjukisbyxor och favoritfilt räcker. Vill ni ha en röd matta kan gästerna komma uppklädda som filmstjärnor.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Röda mattan</strong>: gästerna går in på en röd handduk eller filt och poserar för fotograferna.</li>
<li><strong>Gissa filmen</strong>: en i taget mimar en känd barnfilm medan de andra gissar.</li>
<li><strong>Filmljud</strong>: någon spelar upp kända ljud och melodier, och laget som först säger vilken film de kommer från får poäng.</li>
<li><strong>Premiären</strong>: biljetterna rivs, ljuset släcks och filmen börjar. Tårtan kan bli paus mitt i filmen.</li>
</ul>
<h3>Maten</h3><p>Popcorn i strutar, minipizzor eller tacos innan filmen, frukt i bitar, saft och en tårta formad som en filmrulle eller en popcornstrut.</p>
<h3>Kalaspåsen</h3><p>Biobiljetten som minne, en liten påse godis eller popcorn och ett diplom som "Kvällens filmkritiker".</p>
<p><a href="/kalas/tema/filmkvallskalas">Filmkvällskalaset finns för 7- och 8-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/filmkvallskalaset-for-7-8-aringar.jpg',
  },
  {
    slug: 'tema-konstnarskalas',
    title: 'Konstnärskalas: Guide till ateljén, skapande och meny',
    summary: 'Så gör du ett konstnärskalas för 7- och 8-åringar, med egen ateljé, konstlekar och en vernissage på slutet.',
    body: `<h2>På ett konstnärskalas får gästerna skapa egna konstverk att ta med hem. Temat passar kreativa sju- och åttaåringar och fungerar lika bra för barn som inte gillar att tävla. Här är vår guide till en ateljé och en vernissage hemma.</h2>
<h3>Stämningen</h3><p>Plastduk på bordet, staffli av en kartong, burkar med penslar och färg, och ett snöre med klädnypor där konstverken torkar. Färgglada fläckar av papper på väggarna sätter stämningen.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en inbjudan till en vernissage: "Du är inbjuden att ställa ut på Galleri [barnets namn]". Be gästerna ha kläder som får bli kladdiga.</p>
<h3>Utklädnad</h3><p>En gammal skjorta som målarrock och en basker av svart papper eller filt. Klart.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Stafettmålningen</strong>: alla målar på samma stora papper, en i taget, och får bara lägga till en sak per tur.</li>
<li><strong>Blind teckning</strong>: rita en kompis utan att titta på pappret. Resultaten blir roliga och ingen kan misslyckas.</li>
<li><strong>Konstjakten</strong>: barnen letar efter föremål i en viss färg i rummet och gör ett collage av dem.</li>
<li><strong>Vernissagen</strong>: alla konstverk hängs upp, gästerna går runt med saft i plastglas och varje konstnär får berätta om sitt verk.</li>
</ul>
<h3>Maten</h3><p>Smörgåsar i form av paletter med grönsaker som färgklickar, fruktspett i regnbågens färger, saft och en tårta där barnen själva får dekorera med strössel och glasyr.</p>
<h3>Kalaspåsen</h3><p>Konstverket barnet gjorde, en liten pensel eller några kritor och ett diplom som "Kalasets konstnär".</p>
<p><a href="/kalas/tema/konstnarskalas">Konstnärskalaset finns för 7- och 8-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/konstnarskalaset-for-7-8-aringar.jpg',
  },
  {
    slug: 'tema-pysselkalas',
    title: 'Pysselkalas: Guide till pysselstationer, lekar och meny',
    summary: 'Så gör du ett pysselkalas för 7- och 8-åringar, med pysselstationer, lekar emellan och en kalaspåse de gjort själva.',
    body: `<h2>Ett pysselkalas är för barn som tycker om att göra saker med händerna. Sju- och åttaåringar klarar mer avancerade pyssel och blir stolta över det de gjort. Här är vår guide till ett kalas med pysselstationer.</h2>
<h3>Stämningen</h3><p>Ett bord per pysselstation med allt material framplockat i lådor eller muggar. Skyltar med vad som görs vid varje station hjälper barnen att gå runt själva.</p>
<h3>Inbjudningar</h3><p>Gör inbjudan som ett litet pyssel: ett vikt kort med något att klippa ut eller färglägga. Skriv att gästerna får ta med sig allt de gör hem.</p>
<h3>Utklädnad</h3><p>Ingen utklädnad behövs, men ett förkläde eller en gammal skjorta skyddar kläderna mot lim och färg.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Pysselstationerna</strong>: till exempel armband av pärlor, egna pins av kartong och papperstrolldjur. Barnen går runt i sin egen takt.</li>
<li><strong>Pappersflygtävlingen</strong>: alla viker ett pappersflygplan, och flygplanen tävlar om längst flygtur.</li>
<li><strong>Byggutmaningen</strong>: i lag bygger barnen det högsta tornet av sugrör och tejp på fem minuter.</li>
<li><strong>Utställningen</strong>: alla visar vad de gjort innan det är dags för tårta.</li>
</ul>
<h3>Maten</h3><p>Små mackor och grönsaker som går att äta med en hand, popcorn i strutar barnen pysslat själva, saft och en tårta som barnen dekorerar tillsammans.</p>
<h3>Kalaspåsen</h3><p>Allt barnet har pysslat, en påse att bära det i som de dekorerat själva och ett diplom som "Pysselmästare".</p>
<p><a href="/kalas/tema/pysselkalas">Pysselkalaset finns för 7- och 8-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/pysselkalaset-for-7-8-aringar.jpg',
  },
  {
    slug: 'tema-detektivkalas',
    title: 'Detektivkalas: Guide till mysteriet, lekar och meny',
    summary: 'Så gör du ett detektivkalas för 6-åringar, med ett mysterium att lösa, ledtrådslekar och mat för små spanare.',
    body: `<h2>På ett detektivkalas löser gästerna ett mysterium tillsammans. Temat passar nyfikna sexåringar som gillar gåtor, ledtrådar och att leta. Här är vår guide till ett fall som hela kalaset hjälps åt att lösa.</h2>
<h3>Stämningen</h3><p>Ett detektivkontor hemma: en skrivbordslampa, avspärrningsband av papper vid "brottsplatsen", fotspår av papper på golvet och en anslagstavla där ledtrådarna sätts upp under kalaset.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som ett hemligt uppdrag: "Detektiver sökes, ett mysterium måste lösas". Skriv tid och plats i en enkel kod som barnet och föräldrarna får knäcka tillsammans.</p>
<h3>Utklädnad</h3><p>En hatt, ett förstoringsglas och ett detektivkort med namn och foto, som gästerna kan fylla i när de kommer.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Det försvunna föremålet</strong>: något har försvunnit från kalasbordet, kanske tårtljusen. Ledtrådar gömda i rummet leder fram till var det finns.</li>
<li><strong>Fingeravtrycken</strong>: barnen gör sina fingeravtryck med stämpeldyna och jämför dem med förstoringsglaset.</li>
<li><strong>Vad har ändrats?</strong>: barnen tittar på ett bord med saker, går ut, och när de kommer in har en sak flyttats eller försvunnit.</li>
<li><strong>Fallet är löst</strong>: detektiverna samlas, berättar hur de löste fallet och får sitt diplom, sedan tårta.</li>
</ul>
<h3>Maten</h3><p>Smörgåsar utskurna som förstoringsglas, "bevispåsar" med popcorn eller frukt, saft och en tårta med fotspår av glasyr.</p>
<h3>Kalaspåsen</h3><p>Ett litet förstoringsglas, detektivkortet barnet gjorde och ett diplom som "Mästerdetektiv".</p>
<p><a href="/kalas/tema/detektivkalas">Detektivkalaset finns för 6-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/detektivkalaset-for-6-aringar.jpg',
  },
  {
    slug: 'tema-spokkalas',
    title: 'Spökkalas: Guide till mysigt rysliga lekar och meny',
    summary: 'Så gör du ett spökkalas för 6-åringar, med lagom mycket spänning, spöklekar och mat i svart och orange.',
    body: `<h2>Ett spökkalas bjuder på lagom mycket spänning för sexåringar som gillar att rysa lite. Det passar extra bra kring Halloween men fungerar hela året. Här är vår guide till ett kalas som är mer mysigt än läskigt.</h2>
<h3>Stämningen</h3><p>Dämpat ljus, ficklampor och ljusslingor. Spöken av vita sopsäckar eller lakan, spindelnät av bomull i hörnen och orange och svarta ballonger. Ha alltid taklampan nära till hands för den som tycker att det blir för mörkt.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en hälsning från ett snällt spöke som bjuder in till sitt slott. Skriv gärna att gästerna får komma utklädda.</p>
<h3>Utklädnad</h3><p>Ett lakan med hål, en häxhatt, en mantel eller lite ansiktsmålning. Det viktiga är att det är roligt, inte att det är otäckt.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Spökjakten</strong>: små pappersspöken är gömda i rummet och barnen letar med ficklampor.</li>
<li><strong>Mumien</strong>: barnen lindar in varandra i toapapper i par. Snabbast och snyggast mumie vinner en applåd.</li>
<li><strong>Spöket kommer</strong>: som "Under hökens vingar": spöket försöker fånga de andra när de springer över golvet.</li>
<li><strong>Spökhistorien</strong>: alla samlas med ficklampor och en vuxen berättar en kort, snäll spökhistoria innan tårtan.</li>
</ul>
<h3>Maten</h3><p>Bananspöken med ögon av russin, mandariner som pumpor, korv inlindad som mumier i smördeg och en svart eller orange tårta med spöken av maräng.</p>
<h3>Kalaspåsen</h3><p>En liten ficklampa eller ett självlysande armband, några spökklistermärken och ett diplom som "Modig spökjägare".</p>
<p><a href="/kalas/tema/spokkalas">Spökkalaset finns för 6-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/spokkalaset-for-6-aringar.jpg',
  },
  {
    slug: 'tema-djungelkalas',
    title: 'Djungelkalas: Guide till regnskog, djurlekar och meny',
    summary: 'Så gör du ett djungelkalas för 4-åringar, med en regnskog hemma, djurlekar och mat för små upptäcktsresande.',
    body: `<h2>På ett djungelkalas blir vardagsrummet en regnskog full av djur. Temat passar fyraåringar som gillar att röra sig, härma djurläten och leta efter saker. Här är vår guide till en expedition genom djungeln.</h2>
<h3>Stämningen</h3><p>Grönt överallt: gröna band eller crêpepapper från taket som lianer, gröna ballonger och gosedjur som apor, ormar och tigrar gömda i rummet. En filt över ett bord blir en grotta att krypa in i.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en kallelse till en djungelexpedition och be gästerna tala om vilket djur de tycker mest om. Det djuret kan sedan dyka upp i lekarna.</p>
<h3>Utklädnad</h3><p>Djuröron av papper på ett diadem, ansiktsmålning med morrhår eller tigerränder och en kikare av två toarullar räcker gott.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Djurjakten</strong>: gosedjur är gömda i rummet och barnen letar tillsammans. Varje djur som hittas får ett läte som alla härmar.</li>
<li><strong>Lianbanan</strong>: barnen kryper under band som hänger från stolar och bord och svingar sig fram som apor, utan att riva ner några lianer.</li>
<li><strong>Härma djuret</strong>: en vuxen visar ett djurkort och alla rör sig som det djuret tills musiken stannar.</li>
<li><strong>Vattenhålet</strong>: en lugn stund där alla djur samlas, en kort saga om djungeln och sedan tårta.</li>
</ul>
<h3>Maten</h3><p>Fruktspett i djungelns färger, bananer, små smörgåsar utskurna som djur, vatten i egna flaskor och en grön tårta med djur av marsipan eller plast.</p>
<h3>Kalaspåsen</h3><p>Ett litet gosedjur eller djurfigur, djurklistermärken och ett diplom som "Modig djungelforskare".</p>
<p><a href="/kalas/tema/djungelkalas">Djungelkalaset finns för 4-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/djungelkalaset-for-4-aringar.jpg',
  },
  {
    slug: 'tema-ninjakalas',
    title: 'Ninjakalas: Guide till ninjaskola, lekar och meny',
    summary: 'Så gör du ett ninjakalas för 6-åringar, med ninjaskola, smyglekar och mat för smidiga krigare.',
    body: `<h2>Ett ninjakalas är för barn som vill vara snabba, smidiga och tysta som skuggor. Temat ger gott om rörelse och passar en livlig grupp sexåringar. Här är vår guide till en dag i ninjaskolan.</h2>
<h3>Stämningen</h3><p>Svart, rött och en färg per gäst. Häng upp papperslyktor, lägg ut mattor eller madrasser som träningsyta och sätt upp en tavla där varje ninjas klarade prov bockas av.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som ett hemligt meddelande till ninjaskolans nya elever, gärna med en ledtråd som måste läsas i en spegel.</p>
<h3>Utklädnad</h3><p>Ett pannband i barnets egen färg räcker för att bli ninja. Låt gästerna få sitt pannband vid dörren, så är alla utklädda från start.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Smygprovet</strong>: barnen ska smyga fram till en vuxen som står med ryggen till. Hör hon något vänder hon sig om och alla fryser.</li>
<li><strong>Laserbanan</strong>: snören eller band spänns kors och tvärs i en korridor, och ninjorna tar sig igenom utan att nudda.</li>
<li><strong>Balansprovet</strong>: gå längs ett rep på golvet med en ärtpåse på huvudet.</li>
<li><strong>Ninjaexamen</strong>: varje barn visar sitt bästa ninjasteg och får sitt diplom, sedan tårta.</li>
</ul>
<h3>Maten</h3><p>Små risbollar eller sushi-liknande rullar av smörgåsbröd, gurkstavar med dipp, ätpinnar att öva med och en tårta med ett ninjapannband av marsipan.</p>
<h3>Kalaspåsen</h3><p>Pannbandet barnet bar på kalaset, några klistermärken och ett diplom som "Utexaminerad ninja".</p>
<p><a href="/kalas/tema/ninjakalas">Ninjakalaset finns för 6-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/ninjakalaset-for-6-aringar.jpg',
  },
  {
    slug: 'tema-prinsesskalas',
    title: 'Prinsesskalas: Guide till slott, lekar och kunglig meny',
    summary: 'Så gör du ett prins- och prinsesskalas för 4-åringar, med kronor, slottslekar och en festmåltid för hela hovet.',
    body: `<h2>Ett prins- och prinsesskalas är för barn som drömmer om slott, kronor och sagor. Här är vår guide till en dag på slottet, där både prinsar och prinsessor är välkomna.</h2>
<h3>Stämningen</h3><p>Guld, rosa, lila eller kungsblått, välj två färger och håll dig till dem. En "tron" av en stol med en filt över, en röd matta av en handduk vid dörren och girlanger med små flaggor gör vardagsrummet till en slottssal.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som ett kungligt brev: "Du är inbjuden till slottet". Skriv gärna att alla får komma utklädda till prins, prinsessa, riddare eller drake, så känner sig ingen utanför.</p>
<h3>Utklädnad</h3><p>Kronor av guldpapper kan gästerna göra själva när de kommer, det blir både välkomstaktivitet och utklädnad. En mantel av ett tygstycke räcker långt.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Kronverkstaden</strong>: barnen dekorerar sina egna kronor med klistermärken och glitter när de kommer, så har alla något att göra medan resten anländer.</li>
<li><strong>Kungen/drottningen säger</strong>: som "Simon säger", fast med kungliga order som att niga, buga eller rida runt på en käpphäst.</li>
<li><strong>Rädda draken</strong>: leta efter en gosedjursdrake som har gömt sig i slottet. Den som hittar den får gömma den nästa gång.</li>
<li><strong>Balen</strong>: dansstopp till musik, där alla fryser som statyer när musiken tystnar.</li>
</ul>
<h3>Maten</h3><p>En "kunglig festmåltid" med små smörgåsar utskurna som kronor, fruktspett som trollstavar, saft i "bägare" och en tårta med en krona på toppen.</p>
<h3>Kalaspåsen</h3><p>Kronan barnet gjorde själv, ett litet smycke eller en ring och ett diplom som "Hedersgäst på slottet".</p>
<p><a href="/kalas/tema/prinsesskalas">Prins &amp; Prinsesskalaset finns för 4-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/prins-prinsesskalaset-for-4-aringar.jpg',
  },
  {
    slug: 'tema-discokalas',
    title: 'Discokalas: Guide till dansgolv, lekar och festmeny',
    summary: 'Så gör du ett discokalas för 7- och 8-åringar, med dansgolv, danslekar och mat som orkar hela kvällen.',
    body: `<h2>Ett discokalas är för barn som älskar musik och att dansa. Sju- och åttaåringar gillar att visa upp sina danssteg, och temat kräver nästan ingen förberedelse. Här är vår guide till ett dansgolv hemma.</h2>
<h3>Stämningen</h3><p>Släck taklampan och använd färgade lampor, ljusslingor eller en discokula. Flytta undan möblerna så att det blir ett riktigt dansgolv, och ha en lugnare hörna med kuddar för den som behöver pausa.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en biljett till kvällens disco och be varje gäst skriva sin favoritlåt på svarstalongen. Då har du spellistan klar och alla väntar på sin låt.</p>
<h3>Utklädnad</h3><p>Glitter, paljetter, solglasögon och neonfärger. Den som vill kan klä ut sig till sin favoritartist.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Dansstopp</strong>: alla dansar tills musiken tystnar och fryser då som statyer. Den som rör sig hjälper till som domare nästa omgång.</li>
<li><strong>Spegeldansen</strong>: barnen dansar två och två, den ena leder och den andra härmar, sedan byter de.</li>
<li><strong>Gruppens koreografi</strong>: låt barnen hitta på en kort dans i små lag och visa den för de andra. Applåder till alla.</li>
<li><strong>Röda mattan</strong>: varje gäst går ut på "scenen" och poserar medan de andra är fotografer.</li>
</ul>
<h3>Maten</h3><p>Mat som går att äta mellan danserna: minipizzor, grönsaksstavar med dipp, popcorn, mycket vatten och en tårta med strössel i alla färger.</p>
<h3>Kalaspåsen</h3><p>Ett självlysande armband, ett par roliga solglasögon och ett diplom som "Kvällens dansare".</p>
<p><a href="/kalas/tema/discokalas">Discokalaset finns för 7- och 8-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '28 november 2026',
    imageUrl: '/wf/images/covers/discokalaset-for-7-8-aringar.jpg',
  },
  {
    slug: 'tema-aventyrskalas',
    title: 'Äventyrskalas: Guide till karta, lekar och meny',
    summary: 'Så gör du ett äventyrskalas för 4- och 5-åringar, med skattkarta, upptäcktsfärd och mat för små upptäckare.',
    body: `<h2>Äventyrskalas är för barn som vill ut och upptäcka. Temat är friare än pirater eller dinosaurier, så det passar en blandad barngrupp. Här är vår guide till en upptäcktsfärd på kalaset.</h2>
<h3>Stämningen</h3><p>Grönt, brunt och naturmaterial. Kalaset fungerar lika bra i en park eller skogsdunge som hemma: häng upp en karta på väggen, ställ ut ryggsäckar, ficklampor och en kompass, och låt ett tält eller en koja av filtar bli basläger.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som ett uppdrag: "Upptäcktsresande sökes till expedition". Rita en liten karta på baksidan som visar vägen till kalaset.</p>
<h3>Utklädnad</h3><p>Keps eller solhatt, en ryggsäck och en kikare av två toarullar räcker. Den som vill kan komma som djungelforskare, polarresenär eller skattletare.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Kartjakten</strong>: följ en enkel bildkarta från station till station. Vid varje station väntar en ledtråd till nästa, och den sista leder till en skattkista.</li>
<li><strong>Djungelstigen</strong>: en bana med "stenar" av kuddar att kliva på och en "flod" av en blå filt som inte får nuddas.</li>
<li><strong>Vad finns i ryggsäcken?</strong>: barnen känner på saker i en ryggsäck och gissar vad expeditionen behöver.</li>
<li><strong>Lägerelden</strong>: en lugn stund med en ficklampa som "eld", en kort saga om en expedition och kalasets tårta.</li>
</ul>
<h3>Maten</h3><p>"Expeditionsproviant" i små påsar med russin, majskrokar och fruktbitar, korv i bröd vid "lägret", vatten i egna flaskor och en tårta med en skattkarta av glasyr.</p>
<h3>Kalaspåsen</h3><p>En liten ficklampa eller kompass, en ritad karta att ta hem och ett diplom som "Modig upptäcktsresande".</p>
<p><a href="/kalas/tema/aventyrskalas">Äventyrskalaset finns för 4- och 5-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '30 oktober 2026',
    imageUrl: '/wf/images/covers/aventyrskalaset-for-5-aringar.jpg',
  },
  {
    slug: 'tema-vetenskapskalas',
    title: 'Vetenskapskalas: Guide till experiment, dekoration och meny',
    summary: 'Så gör du ett vetenskapskalas för barn 6 till 8 år, med enkla experiment från köket, labbrockar och forskarmat.',
    body: `<h2>Vetenskapskalas passar nyfikna barn som alltid frågar varför. Här är vår guide till ett kalas där gästerna blir forskare och experimenten görs med sådant som finns i köket.</h2>
<h3>Stämningen</h3><p>Vitt, grönt och lite neon. Täck bordet med en plastduk (det blir kladdigt), ställ fram glasburkar och mätkannor som "labbutrustning" och sätt upp en skylt med "Kalaslabbet". En lista med "dagens experiment" på väggen ger barnen något att se fram emot.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en antagning till forskarskolan: "Du är utvald till kalaslabbet". Be gästerna ta med kläder som får bli fläckiga.</p>
<h3>Utklädnad</h3><p>Gamla vita skjortor eller förkläden blir labbrockar, och skyddsglasögon från en leksaksaffär eller simglasögon gör alla till riktiga forskare. Ett namnskylt med "Dr" framför namnet uppskattas.</p>
<h3>Experiment i prioritetsordning</h3>
<ul>
<li><strong>Vulkanen</strong>: bikarbonat och ättika med lite karamellfärg i en plastflaska som står i en balja. Barnen gissar först hur högt det ska skumma.</li>
<li><strong>Ballongen som blåser upp sig själv</strong>: häll ättika i en flaska, fyll en ballong med bikarbonat, trä den över flaskhalsen och lyft.</li>
<li><strong>Färgfyrverkeri i mjölk</strong>: droppa karamellfärg i en tallrik mjölk och nudda med en tops doppad i diskmedel.</li>
<li><strong>Lavalampan</strong>: vatten, matolja och karamellfärg i ett glas, sedan en bit brustablett. Ett lugnt experiment att avsluta med.</li>
</ul>
<p>En vuxen håller i flaskorna och ättikan, och allt görs i en balja eller på en plastduk.</p>
<h3>Maten</h3><p>"Provrörsdryck" i genomskinliga muggar, "atomer" av vindruvor och ost på pinne, pizzabitar som "forskarlunch" och en tårta med en vulkan av glass eller bär.</p>
<h3>Kalaspåsen</h3><p>Ett förstoringsglas, ett litet experiment att göra hemma med bruksanvisning och ett diplom som "Kalaslabbets forskare".</p>
<p><a href="/kalas/tema/vetenskapskalas">Vetenskapskalaset finns för 6-åringar och för 7- och 8-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '29 oktober 2026',
    imageUrl: '/wf/images/covers/vetenskapskalaset-for-6-aringar.jpg',
  },
  {
    slug: 'tema-sportkalas',
    title: 'Sportkalas: Guide till grenar, lag och meny',
    summary: 'Så gör du ett sportkalas för barn 6 till 8 år, med lag, grenar och prisutdelning där alla får vara med och vinna.',
    body: `<h2>Sportkalas är rätt val för barn som har svårt att sitta still. Här är vår guide till ett kalas med lag, grenar och en prisutdelning där alla får diplom.</h2>
<h3>Stämningen</h3><p>Ett sportkalas behöver mest plats. Trädgården, en park eller en gympasal fungerar bäst, men många grenar går att göra inomhus med lite möbelflytt. Koner av muggar, startlinjer av maskeringstejp och en visselpipa till "domaren" sätter stämningen direkt.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en kallelse till en tävling: "Du är uttagen till kalasets mästerskap". Skriv tydligt om det blir utomhus, så att gästerna kommer i kläder och skor som tål att springa i.</p>
<h3>Utklädnad</h3><p>Sportkläder räcker långt. Gör gärna egna lagtröjor med nummer av tejp, eller dela ut pannband i två lagfärger när gästerna kommer.</p>
<h3>Grenar i prioritetsordning</h3>
<ul>
<li><strong>Hinderbanan</strong>: hoppa över kuddar, krypa under en filt och slalom mellan koner, på tid eller som stafett.</li>
<li><strong>Precisionsgrenen</strong>: kasta ärtpåsar eller bollar i hinkar på olika avstånd, där hinkarna längst bort ger flest poäng.</li>
<li><strong>Lagstafett</strong>: lagen springer med en ägg-och-sked eller en ballong mellan knäna. Samarbete väger lika tungt som fart.</li>
<li><strong>Prisutdelningen</strong>: alla får diplom och en egen kategori, som "bästa lagkamrat" eller "snabbaste fötterna", så att ingen går hem som förlorare.</li>
</ul>
<h3>Maten</h3><p>Mycket vatten och saft, fruktbitar i "energiboxar", pastasallad eller korv med bröd som "matchmat" och en tårta formad som en fotboll eller en medalj.</p>
<h3>Kalaspåsen</h3><p>En medalj av papp eller choklad, ett pannband i lagfärgen och ett diplom.</p>
<p><a href="/kalas/tema/sportkalas">Sportkalaset finns för 6-åringar och för 7- och 8-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '29 oktober 2026',
    imageUrl: '/wf/images/covers/sportkalaset-for-6-aringar.jpg',
  },
  {
    slug: 'tema-robotkalas',
    title: 'Robotkalas: Guide till dekoration, lekar och meny',
    summary: 'Så gör du ett robotkalas för 4- och 5-åringar, från robotdans och kartongrobotar till robotmat och kalaspåse.',
    body: `<h2>Robotkalas är perfekt för små teknikfantaster, och det mesta går att bygga av sådant som annars hamnar i återvinningen. Här är vår guide till ett kalas i robotfabriken.</h2>
<h3>Stämningen</h3><p>Silver, blått och lite neonfärger. Klä några kartonger i aluminiumfolie och ställ dem som "maskiner" i rummet, häng upp ljusslingor och spela elektronisk musik med pip och surr när gästerna kommer.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som ett meddelande från robotfabriken: "Ny robot sökes för uppdrag den 12 maj". En ritad robot med kalasdetaljerna på displayen gör den rolig att läsa högt för barnet.</p>
<h3>Utklädnad</h3><p>En kartong med armhål blir robotkropp, och en mindre kartong eller en papperspåse blir huvud. Kapsyler, knappar och folie som limmas på ger panel och lampor. Bygg gärna dräkterna tillsammans som första aktivitet.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Robotdansen</strong>: barnen dansar som robotar med stela armar och fryser i en robotpose när musiken tystnar.</li>
<li><strong>Robotkommandon</strong>: en vuxen är robotchef och ger kommandon som "gå tre steg framåt" eller "snurra ett varv". Den som gör fel blir hjälprobot.</li>
<li><strong>Bygg en robot</strong>: lag bygger en robotkompis av kartonger, toarullar och tejp på tio minuter.</li>
<li><strong>Batteriladdning</strong>: en lugn stund där robotarna "laddar" med en saga eller ett pussel innan tårtan.</li>
</ul>
<h3>Maten</h3><p>"Muttrar och skruvar" av ostbågar och kringlor, smörgåsar utstansade som kugghjul, grönsaker med dipp som "kablar" och en tårta med en robot av godis på toppen.</p>
<h3>Kalaspåsen</h3><p>Robotklistermärken, ett litet pyssel att bygga hemma och ett diplom som "Certifierad robotingenjör".</p>
<p><a href="/kalas/tema/robotkalas">Robotkalaset finns för 4- och 5-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '29 oktober 2026',
    imageUrl: '/wf/images/covers/robotkalaset-for-5-aringar.jpg',
  },
  {
    slug: 'tema-cirkuskalas',
    title: 'Cirkuskalas: Guide till dekoration, lekar och meny',
    summary: 'Så gör du ett cirkuskalas för barn 6 till 8 år, där varje gäst blir artist, från manege och jonglering till popcorn och föreställning.',
    body: `<h2>Cirkuskalas passar barn som gillar att visa vad de kan. Här är vår guide till ett kalas där alla gäster är artister och kvällen slutar med en föreställning.</h2>
<h3>Stämningen</h3><p>Rött, gult och vitt i ränder. Häng upp ballonger och vimplar i taket, lägg ett rep i en cirkel på golvet som manege och ställ stolarna runt den som publikplatser. Klassisk cirkusmusik med trumvirvel gör resten.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en biljett till "Den stora föreställningen", med tid, plats och en rad för gästens artistnamn. Be gärna gästerna fundera på vilket nummer de vill göra.</p>
<h3>Utklädnad</h3><p>En randig tröja, hängslen och en röd näsa räcker för en clown. Den som hellre vill vara akrobat, trollkarl eller cirkusdirektör kan komma i hatt och kavaj. Ansiktsmålning på plats är ett bra sätt att starta kalaset.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Artistskolan</strong>: stationer där barnen tränar på att jonglera med sjalar, balansera en bok på huvudet och gå på ett rep som ligger på golvet.</li>
<li><strong>Clownstafetten</strong>: lag som springer med stora skor eller en ballong mellan knäna och lämnar över en clownnäsa.</li>
<li><strong>Trollkarlens låda</strong>: gissa vad som döljs i en låda bara genom att känna, en lugnare lek mitt i kalaset.</li>
<li><strong>Föreställningen</strong>: avsluta med att varje barn visar sitt nummer i manegen, gärna för föräldrarna vid hämtningen.</li>
</ul>
<h3>Maten</h3><p>Popcorn i strutar, "clownsmörgåsar" med ansikten av grönsaker, fruktspett i cirkusfärger och en randig tårta. Saft serverad i små plastglas med sugrör som i en kiosk.</p>
<h3>Kalaspåsen</h3><p>En röd clownnäsa, några ballonger och ett diplom som "Kvällens stjärnartist".</p>
<p><a href="/kalas/tema/cirkuskalas">Cirkuskalaset finns för 6-åringar och för 7- och 8-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '29 oktober 2026',
    imageUrl: '/wf/images/covers/cirkuskalaset-for-6-aringar.jpg',
  },
  {
    slug: 'tema-rymdkalas',
    title: 'Rymdkalas: Guide till dekoration, lekar och meny',
    summary: 'Så gör du ett rymdkalas för barn 4 till 8 år, från mörklagd raket och planetjakt till rymdmat och kalaspåse.',
    body: `<h2>Rymdkalas passar lika bra för fyraåringar som drömmer om stjärnor som för åttaåringar som vill bli astronauter. Här är vår guide till ett kalas i omloppsbana.</h2>
<h3>Stämningen</h3><p>Mörkblått, svart och silver. Dra för gardinerna, häng upp stjärnor av folie i taket och använd en ficklampa eller en stjärnprojektor om du har en. En stor kartong med fönster blir en raket som barnen kan krypa in i.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en biljett till en rymdresa, med avgångstid, "uppskjutningsplats" (er adress) och en ruta för passagerarens namn. Barnen tycker om att visa upp sin biljett när de kommer.</p>
<h3>Utklädnad</h3><p>Ett par tomma petflaskor som spraymålas silver och fästs med band blir syrgastuber. En vit overall eller pyjamas fungerar som rymddräkt, och en hjälm går att göra av en papperskasse med ett utklippt visir.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Planetjakten</strong>: ballonger i olika färger är planeter som är gömda i huset. Laget som hittar alla först har "kartlagt solsystemet".</li>
<li><strong>Uppskjutningen</strong>: alla räknar ner från tio och hoppar så högt de kan på noll. Upprepa mellan lekarna, det blir kalasets signal för att byta aktivitet.</li>
<li><strong>Månpromenaden</strong>: barnen ska ta sig över golvet i "låg gravitation", i slow motion, utan att röra vid "kratrarna" (kuddar).</li>
<li><strong>Rymdvarelsen</strong>: en variant av kurragömma där den som letar är en rymdvarelse och de andra är astronauter som gömmer sig i mörkret med ficklampa.</li>
</ul>
<h3>Maten</h3><p>"Asteroider" (popcorn eller chokladbollar), "planeter" av melonbollar, "rymdmat" i form av smoothie i flaska med sugrör och en mörkblå tårta med strössel som stjärnor.</p>
<h3>Kalaspåsen</h3><p>Självlysande stjärnor till taket, ett klistermärke med en raket och ett astronautdiplom.</p>
<p><a href="/kalas/tema/rymdkalas">Rymdkalaset finns för 4- och 5-åringar och Astronautkalaset för 6–8 år</a>, båda med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '29 oktober 2026',
    imageUrl: '/wf/images/covers/rymdkalaset-for-5-aringar.jpg',
  },
  {
    slug: 'tema-safarikalas',
    title: 'Safarikalas: Guide till dekoration, lekar och meny',
    summary: 'Allt du behöver för ett safarikalas för 4- och 5-åringar, från djurspårning och kikare till savannmat och kalaspåse.',
    body: `<h2>Safarikalas är perfekt för barn som älskar djur, och det går att ordna med det mesta du redan har hemma. Här är vår guide till en dag på savannen.</h2>
<h3>Stämningen</h3><p>Grönt, beige och djurmönster. Häng gröna pappersremsor som lianer i dörröppningen, ställ ut gosedjur som vilda djur runt om i rummet och spela djurläten eller trummusik när gästerna kommer.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en kallelse till en safariexpedition: "Guider sökes för att hitta savannens djur". Ett tryckt tassavtryck i hörnet gör den direkt igenkännbar.</p>
<h3>Utklädnad</h3><p>Keps eller solhatt, en beige skjorta och en ryggsäck räcker för en safariguide. Den som hellre vill vara djur kan få en mask av papptallrik med öron, eller ansiktsmålning med morrhår.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Djurspaningen</strong>: gosedjur eller bilder av djur är gömda i huset. Barnen letar med kikare gjorda av två toarullar och bockar av djuren på en lista med bilder.</li>
<li><strong>Härma djuret</strong>: en vuxen visar en bild av ett djur och barnen rör sig och låter som det, från smygande lejon till trampande elefanter.</li>
<li><strong>Vattenhålet</strong>: en stoldans där stolarna är "vattenhål" och djuren måste hitta ett när musiken tystnar.</li>
<li><strong>Spåra djuren</strong>: följ fotspår av papper genom huset till en låda med en överraskning.</li>
</ul>
<h3>Maten</h3><p>"Apbröd" (bananer eller bananbröd), fruktspett som "papegojor", ostbågar som "lejonsvansar" och en tårta med djur i marsipan eller plast.</p>
<h3>Kalaspåsen</h3><p>Ett litet plastdjur, en kikare av toarullar som barnen gjort själva och ett diplom som safariguide.</p>
<p><a href="/kalas/tema/safarikalas">Safarikalaset finns för 4- och 5-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '29 oktober 2026',
    imageUrl: '/wf/images/covers/safarikalaset-for-5-aringar.jpg',
  },
  {
    slug: 'tema-superhjaltekalas',
    title: 'Superhjältekalas: Guide till lekar, utklädnad och mat',
    summary: 'Så gör du ett superhjältekalas där varje barn får vara hjälte för en dag, från mantlar och uppdrag till hjältemat och kalaspåse.',
    body: `<h2>Superhjältekalas fungerar för barn från fyra år och uppåt, och det kräver nästan ingen rekvisita. Här är vår guide till hur du lägger upp kalaset.</h2>
<h3>Stämningen</h3><p>Starka färger: rött, blått och gult. Rita stora "POW!" och "BAM!"-bubblor på papper och tejpa upp på väggarna, och gör en stadssiluett av svarta sopsäckar eller kartong längs en vägg. Spela filmmusik med mycket trummor när gästerna kommer.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som ett hemligt uppdrag: "Staden behöver din hjälp, inställ dig klockan 14.00." Be gästerna komma utklädda eller lova att de får göra sin egen dräkt på plats.</p>
<h3>Utklädnad</h3><p>En mantel av en gammal handduk, ett tygstycke eller en uppklippt t-shirt räcker. Masker i papp med ett gummiband, och en hjältelogga som barnen ritar själva och tejpar på bröstet. Låt varje barn hitta på sitt hjältenamn när de kommer, det blir en bra start.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Hjälteträningen</strong>: en hinderbana med kuddar att hoppa över, en tunnel av stolar och en "laserkorridor" av snören att kliva mellan.</li>
<li><strong>Rädda gosedjuren</strong>: gosedjur är gömda runt om i rummet och ska räddas tillbaka till "sjukhuset" innan tiden är slut.</li>
<li><strong>Frys-hjälten</strong>: dansstopp där alla fryser i sin bästa hjältepose när musiken tystnar.</li>
<li><strong>Superstyrka</strong>: lag som bär ballonger mellan sig utan att använda händerna.</li>
</ul>
<h3>Maten</h3><p>"Kryptonitgelé" (grön gelé), hjältesmörgåsar utstansade som blixtar, fruktspett i röda och blå färger och en tårta med barnets hjältelogga.</p>
<h3>Kalaspåsen</h3><p>En mask, ett klistermärke med en blixt och ett diplom för "Årets hjälte". Mer behövs inte.</p>
<p><a href="/kalas/tema/superhjaltekalas">Superhjältekalaset finns för 4-, 5- och 6-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '29 oktober 2026',
    imageUrl: '/wf/images/covers/superhjaltekalaset-for-5-aringar.jpg',
  },
  {
    slug: 'tema-dinosauriekalas',
    title: 'Dinosauriekalas: Guide till dekoration, lekar och meny',
    summary: 'Allt du behöver för ett dinosauriekalas för 4- och 5-åringar, från fossiljakt och dinoägg till urtidsmat och kalaspåse.',
    body: `<h2>Dinosauriekalas passar både barn som kan alla dinosauriernas namn och barn som mest vill vråla som en T-rex. Här är vår guide till ett kalas från urtiden.</h2>
<h3>Stämningen</h3><p>Grönt och brunt. Klipp stora blad av grönt papper och tejpa upp i hörnen, ställ ut krukväxter och några plastdinosaurier på bordet. Fotspår av papper från dörren och in till kalasrummet visar gästerna vägen.</p>
<h3>Inbjudningar</h3><p>Skriv inbjudan som en expedition: "Forskare sökes till en utgrävning". Inbjudan kan gärna se ut som ett gammalt fynd, med ett fotavtryck av en dinosaurie i hörnet.</p>
<h3>Utklädnad</h3><p>En ryggkam av filt eller kartong som fästs på en tröja räcker långt. Den som vill kan komma som forskare med keps, kikare och ryggsäck i stället.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Fossiljakten</strong>: göm plastdinosaurier eller "ben" av pasta i en sandlåda eller en balja med ris, och låt barnen gräva fram dem med penslar och skedar.</li>
<li><strong>Dinoäggen</strong>: frys in små plastdinosaurier i ballonger med vatten. Barnen får "kläcka" äggen med varmt vatten och skedar.</li>
<li><strong>Vulkanen</strong>: en vuxen visar ett utbrott med bikarbonat och ättika i en kopp gömd i en sandhög. Enkelt och alltid lika populärt.</li>
<li><strong>T-rex-tafatt</strong>: tafatt där den som har den ska gå med korta T-rex-armar.</li>
</ul>
<h3>Maten</h3><p>"Dinoägg" (kokta ägg eller vindruvor), grönsaksstavar som "träd", korv i bröd som "dinosauriefötter" och en grön tårta med dinosaurier i plast på toppen.</p>
<h3>Kalaspåsen</h3><p>En liten plastdinosaurie, ett "fossil" av saltdeg och ett diplom som utbildad dinosaurieforskare.</p>
<p><a href="/kalas/tema/dinosauriekalas">Dinosauriekalaset finns för 4- och 5-åringar</a> med 20 färdiga lekar och aktiviteter, 20 recept, inbjudan, diplom, spellistor, dekorationstips och körschema.</p>`,
    category: 'Tema-guide',
    date: '29 oktober 2026',
    imageUrl: '/wf/images/covers/dinosauriekalaset-for-4-aringar.jpg',
  },
  {
    slug: 'diy-kalaspase',
    title: 'DIY-kalaspåse: Billiga och roliga gåvor barnen kommer älska',
    summary: 'Här är våra bästa tips på hur du skapar enkla, prisvärda och uppskattade kalaspåsar.',
    body: `<p>En kalaspåse är det perfekta sättet att avsluta ett kalas och ge barnen något att ta med hem. Här är våra bästa tips på hur du skapar enkla, prisvärda och uppskattade kalaspåsar.</p>
<h3>Små presenter</h3>
<p>Fyll påsarna med små leksaker, klistermärken eller pysselmaterial. Välj gärna saker som knyter an till kalastemat, så hänger påsen ihop med resten av kalaset.</p>
<h3>Godis och snacks</h3>
<p>Inget slår en påse fylld med godis eller popcorn! Använd våra färdiga kalaspåsar med roliga mönster och färger för att ge dem en extra festlig känsla. Kombinera gärna med ett klistermärke eller en liten hälsning för att göra dem ännu mer personliga.</p>
<h3>Tema för kalaspåsen</h3>
<p>Om kalaset har ett tema, varför inte matcha kalaspåsen med det? För ett prinsesstema kan du lägga till små kronor eller glitterprodukter, medan ett djungeltema kan innehålla djurklistermärken eller små figurer. Våra temaprodukter gör det enkelt att skapa en genomtänkt look.</p>
<h3>Gör det personligt</h3>
<p>Lägg till barnens namn på påsarna för en personlig touch. Fler idéer för kalaspåsar som passar ett visst tema finns i <a href="/kalasbloggen#temaguider">våra temaguider</a>.</p>
<p>Kalaspåsar är en liten gest som gör stort intryck. För fler tips och produkter som gör det enkelt att skapa en minnesvärd kalasfinal, kolla in <a href="/kalas">kalasen</a>!</p>`,
    category: 'Tips',
    date: '25 juni 2026',
    imageUrl: '/wf/images/blogg/photo-1586738730873.jpg',
  },
  {
    slug: 'checklista-allt-du-behover-for-ett-lyckat-barnkalas',
    title: 'Checklista: Allt du behöver för ett lyckat barnkalas',
    summary: 'Checklista för barnkalaset: allt från gästlista, inbjudan och tema till mat, lekar, kalaspåsar och dagen efter, punkt för punkt.',
    body: `<h2>Att hålla koll på allt inför ett barnkalas kan kännas överväldigande, men med en praktisk checklista blir det både enkelt och roligt att planera. Här är de viktigaste punkterna att tänka på.</h2>
<h3>Dekorationer</h3>
<p>Välj ett tema som barnet älskar och dekorera därefter. Tematiska tallrikar, muggar och ballonger kan förvandla vilket rum som helst till en festlig plats. Våra färdiga temapaket gör det enkelt att skapa en röd tråd genom hela kalaset.</p>
<h3>Mat och dryck</h3>
<p>Satsa på barnvänliga alternativ som små mackor, fruktspett och muffins. Glöm inte att inkludera något för de vuxna gästerna också! Med våra engångsartiklar blir det enkelt att servera och städa efteråt.</p>
<h3>Aktiviteter</h3>
<p>Förbered några roliga aktiviteter eller lekar som passar åldersgruppen. Klassiska alternativ som fiskdamm eller skattjakt är alltid populära, och våra aktivitetskit gör det enkelt att komma igång.</p>
<h3>Kalaspåsar</h3>
<p>Avsluta kalaset med att ge varje barn en påse fylld med små överraskningar. Håll det enkelt: några små saker som passar temat räcker långt.</p>
<h3>Glöm inte detaljerna</h3>
<p>Tänk på att fixa inbjudningar i god tid och dubbelkolla att du har allt hemma dagen innan kalaset. Våra checklistor och kalaspaket hjälper dig att inte missa något viktigt.</p>
<p>Med denna checklista har du allt du behöver för att skapa ett lyckat och stressfritt barnkalas. För ännu fler tips och produkter, <a href="/kalas">bläddra bland kalasen</a>!</p>`,
    category: 'Tips',
    date: '25 maj 2026',
    imageUrl: '/wf/images/blogg/photo-1509163245925.jpg',
  },
  {
    slug: 'sa-skapar-du-en-magisk-skattjakt-till-barnkalaset',
    title: 'Så skapar du en magisk skattjakt till barnkalaset',
    summary: 'Skattjakter är en spännande aktivitet som barn älskar och som kan lyfta vilket kalas som helst! Här är en guide för att skapa en oförglömlig skattjakt.',
    body: `<h2>Skattjakter är en spännande aktivitet som barn älskar och som kan lyfta vilket kalas som helst! Här är en guide för att skapa en oförglömlig skattjakt.</h2>
<h3>Planera kartan</h3>
<p>Börja med att rita en karta som visar de platser där ledtrådar finns gömda. Använd enkla symboler och färger så att barnen lätt kan följa den. Våra skattjaktskit inkluderar färdiga kartor och ledtrådar för enkel planering.</p>
<h3>Göm ledtrådarna</h3>
<p>Göm ledtrådarna på platser som är både roliga och utmanande att hitta. Varje ledtråd kan leda till nästa tills skatten avslöjas – till exempel en påse fylld med godis eller små leksaker.</p>
<h3>Avslöja skatten</h3>
<p>Skattjakten når sin höjdpunkt när barnen hittar den gömda skatten. Våra dekorerade kalaspåsar och små presenter är perfekta för att skapa en minnesvärd final.</p>
<h3>Mer inspiration</h3>
<p>På <a href="/kalas">kalaseriet.se</a> hittar du allt du behöver för att skapa en skattjakt som blir dagens höjdpunkt! Skattjakter passar extra bra på ett <a href="/kalas/tema/piratkalas">piratkalas</a> eller ett <a href="/kalas/tema/aventyrskalas">äventyrskalas</a>.</p>`,
    category: 'Tips',
    date: '25 april 2026',
    imageUrl: '/wf/images/blogg/photo-1469406396016.jpg',
  },
  {
    slug: 'enkla-och-roliga-lekar-for-kalaset',
    title: 'Enkla och roliga lekar för kalaset – både inomhus och utomhus',
    summary: 'Att planera roliga lekar är nyckeln till ett lyckat kalas! Här är två favoriter som garanterat skapar glädje och energi.',
    body: `<h2>Att planera roliga lekar är nyckeln till ett lyckat kalas! Här är två favoriter som garanterat skapar glädje och energi.</h2>
<h3>Dansstopp</h3>
<p>Sätt på musik och låt barnen dansa så vilt de vill – men när musiken stannar gäller det att frysa på stället! En lek som alltid lockar till skratt. Vill du lägga till lite extra kul? Ha några små priser redo, och dela gärna ut diplom till alla, de ingår i <a href="/kalas">våra kalaspaket</a>.</p>
<h3>Fiskdamm</h3>
<p>Fiskdammen är en riktig klassiker! Dela ut små överraskningar i färgglada påsar som barnen kan fiska upp. Påsar i olika färger gör det lätt att dela ut en till varje barn.</p>
<p>Vill du ha fler tips på lekar och aktiviteter som passar just ert kalas? Lekar för ett visst tema hittar du i <a href="/kalasbloggen#temaguider">våra temaguider</a>, och färdiga paket bland <a href="/kalas">kalasen</a>.</p>`,
    category: 'Tips',
    date: '25 mars 2026',
    imageUrl: '/wf/images/blogg/photo-1627764940620.jpg',
  },
  // ─── SEO-optimerade nya inlägg (riktade mot organisk Google-trafik) ───
  {
    slug: 'lekar-for-6-aringar',
    title: 'Lekar för 6-åringar: 12 favoriter som funkar på varje kalas',
    summary: 'Här är våra 12 mest populära kalaslekar för 6-åringar — bevisade i skarpt läge och alla med tydliga instruktioner.',
    body: `<h2>Söker du roliga lekar till sex-årskalaset? Här är vår testade samling — alla anpassade efter vad sex-åringar älskar, klarar och blir engagerade av.</h2>
<h3>1. Klassisk fiskdamm</h3><p>Ett laken eller en filt över en stol, en fiskespö med klädnypa, och små godispåsar att fiska upp. Funkar varje gång.</p>
<h3>2. Skattjakt med karta</h3><p>Rita en enkel karta över hemmet. 5-6 ledtrådar leder till en gömd skatt. I <a href="/kalas/6-aringar">våra kalaspaket</a> finns 20 färdiga lekar och aktiviteter med instruktioner.</p>
<h3>3. Stoppdans</h3><p>Pop på en spellista, dansa loss — när musiken stannar måste alla frysa. Den som rör sig är ute.</p>
<h3>4. Pinjata</h3><p>Slå sönder en pinjata fylld med godis. Sex-åringar älskar fysiken i det.</p>
<h3>5. Charader för barn</h3><p>Skriv ut djur, yrken eller saker på lappar. Barnen drar och agerar utan ord.</p>
<h3>6. Limbo</h3><p>En kvast eller käpp + reggae-musik = vinnande kombination.</p>
<h3>7. Hetast på stolarna</h3><p>En stol mindre än antal barn. När musiken stannar — kämpa om en stol.</p>
<h3>8. Pussel-tävling</h3><p>Två lag, två pussel. Vinnaren får pris.</p>
<h3>9. Ballong-volleyboll</h3><p>Ett rep mellan två stolar, ballong istället för boll. Inomhus-vänligt och säkert.</p>
<h3>10. Mjölkkartong-bowling</h3><p>Töm 6 mjölkkartonger, ställ upp som kägglor, rulla en boll.</p>
<h3>11. Memory IRL</h3><p>Vänd lock från små burkar uppochner. Barnen letar par.</p>
<h3>12. Diplom-ceremoni</h3><p>Avsluta med att alla får ett diplom. <a href="/kalas/6-aringar">Våra kalaspaket inkluderar tryckfärdiga diplom</a>.</p>
<p>Populära teman för sexåringar är <a href="/kalas/tema/superhjaltekalas">superhjältekalas</a>, <a href="/kalas/tema/cirkuskalas">cirkuskalas</a> och <a href="/kalas/tema/vetenskapskalas">vetenskapskalas</a>.</p> <p>Vill du ha allt klart? Våra <a href="/kalas/6-aringar">kalaspaket för 6-åringar</a> innehåller 20 färdiga lekar med instruktioner och tips på rekvisita, plus länk till en spellista för kalaset.</p>`,
    category: 'Tips',
    date: '25 februari 2026',
    imageUrl: '/wf/images/blogg/photo-1627764940620.jpg',
  },
  {
    slug: 'budget-barnkalas-tips',
    title: 'Budget-barnkalas: Så fixar du minnesvärt kalas under 1000 kr',
    summary: 'Komplett guide till att hålla ett barnkalas under 1000 kronor — utan att tumma på upplevelsen för barnen.',
    body: `<h2>Ett bra kalas behöver inte kosta tusentals kronor. Vi visar exakt vad du kan göra för att hålla budgeten utan att kalaset känns billigt.</h2>
<h3>Inbjudningar: 0 kr</h3><p>Skriv ut hemma istället för att beställa. <a href="/kalas">Våra kalaspaket inkluderar tema-matchade inbjudningsmallar</a> — bara att fylla i namn och datum.</p>
<h3>Dekorationer: max 150 kr</h3><p>Ballonger från IKEA (29 kr för 50 st), wimpel i pappersremsor du klipper själv, blommor från trädgården. Färdiga PDF-dekorationer från oss att skriva ut hemma.</p>
<h3>Mat: 200-300 kr</h3><p>Tre val: muffins (40 kr för 12 st), popcorn (15 kr), fruktspett (50 kr). Skippa cateringen — barnen vill ha snacks de känner igen.</p>
<h3>Kalaspåsar: 250 kr för 10 barn</h3><p>Köp i bulk på Clas Ohlson eller Åhléns. Klistermärken, små klossar, lite godis. Sätter sammans till ca 25 kr per påse. Vår <a href="/kalasbloggen/diy-kalaspase">DIY-kalaspåse-guide</a> har fler tips.</p>
<h3>Aktiviteter & lekar: 0 kr</h3><p>Här ligger värdet — välj rätt lekar och det räcker. <a href="/kalas">Våra kalaspaket</a> kostar 129 kr och innehåller 20 testade lekar.</p>
<h3>Total: ca 700-1000 kr</h3><p>Jämför med ett kalas på lekland, som för 8 barn ofta kostar betydligt mer.</p>
<p><strong>Pro-tipset:</strong> Investera de pengar du sparar på dekorationer/cateringen i en kvalitativ huvudaktivitet — t.ex. ett tema som ger struktur till hela dagen. Idéer finns i <a href="/kalasbloggen#temaguider">våra temaguider</a>.</p>`,
    category: 'Tips',
    date: '25 januari 2026',
    imageUrl: '/wf/images/blogg/photo-1586738730873.jpg',
  },
  {
    slug: 'tema-piratkalas',
    title: 'Piratkalas: Komplett guide för dekoration, lekar och meny',
    summary: 'Allt du behöver för att fixa ett piratkalas barnen kommer prata om i månader — från inbjudan till skattjakten.',
    body: `<h2>Piratkalas är en av de mest älskade temana för barn 4-8 år. Här är hela vår guide till hur du sätter ihop ett oförglömligt piratkalas.</h2>
<h3>Stämningen</h3><p>Mörkrött, svart och guld. Pirat-flaggor (kan skrivas ut), guldmynt utspridda, sjökort på väggen. Spotify har bra "Pirate Music"-spellistor.</p>
<h3>Inbjudningar</h3><p>Skriv på papper du bränt kanterna på (med vuxen-hjälp) eller skriv ut piratteman direkt från <a href="/kalas/piratkalaset-for-4-aringar">vårt piratkalaspaket</a>.</p>
<h3>Klädsel</h3><p>Be alla barn komma utklädda. Pirathattar i kartong, ögonlapp i svart papper, randiga T-shirts — enkelt och hemmagjort funkar bäst.</p>
<h3>Lekar i prioritetsordning</h3>
<ul>
<li><strong>Skattjakten</strong> — höjdpunkten. 6-8 ledtrådar runt huset, skatten är en kista med godis och små leksaker.</li>
<li><strong>Walk the plank</strong> — en planka på golvet, barnen ska balansera utan att "falla i havet"</li>
<li><strong>Pirat-tatueringar</strong> — tillfälliga tatueringar (köp på Åhléns) som de får sätta på själva</li>
<li><strong>Mjölkkartong-skepp</strong> — bygg pappskepp och kapprodda i baljor med vatten</li>
</ul>
<h3>Maten</h3><p>"Skeppsskorpor" (kex), "havsvatten" (blå festis), fruktspett som "skattens juveler", piratkaka med flaggor.</p>
<h3>Kalaspåsen</h3><p>Sjörövarpåse med guldmynt (godis), en ögonlapp, en pirat-klistermärke. Räcker långt.</p>
<p><a href="/kalas/tema/piratkalas">Våra piratkalaspaket för 4- och 5-åringar</a> innehåller 20 lekar och aktiviteter, inbjudan, diplom, 20 recept och checklista — du slipper Pinterest-spiraler.</p>`,
    category: 'Tema-guide',
    date: '25 december 2025',
    imageUrl: '/wf/images/blogg/piratkalaset-4-aringar.jpg',
  },
  {
    slug: 'barnkalas-mat-recept',
    title: 'Barnkalas-mat: 15 enkla recept som barnen verkligen äter',
    summary: 'Inga halvätna tallrikar. Här är de 15 enklaste och mest uppskattade kalasrätterna — testade på riktiga 4-8-åringar.',
    body: `<h2>Föräldrar lägger ofta för mycket tid och pengar på kalasmat som barn ändå inte rör. Vi har testat oss igenom mängder och listat de 15 som funkar varje gång.</h2>
<h3>Snacks (under en timme)</h3>
<ul><li>Fruktspett (jordgubbar, druvor, ananas)</li><li>Popcorn — låt barnen krydda själva med strösocker</li><li>Mini-korv på pinne</li><li>Morots-stickor med ranchdipp</li><li>Cheez-doodles i skålar</li></ul>
<h3>Huvudrätter</h3>
<ul><li>Pizzabullar (köp deg, fyll med tomatsås + ost)</li><li>Hotdog-muffins (varmkorv i muffins-batter)</li><li>Mini-hamburgare</li><li>Pannkakor med sylt</li><li>Mac and cheese i muggar</li></ul>
<h3>Söta saker</h3>
<ul><li>Muffins — alltid en hit</li><li>Marshmallows på pinne, doppade i smält choklad</li><li>Rocky road (chokladkaka med marshmallows)</li><li>Glasstårta (köp och dekorera)</li><li>Vitchokladtryffel rullade i strössel</li></ul>
<p>Alla med tydliga recept och allergi-anpassningar finns i <a href="/kalas">våra kalaspaket</a>. Inkluderar både vanliga och vegan/glutenfria varianter.</p>
<p><strong>Tips:</strong> Gör det mesta dagen innan. Stressa inte med matlagning samma dag — barnen bryr sig mer om aktiviteterna.</p>`,
    category: 'Tips',
    date: '25 november 2025',
    imageUrl: '/wf/images/blogg/muffins.jpg',
  },
  {
    slug: 'kalas-tema-4-aringar',
    title: 'Kalas-tema för 4-åringar: 8 mest populära (och hur du fixar dem)',
    summary: 'De 8 mest älskade kalastemana för 4-åringar — vad de innehåller, hur de funkar och vilket som passar ditt barn.',
    body: `<h2>4-åringar har just lärt sig vad fantasi är. Rätt tema förvandlar ett kalas från "bara mat och tårta" till ett äventyr de minns för alltid.</h2>
<h3>1. Piratkalas</h3><p>Klassiker som funkar för både killar och tjejer. Skattjakt + dekoration = kalasets höjdpunkt. <a href="/kalas/piratkalaset-for-4-aringar">Se vårt piratkalaspaket</a>.</p>
<h3>2. Safari/Djungel</h3><p>Djurmasker, snigelspel, "spåra apor" som lek. Lugn men spännande för försiktiga 4-åringar. <a href="/kalas/safarikalaset-for-4-aringar">Safarikalaset</a>.</p>
<h3>3. Prins & Prinsessa</h3><p>Kronor, slott, magi. Pyssel-tungt — perfekt för en barngrupp som gillar lugnare aktiviteter. <a href="/kalas/prins-prinsesskalaset-for-4-aringar">Prinsesskalaset</a>.</p>
<h3>4. Dinosaurier</h3><p>"Gräv ut ben" (godis i sand), dinosaurie-jakt. Fysiskt och fängslande. <a href="/kalas/dinosauriekalaset-for-4-aringar">Dinosauriekalaset</a>.</p>
<h3>5. Rymd</h3><p>Stjärnor i taket, raket-pyssel, "astronaut-träning". Bra för fantasifulla barn. <a href="/kalas/rymdkalaset-for-4-aringar">Rymdkalaset</a>.</p>
<h3>6. Robot</h3><p>Bygg robotar av tomma förpackningar, robot-dans. Roligt för kreativa barn. <a href="/kalas/robotkalaset-for-4-aringar">Robotkalaset</a>.</p>
<h3>7. Superhjälte</h3><p>Hemmagjorda kappor, "rädda staden"-uppdrag. Energi-utlopp för aktiva 4-åringar. <a href="/kalas/superhjaltekalaset-for-4-aringar">Superhjältekalaset</a>.</p>
<h3>8. Äventyr</h3><p>Hinderbana, "expedition", mysterielösning. Flexibelt tema som funkar i alla väder. <a href="/kalas/aventyrskalaset-for-4-aringar">Äventyrskalaset</a>.</p>
<p>Alla våra teman kommer med inbjudningar, lekar, recept, dekorationstips, körschema och checklista — färdigt att skriva ut hemma.</p>
<p><strong>Vilket ska du välja?</strong> Lyssna på barnet. 4-åringar VET vad de gillar. Fråga "vill du ha pirater, djur eller dinosaurier på ditt kalas?" och kör på svaret.</p>`,
    category: 'Tema-guide',
    date: '25 oktober 2025',
    imageUrl: '/wf/images/blogg/safarikalaset-4-aringar.jpg',
  },
  {
    slug: '10-tips-for-att-planera-ett-barnkalas',
    title: '10 tips för att planera ett barnkalas som alla kommer minnas',
    summary: 'Här är våra bästa tips för att sätta ihop ett kalas som kommer få barnens ögon att lysa och göra planeringen rolig och enkel för dig.',
    body: `<h2>Att fixa ett barnkalas som blir magiskt för både barn och vuxna kan kännas som en utmaning – men med lite planering och inspiration går det att skapa en dag fylld av glädje, bus och minnen för livet. Här är våra bästa tips för att sätta ihop ett kalas som kommer få barnens ögon att lysa och göra planeringen rolig och enkel för dig.</h2>
<h3>1. Börja med ett tema som barnet älskar</h3>
<p>Temat ger både dig och barnet en chans att sätta prägel på kalaset och gör det lättare att planera allt från dekorationer till lekar. Vad sägs om ett enhörningstema för den lilla drömmaren eller ett djungeltema för de små äventyrarna? Andra populära teman är <a href="/kalas/tema/piratkalas">piratkalas</a>, <a href="/kalas/tema/superhjaltekalas">superhjältekalas</a> och <a href="/kalas/tema/rymdkalas">rymdkalas</a>. På <a href="/kalas">Kalaseriet</a> har vi samlat allt du kan behöva för att enkelt fixa temat.</p>
<h3>2. Skicka inbjudningar som sätter stämningen</h3>
<p>Skapa en känsla av förväntan redan från start! Oavsett om du väljer digitala eller fysiska inbjudningar, kan du matcha dem med temat. Vill du spara tid? Kika på våra färdig-designade inbjudningar som både är enkla och supersnygga. Varje nedladdning har en egen design.</p>
<h3>3. Planera en skattjakt</h3>
<p>En klassisk skattjakt kan aldrig gå fel! Skapa ledtrådar som leder barnen runt i hemmet eller trädgården, och låt sista ledtråden leda till en skatt – kanske en godispåse eller en liten present?</p>
<h3>4. Fixa roliga aktiviteter och lekar</h3>
<p>Kalaset blir alltid extra lyckat med aktiviteter som får barnen att röra på sig och skratta. Klassiker som "Fiskdamm" och "Dansstopp" är alltid populära, och vi har både färdiga aktivitetsguider och inspiration för <a href="/kalas">kalaslekar</a> som får upp stämningen.</p>
<h3>5. Skapa ett matbord som ser festligt ut</h3>
<p>Mat är en stor del av kalasupplevelsen! Tänk enkelt men färgstarkt – fruktspett, små mackor och goda muffins brukar alltid gå hem. Lägg till våra färgglada engångstallrikar och bestick för en enkel men festlig dukning.</p>
<h3>6. Dekorera för stämningen</h3>
<p>Inget kalas är komplett utan dekorationer. Tänk på att dekorera både barnens och vuxnas områden – kanske ballonger, serpentiner och något som lyser upp till kvällen?</p>
<h3>7. Glöm inte musiken</h3>
<p>Musiken kan skapa en härlig atmosfär. Skapa en spellista med barnets favoritlåtar och låt musiken spela i bakgrunden. Behöver du idéer? Vi har färdiga spellistor – bara att trycka på play och höja volymen!</p>
<h3>8. Låt barnen pyssla</h3>
<p>Pysselbordet kan vara en räddare i nöden när energin börjar dala. Med lite glitter, papper och klistermärken kan barnen skapa sina egna små konstverk att ta med hem.</p>
<h3>9. Sätt upp en liten fotostation</h3>
<p>Skapa ett hörn för selfies och roliga bilder! En backdrop och några roliga rekvisita gör det enkelt att få fina bilder från dagen.</p>
<h3>10. Avsluta med en magisk final</h3>
<p>Ett kalas blir ännu mer minnesvärt med ett avslut som känns speciellt. Kanske en liten ceremoni där alla barn får en medalj eller present? Eller en överraskningsakt med såpbubblor?</p>
<p>Med dessa tips har du en bra grund för att skapa ett magiskt barnkalas som alla kommer prata om länge.</p>`,
    category: 'Tips',
    date: '25 september 2025',
    imageUrl: '/wf/images/blogg/10-tips-barnkalas.jpg',
  },
]


// Where a reader of each post should go next: the package page that matches
// the post's topic (a theme or age group), so the article leads to a purchase.
export type PostOffer = { label: string; href: string }

const POST_OFFERS: Record<string, PostOffer> = {
  'tema-piratkalas': { label: 'Alla piratkalas', href: '/kalas/tema/piratkalas' },
  'tema-superhjaltekalas': { label: 'Alla superhjältekalas', href: '/kalas/tema/superhjaltekalas' },
  'tema-dinosauriekalas': { label: 'Alla dinosauriekalas', href: '/kalas/tema/dinosauriekalas' },
  'tema-rymdkalas': { label: 'Alla rymdkalas', href: '/kalas/tema/rymdkalas' },
  'tema-cirkuskalas': { label: 'Alla cirkuskalas', href: '/kalas/tema/cirkuskalas' },
  'tema-robotkalas': { label: 'Alla robotkalas', href: '/kalas/tema/robotkalas' },
  'tema-sportkalas': { label: 'Alla sportkalas', href: '/kalas/tema/sportkalas' },
  'tema-vetenskapskalas': { label: 'Alla vetenskapskalas', href: '/kalas/tema/vetenskapskalas' },
  'tema-aventyrskalas': { label: 'Alla äventyrskalas', href: '/kalas/tema/aventyrskalas' },
  'tema-prinsesskalas': { label: 'Alla prinsesskalas', href: '/kalas/tema/prinsesskalas' },
  'tema-discokalas': { label: 'Alla discokalas', href: '/kalas/tema/discokalas' },
  'tema-djungelkalas': { label: 'Alla djungelkalas', href: '/kalas/tema/djungelkalas' },
  'tema-ninjakalas': { label: 'Alla ninjakalas', href: '/kalas/tema/ninjakalas' },
  'tema-detektivkalas': { label: 'Alla detektivkalas', href: '/kalas/tema/detektivkalas' },
  'tema-spokkalas': { label: 'Alla spökkalas', href: '/kalas/tema/spokkalas' },
  'tema-vilda-vastern-kalas': { label: 'Alla vilda västern-kalas', href: '/kalas/tema/vilda-vastern-kalas' },
  'tema-filmkvallskalas': { label: 'Alla filmkvällskalas', href: '/kalas/tema/filmkvallskalas' },
  'tema-konstnarskalas': { label: 'Alla konstnärskalas', href: '/kalas/tema/konstnarskalas' },
  'tema-pysselkalas': { label: 'Alla pysselkalas', href: '/kalas/tema/pysselkalas' },
  'tema-safarikalas': { label: 'Alla safarikalas', href: '/kalas/tema/safarikalas' },
  'sa-skapar-du-en-magisk-skattjakt-till-barnkalaset': { label: 'Piratkalas med skattjakt-känsla', href: '/kalas/tema/piratkalas' },
  'lekar-for-6-aringar': { label: 'Kalas för 6-åringar', href: '/kalas/6-aringar' },
  'kalas-tema-4-aringar': { label: 'Kalas för 4-åringar', href: '/kalas/4-aringar' },
}

export function offerForPost(slug: string): PostOffer {
  return POST_OFFERS[slug] ?? { label: 'Alla kalaspaket', href: '/kalas' }
}
