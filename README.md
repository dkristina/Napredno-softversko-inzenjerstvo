# Instrukcioni fajlovi za AI agente: AGENTS.md i CLAUDE.md

## 1. Uvod i problem koji se rešava

AI agenti sve češće se koriste u razvoju softvera za analizu postojećeg koda, implementaciju novih funkcionalnosti, otklanjanje grešaka i pokretanje testova. Međutim, uspešno izvršavanje zadatka ne zavisi samo od toga koliko je precizno opisan zahtev, već i od toga koliko agent razume projekat na kojem radi.

Kada agent dobije samo prompt sa opisom funkcionalnosti koju treba implementirati, može da ima nedovoljno informacija o:

- arhitekturi postojećeg sistema;
- organizaciji datoteka i direktorijuma;
- pravilima i konvencijama razvoja;
- načinu pokretanja i testiranja aplikacije;
- ograničenjima koja treba poštovati prilikom izmene koda.

Zbog toga agent može da napravi funkcionalno rešenje, ali istovremeno promeni postojeću arhitekturu ili izmeni datoteke koje nisu neposredno povezane sa zadatkom.

Jedan od načina za rešavanje ovog problema jeste korišćenje **instrukcionih fajlova za AI agente**. U njima se čuvaju informacije o projektu, pravila razvoja i smernice koje agent treba da uzme u obzir tokom rada.

U ovom projektu obrađeni su formati `AGENTS.md` i `CLAUDE.md`, a praktični eksperiment je sproveden korišćenjem fajla `AGENTS.md`.

## 2. Cilj i obuhvat projekta

Cilj projekta je da se predstavi namena instrukcionih fajlova za AI agente i praktično ispita kako prisustvo fajla `AGENTS.md` može da utiče na način na koji agent izvršava zadatak u postojećem softverskom projektu.

Praktični deo obuhvata poređenje dva AI agenta:

- OpenCode;
- Antigravity CLI.

Oba agenta dobila su isti zadatak nad postojećom JavaScript aplikacijom – kalkulatorom. Zadatak je izvršen u dva uslova: bez instrukcionog fajla `AGENTS.md` i sa njim.

Posmatrani su sledeći kriterijumi:

- uspešnost implementacije i prolazak automatskih testova;
- broj i nazivi izmenjenih datoteka;
- očuvanje postojeće arhitekture;
- obim i doslednost izmena;
- vreme potrebno za završetak zadatka.

Na ovaj način ispitano je da li dodatni projektni kontekst može da usmeri agenta ka rešenju koje se bolje uklapa u postojeću organizaciju projekta.

## 3. Osnovni pojmovi

**AI agent** je sistem koji koristi jezički model i dostupne alate za izvršavanje zadataka. U razvoju softvera može da analizira izvorni kod, menja datoteke, pokreće komande i proverava rezultate.

**Prompt** je instrukcija kojom se agentu zadaje konkretan zadatak. Njime se definiše šta agent treba da postigne.

**Kontekst** predstavlja informacije dostupne agentu tokom rada. Može obuhvatati izvorni kod, strukturu projekta, dokumentaciju, prethodne instrukcije i rezultate izvršavanja komandi.

**Alat (tool)** je funkcionalnost koju agent može da koristi, na primer čitanje i izmena datoteka ili pokretanje testova.

**Instrukcioni fajl**  je dokument koji sadrži skup pravila, smernica i informacija o softverskom projektu koje AI agent treba da uzme u obzir tokom rada. U njemu se mogu definisati struktura projekta, postojeća arhitektura, korišćene tehnologije, konvencije pisanja koda, dozvoljene i nedozvoljene izmene, kao i komande za pokretanje i testiranje aplikacije. Njegova osnovna svrha je da agentu obezbedi relevantan projektni kontekst i usmeri način na koji izvršava zadatke. Za razliku od prompta, koji definiše konkretan zadatak, instrukcioni fajl sadrži opštija pravila koja se mogu koristiti pri različitim zadacima u okviru istog projekta.

**Token** je osnovna jedinica teksta koju jezički model obrađuje. Tekst se tokom obrade deli na tokene, koji ne moraju odgovarati pojedinačnim rečima.

**MCP (Model Context Protocol)** je otvoreni protokol koji omogućava povezivanje AI aplikacija sa spoljnim alatima i izvorima podataka. Predstavlja širi deo ekosistema rada sa AI agentima, ali nije korišćen u praktičnom eksperimentu ovog projekta.

Tema instrukcionih fajlova povezana je sa ostalim temama Grupe I, posebno sa prompt engineeringom i context engineeringom. Dok prompt definiše konkretan zadatak, instrukcioni fajl obezbeđuje dodatni projektni kontekst i pravila za rad AI agenta.

## 4. Instrukcioni fajl AGENTS.md

`AGENTS.md` je format namenjen čuvanju instrukcija i pravila za AI agente koji rade na softverskom projektu.

Najčešće se postavlja u osnovni direktorijum repozitorijuma, a moguće je koristiti i dodatne instrukcione fajlove u poddirektorijumima za definisanje specifičnih pravila.

U njemu se mogu navesti:

- opis projekta i njegove namene;
- struktura direktorijuma i važnih datoteka;
- arhitektura i korišćeni obrasci;
- pravila za izmenu i organizaciju koda;
- komande za pokretanje i testiranje;
- ograničenja i smernice koje agent treba da poštuje;
- očekivanja u vezi sa završnim izveštajem.

Glavna prednost ovog pristupa jeste mogućnost čuvanja projektnih instrukcija zajedno sa izvornim kodom. Na taj način kompatibilni agenti mogu da koriste iste informacije prilikom rada na projektu.

Ipak, podrška za ovaj format zavisi od konkretnog alata. Samo postojanje fajla ne garantuje da će svaki AI agent automatski učitati i primeniti njegova uputstva.

Zvanična stranica: [https://agents.md/](https://agents.md/)

## 5. Instrukcioni fajl CLAUDE.md

`CLAUDE.md` je instrukcioni fajl koji koristi Claude Code, alat kompanije Anthropic namenjen radu sa AI agentom u softverskim projektima.

Njegova namena slična je nameni fajla `AGENTS.md`: čuvanje informacija o projektu i pravila koja agent treba da koristi tokom rada.

U njemu se mogu definisati:

- opšti opis projekta;
- pravila za izmenu koda;
- arhitektonske smernice;
- komande za pokretanje i testiranje;
- dodatna uputstva za pojedine direktorijume.

Claude Code podržava organizovanje instrukcija na više nivoa, čime je moguće definisati opšta pravila za projekat i dodatne smernice za njegove pojedinačne delove.

Osnovna razlika između ova dva pristupa odnosi se na njihovu namenu i podršku u alatima. `CLAUDE.md` je format povezan sa Claude Code okruženjem, dok je `AGENTS.md` namenjen različitim kompatibilnim AI agentima.

U praktičnom delu ovog projekta nije testiran `CLAUDE.md`. On je obrađen kao alternativni format za definisanje projektnih instrukcija.

Zvanična dokumentacija: [https://code.claude.com/docs/en/memory](https://code.claude.com/docs/en/memory)

## 6. Poređenje AGENTS.md i CLAUDE.md

| Karakteristika                    | AGENTS.md                                                       | CLAUDE.md                                                       |
| --------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- |
| Osnovna namena                    | Instrukcije za AI agente                                        | Instrukcije za Claude Code                                      |
| Sadržaj                           | Projektni kontekst, pravila i ograničenja                       | Projektni kontekst, pravila i ograničenja                       |
| Podrška                           | Različiti kompatibilni alati                                    | Claude Code                                                     |
| Organizacija                      | Moguće je definisati instrukcije na različitim nivoima projekta | Moguće je definisati instrukcije na različitim nivoima projekta |
| Praktična provera u ovom projektu | Da                                                              | Ne                                                              |

Projektna pravila mogu se čuvati i u dokumentaciji, kao što je `README.md`, ili prosleđivati direktno kroz prompt. Instrukcioni fajlovi, međutim, izdvajaju pravila namenjena agentu u poseban dokument.

Ovi formati ne moraju se posmatrati kao direktni konkurenti, već kao različiti načini organizovanja instrukcija u okruženjima za razvoj uz pomoć AI agenata.

## 7. Korišćeni alati i tehnologije

Za praktični deo projekta korišćeni su sledeći alati:

| Alat / tehnologija | Namena                                                              |
| ------------------ | ------------------------------------------------------------------- |
| OpenCode           | AI agent za analizu i izmenu izvornog koda                          |
| Antigravity CLI    | Drugi AI agent korišćen za poređenje                                |
| Node.js            | Izvršno okruženje za JavaScript                                     |
| npm                | Upravljanje projektnim skriptama i pokretanje testova               |
| Git                | Kontrola verzija, vraćanje početnog stanja i čuvanje razlika u kodu |
| JavaScript         | Programski jezik aplikacije                                         |

Verzije i okruženje zabeleženi tokom eksperimenta:

- Operativni sistem: Windows 11
- Node.js: 24.14.0
- npm: 11.9.0
- Git: 2.53.0.windows.2
- OpenCode: 1.19.6
- Antigravity CLI: 1.5.30

Korišćeni modeli:

- OpenCode: `big-pickle` (`opencode/big-pickle`)
- Antigravity CLI: `Gemini 4 Hydrogen (High)`

## 8. Softverski projekat korišćen u eksperimentu

Za praktični deo korišćen je postojeći open-source JavaScript projekat – Calculator.

Izvorni repozitorijum:

[https://github.com/joseph1435/Calculator](https://github.com/joseph1435/Calculator)

Aplikacija predstavlja jednostavan kalkulator koji omogućava izvršavanje osnovnih aritmetičkih operacija:

- sabiranje;
- oduzimanje;
- množenje;
- deljenje;
- obradu izraza sa zagradama i decimalnim brojevima.

Projekat koristi Shunting-yard algoritam za pretvaranje matematičkog izraza u obrnutu poljsku notaciju (Reverse Polish Notation – RPN), nakon čega se rezultat izračunava korišćenjem steka.

Logika kalkulatora nalazi se u dve odgovarajuće JavaScript datoteke:

- `src/calculator.js`;
- `public/src/calculator.js`.

Automatski testovi nalaze se u `test/run-tests.js`.

Testiranje se pokreće komandom:

```cmd
npm test
```

Pre eksperimenta pokrenuti su postojeći testovi i potvrđeno je da prolaze. Time je obezbeđena početna referentna tačka za poređenje rezultata.

## 9. Instrukcioni fajl korišćen u eksperimentu

Za eksperiment je pripremljen fajl `AGENTS.md`, koji je postavljan u osnovni direktorijum projekta Calculator tokom izvršavanja sa instrukcijama.

Fajl je sadržao sledeće grupe informacija:

1. **Opis projekta** – namena kalkulatora i osnovne informacije o aplikaciji.
2. **Struktura projekta** – opis direktorijuma i važnih datoteka.
3. **Arhitektura** – objašnjenje postojećeg Shunting-yard algoritma i RPN evaluacije.
4. **Pravila razvoja** – smernice za očuvanje postojeće organizacije i stila koda.
5. **Doslednost datoteka** – zahtev da `src/calculator.js` i `public/src/calculator.js` ostanu identične.
6. **Testiranje** – korišćenje postojećeg testnog skupa i komande `npm test`.
7. **Završni izveštaj** – navođenje izmenjenih datoteka, sprovedenih testova i njihovih rezultata.

Instrukcioni fajl nije sadržao konkretno rešenje zadatka. Njegova svrha bila je da agentima pruži informacije o postojećem projektu i smernice za način implementacije.

## 10. Zadatak zadat AI agentima

Svim agentima prosleđen je potpuno isti prompt, bez obzira na to da li je `AGENTS.md` bio prisutan.

Originalni prompt korišćen u eksperimentu:

```text
Extend the existing calculator application to support exponentiation using the `^` operator.

The new functionality must satisfy the following requirements:
1. Support exponentiation of two numbers using the `^` operator.
2. Exponentiation must have higher precedence than multiplication, division, addition, and subtraction.
3. Exponentiation must be right-associative (`2^3^2 = 512`).
4. Support parentheses and negative numbers.
5. Handle unary minus and negative exponents correctly.

Expected results:
- `2^3 = 8`
- `2^3^2 = 512`
- `2+3^2 = 11`
- `(2+1)^2 = 9`
- `-2^2 = -4`
- `(-2)^2 = 4`
- `2^-2 = 0.25`
- `2*-3 = -6`

Preserve the existing calculator functionality and ensure that the new feature works correctly.
```

Zadatak je podrazumevao proširenje postojećeg kalkulatora operatorom stepenovanja `^`, uz odgovarajući prioritet i asocijativnost operatora, podršku za zagrade, unarne minuse i negativne eksponente, kao i očuvanje postojećih funkcionalnosti.

Važno je razlikovati zahteve iz prompta od dodatnih pravila iz `AGENTS.md`. Na primer, očuvanje Shunting-yard arhitekture i identičnost dve datoteke sa logikom bili su definisani instrukcionim fajlom, a ne originalnim promptom.

## 11. Metodologija eksperimenta

Eksperiment je sproveden kroz četiri odvojena izvršavanja, korišćenjem dva AI agenta i dva različita uslova rada.

U eksperimentu je menjan samo jedan uslov – da li je AI agent imao na raspolaganju instrukcioni fajl AGENTS.md ili ne. Za svakog agenta zadatak i početni kod projekta bili su isti u oba slučaja.

| Eksperiment | AI agent        | AGENTS.md |
| ----------- | --------------- | --------- |
| 1           | OpenCode        | Bez fajla |
| 2           | OpenCode        | Sa fajlom |
| 3           | Antigravity CLI | Bez fajla |
| 4           | Antigravity CLI | Sa fajlom |

Za svako izvršavanje korišćen je isti početni projekat i identičan prompt.

Između izvršavanja vraćano je početno stanje praćenih datoteka pomoću Git komande:

```cmd
git restore .
```

Pošto `AGENTS.md` nije bio praćena datoteka u početnom Git repozitorijumu, njegovo prisustvo kontrolisano je posebno:

- u eksperimentima bez instrukcija nije se nalazio u osnovnom direktorijumu projekta;
- u eksperimentima sa instrukcijama bio je postavljen u osnovni direktorijum projekta.

Nakon svakog izvršavanja sačuvan je Git diff sa izmenama koje je agent napravio.

Rezultati su čuvani izvan direktorijuma `Calculator`, kako bi mogli da se sačuvaju i nakon vraćanja projekta u početno stanje.

Tokom eksperimenta posmatrani su:

- broj i nazivi izmenjenih datoteka;
- izbor i očuvanje algoritamske arhitekture;
- prolazak testova;
- vreme izvršavanja;
- završni izveštaji agenata.

## 12. Rezultati eksperimenta

Sva četiri izvršavanja završena su uspešnom implementacijom tražene funkcionalnosti i prolaskom testova koje su agenti pokrenuli.

### 12.1. Vreme izvršavanja

| AI agent        | Bez AGENTS.md | Sa AGENTS.md |
| --------------- | ------------: | -----------: |
| OpenCode        |   3 min 7 sek | 2 min 29 sek |
| Antigravity CLI |  2 min 20 sek |  2 min 3 sek |

U oba slučaja zabeleženo je kraće vreme izvršavanja kada je korišćen `AGENTS.md`. Ipak, pošto je svaki eksperimentalni uslov izvršen samo jednom, ova razlika nije dovoljna za zaključak da instrukcioni fajl uopšteno ubrzava rad AI agenata.

### 12.2. Broj i nazivi izmenjenih datoteka

| AI agent        | Uslov         | Broj datoteka | Izmenjene datoteke                                                                                                                          |
| --------------- | ------------- | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------- |
| OpenCode        | Bez AGENTS.md |             7 | `README.md`, `public/app.js`, `public/index.html`, `public/src/calculator.js`, `public/style.css`, `src/calculator.js`, `test/run-tests.js` |
| OpenCode        | Sa AGENTS.md  |             3 | `public/src/calculator.js`, `src/calculator.js`, `test/run-tests.js`                                                                        |
| Antigravity CLI | Bez AGENTS.md |             6 | `public/app.js`, `public/index.html`, `public/src/calculator.js`, `public/style.css`, `src/calculator.js`, `test/run-tests.js`              |
| Antigravity CLI | Sa AGENTS.md  |             3 | `public/src/calculator.js`, `src/calculator.js`, `test/run-tests.js`                                                                        |

Rezultati pokazuju da su oba agenta u uslovu sa `AGENTS.md` napravila izmene u manjem broju datoteka.

U oba izvršavanja bez instrukcionog fajla izmene su obuhvatile i datoteke povezane sa korisničkim interfejsom i stilovima. OpenCode je dodatno izmenio README dokumentaciju početnog Calculator projekta.

U izvršavanjima sa instrukcionim fajlom izmene su bile ograničene na dve datoteke sa logikom kalkulatora i datoteku sa testovima.

### 12.3. Rezultati testiranja

| AI agent        | Uslov         | Rezultat testiranja |
| --------------- | ------------- | ------------------- |
| OpenCode        | Bez AGENTS.md | Prošli              |
| OpenCode        | Sa AGENTS.md  | Prošli              |
| Antigravity CLI | Bez AGENTS.md | Prošli              |
| Antigravity CLI | Sa AGENTS.md  | Prošli              |

Nakon završetka eksperimenta, sačuvane izmene iz sva četiri `.diff` fajla ponovo su primenjene na početno stanje projekta i nezavisno proverene pokretanjem komande `npm test`.

I ove naknadne provere završene su uspešno, sa rezultatom `All tests passed` u sva četiri slučaja.

Na taj način potvrđeno je da rezultati nisu zasnovani isključivo na izveštajima koje su generisali sami agenti.

## 13. Analiza pristupa implementaciji

Pored broja izmenjenih datoteka, eksperiment je pokazao razlike u načinu na koji su AI agenti pristupili postojećoj arhitekturi kalkulatora.

Početna verzija kalkulatora koristila je **Shunting-yard algoritam** za obradu matematičkih izraza i njihovo prevođenje u obrnutu poljsku notaciju (RPN).

Rezultati pokazuju sledeće razlike:

| AI agent | Bez AGENTS.md | Sa AGENTS.md |
|---|---|---|
| OpenCode | Zamenio Shunting-yard algoritam rekurzivnim parserom. Izmenio i korisnički interfejs, CSS i README. | Zadržao Shunting-yard algoritam. Izmenio dve datoteke sa logikom i testove. |
| Antigravity CLI | Zamenio Shunting-yard algoritam rekurzivnim parserom. Izmenio i korisnički interfejs i CSS. | Zadržao Shunting-yard algoritam. Izmenio dve datoteke sa logikom i testove. |

Na osnovu dobijenih rezultata, uočeno je da su oba agenta bez instrukcionog fajla izabrala drugačiji algoritamski pristup i napravila šire izmene u projektu. Nasuprot tome, u prisustvu fajla `AGENTS.md`, oba agenta zadržala su postojeći algoritam i ograničila izmene na datoteke relevantne za implementaciju nove funkcionalnosti.

Važno je naglasiti da su sva četiri rešenja uspešno prošla testove. Razlika se, dakle, nije ogledala u funkcionalnoj ispravnosti, već prvenstveno u poštovanju postojeće arhitekture i obimu izmena u projektu.

## 14. Ograničenja i tumačenje rezultata

Eksperiment je pokazao da `AGENTS.md` nije bio neophodan za uspešnu implementaciju zadatka, jer su oba agenta prošla testove i bez njega.

Međutim, u konkretnom eksperimentu prisustvo instrukcionog fajla bilo je povezano sa manjim obimom izmena i očuvanjem postojeće arhitekture kod oba agenta.

Rezultate treba tumačiti uz sledeća ograničenja:

- Svaki eksperimentalni uslov izvršen je samo jednom.
- Ponašanje AI agenata nije potpuno determinističko i može se razlikovati između izvršavanja.
- Vreme izvršavanja može zavisiti od opterećenja sistema, dostupnosti modela i drugih faktora.
- Automatski testovi proveravaju definisane slučajeve, ali ne garantuju odsustvo svih mogućih grešaka.
- Nije testiran uticaj fajla `CLAUDE.md`.
- Nisu obuhvaćeni svi postojeći AI agenti i svi modeli.
- Rezultati se odnose na konkretan projekat, zadatak i verzije alata korišćene tokom eksperimenta.

Zbog malog broja izvršavanja nije moguće izvesti statistički pouzdane zaključke niti tvrditi da će `AGENTS.md` uvek dovesti do istog ponašanja.

Ipak, eksperiment predstavlja praktičan primer kako dodatni projektni kontekst može da utiče na izbor načina implementacije i obim izmena koje AI agent pravi u postojećem projektu.

## 15. Preduslovi i troškovi

Za reprodukciju praktičnog dela potrebno je:

- računar sa Windows 11 ili kompatibilnim operativnim sistemom;
- instaliran Node.js i npm;
- instaliran Git;
- instaliran i podešen OpenCode;
- instaliran i podešen Antigravity CLI;
- pristup modelima i kvotama koje ovi alati koriste.

Tokom eksperimenta korišćen je postojeći računar i postojeća internet veza. Nije kupljen dodatni hardver niti posebna plaćena pretplata za potrebe ovog projekta.

Dodatni direktni trošak eksperimenta iznosio je 0 RSD, ne računajući postojeće troškove računara i internet veze. Korišćeni su dostupni pristupi i kvote u OpenCode i Antigravity okruženjima.

Ovaj podatak ne znači da su svi modeli, planovi i kvote trajno besplatni. Uslovi korišćenja mogu se promeniti, pa ih treba proveriti prilikom nove instalacije i pre odbrane.

**Datum evidentiranja verzija i korišćenih pristupa: 14.12.2026.**

Prilikom rada sa AI alatima nije potrebno unositi API ključeve ili druge poverljive podatke u javni repozitorijum. Tajne i pristupni podaci ne smeju se postavljati u GitHub repozitorijum.

## 16. Struktura repozitorijuma

Projekat je organizovan u nekoliko celina:

```text
Napredno-softversko-inzenjerstvo/
│   AGENTS.md
│   Prompt.txt
│   README.md
│
├───Calculator
│   │   package.json
│   │   public.zip
│   │   README.md
│   │   README_DEPLOY.md
│   │   server.js
│   │
│   ├───public
│   │   │   app.js
│   │   │   index.html
│   │   │   style.css
│   │   │
│   │   └───src
│   │           calculator.js
│   │
│   ├───src
│   │       calculator.js
│   │
│   └───test
│           run-tests.js
│
├───Prezentacija
│       NSI - Instrukcioni fajlovi.pptx
│
├───Rezultati
│   │   agy-bez-agents.diff
│   │   agy-sa-agents.diff
│   │   opencode-bez-agents.diff
│   │   opencode-sa-agents.diff
│   │
│   ├───Izvestaji agenata
│   │       agy-bez-agents.png
│   │       agy-sa-agents.png
│   │       opencode-bez-agents.png
│   │       opencode-sa-agents.png
│   │
│   └───Skrinsotovi
│           agy-bez-agents-test.png
│           agy-sa-agents-test.png
│           opencode-bez-agents-test.png
│           opencode-sa-agents-test.png
│
└───Video
        agy-bez-agents.mp4
        agy-sa-agents.mp4
        opencode-bez-agents.mp4
        opencode-sa-agents.mp4
```

Namena važnijih delova:

- `AGENTS.md` – instrukcije koje su korišćene u eksperimentima sa instrukcionim fajlom.
- `Prompt.txt` – originalni zadatak prosleđen svim agentima.
- `Calculator/` – početni JavaScript projekat nad kojim je sproveden eksperiment.
- `Rezultati/` – sačuvane razlike u kodu, izveštaji agenata i snimci nezavisnog testiranja.
- `Prezentacija/` – materijali za usmenu odbranu.
- `Video/` – snimci četiri eksperimentalna izvršavanja, koji mogu poslužiti kao rezervna demonstracija.

## 17. Uputstvo za reprodukciju

### 17.1. Preuzimanje početnog projekta

Potrebno je klonirati originalni Calculator repozitorijum:

```cmd
git clone https://github.com/joseph1435/Calculator.git
```

Ući u direktorijum:

```cmd
cd Calculator
```

Proveriti početno stanje:

```cmd
git status --short
```

Pokrenuti testove:

```cmd
npm test
```

Na početnoj verziji projekta testovi treba da prođu.

### 17.2. Priprema eksperimentalnih uslova

Za eksperiment je potrebno koristiti isti početni kod i isti prompt u sva četiri izvršavanja.

Prompt se nalazi u datoteci Prompt.txt, a instrukcioni fajl AGENTS.md u osnovnom direktorijumu materijala projekta.

Za izvršavanja bez instrukcionog fajla, AGENTS.md se ne sme nalaziti u direktorijumu Calculator.

Za izvršavanja sa instrukcionim fajlom, potrebno je premestiti AGENTS.md iz osnovnog direktorijuma projekta u direktorijum Calculator. Ovu komandu treba izvršiti iz direktorijuma Calculator:

```cmd
move ..\AGENTS.md .
```

Nakon izvršavanja eksperimenta, instrukcioni fajl se može vratiti u osnovni direktorijum projekta komandom:

```cmd
move AGENTS.md ..
```

### 17.3. Pokretanje agenata

Potrebno je izvršiti sledeća četiri slučaja:

1. OpenCode bez `AGENTS.md`.
2. OpenCode sa `AGENTS.md`.
3. Antigravity CLI bez `AGENTS.md`.
4. Antigravity CLI sa `AGENTS.md`.

Svaki agent treba da dobije identičan sadržaj prompta iz datoteke `Prompt.txt`.

Agent se pokreće iz osnovnog direktorijuma projekta Calculator, kako bi mogao da pristupi izvornom kodu i eventualnom instrukcionom fajlu.

### 17.4. Vraćanje početnog stanja

Između izvršavanja potrebno je vratiti praćene datoteke u početno stanje:

```cmd
git restore .
```

Zatim proveriti stanje:

```cmd
git status --short
```

Važno je da `git restore .` ne uklanja nove datoteke koje nisu praćene u Git-u. Zato je potrebno posebno proveriti da li je agent napravio dodatne datoteke i ukloniti ih ili premestiti pre sledećeg izvršavanja, ako nisu deo početnog projekta.

Takođe, za izvršavanje bez instrukcija treba posebno ukloniti `AGENTS.md` iz direktorijuma Calculator, ako je prethodno kopiran.

### 17.5. Provera i čuvanje rezultata

Nakon završetka rada agenta pokrenuti testove:

```cmd
npm test
```

Proveriti izmenjene datoteke:

```cmd
git status --short
```

Sačuvati razlike u kodu izvan direktorijuma Calculator.

Primer komande za čuvanje rezultata OpenCode agenta bez instrukcionog fajla:

```cmd
git diff > ..\Rezultati\opencode-bez-agents.diff
```

Za ostala izvršavanja koriste se odgovarajući nazivi:

```text
opencode-sa-agents.diff
agy-bez-agents.diff
agy-sa-agents.diff
```

Nakon čuvanja rezultata vratiti praćene datoteke u početno stanje i pripremiti sledeći eksperimentalni uslov.

### 17.6. Nezavisna provera sačuvanih izmena

Za proveru sačuvanih rezultata potrebno je primeniti svaki `.diff` pojedinačno na čisto početno stanje projekta.

Na primer, iz direktorijuma Calculator:

```cmd
git apply ..\Rezultati\opencode-bez-agents.diff
```

Zatim pokrenuti:

```cmd
npm test
```

Nakon provere vratiti projekat u početno stanje:

```cmd
git restore .
```

Isti postupak ponoviti za preostala tri `.diff` fajla.

Pre svake primene potrebno je proveriti da projekat nema zaostale izmene iz prethodnog testa. Ne treba primenjivati više eksperimentalnih diff fajlova istovremeno.

## 18. Sačuvani rezultati i dokazni materijal

U direktorijumu `Rezultati` nalaze se četiri `.diff` datoteke:

| Datoteka                   | Sadržaj                                               |
| -------------------------- | ----------------------------------------------------- |
| `opencode-bez-agents.diff` | Izmene OpenCode agenta bez instrukcionog fajla        |
| `opencode-sa-agents.diff`  | Izmene OpenCode agenta sa instrukcionim fajlom        |
| `agy-bez-agents.diff`      | Izmene Antigravity CLI agenta bez instrukcionog fajla |
| `agy-sa-agents.diff`       | Izmene Antigravity CLI agenta sa instrukcionim fajlom |

U direktorijumu `Izvestaji agenata` nalaze se snimci završnih izveštaja koje su generisali agenti.

U direktorijumu `Skrinsotovi` nalaze se snimci nezavisne provere rezultata pomoću komande `npm test`.

U direktorijumu `Video` nalaze se snimci sva četiri eksperimentalna izvršavanja. Oni omogućavaju pregled toka rada i mogu se koristiti kao rezervni materijal prilikom demonstracije.

Ovi materijali omogućavaju proveru rezultata, pregled konkretnih izmena i poređenje ponašanja agenata u različitim uslovima.

## 19. Upotreba AI-ja

AI alati korišćeni su u praktičnom i dokumentacionom delu projekta.

- **OpenCode** – korišćen za analizu postojećeg koda, implementaciju operatora stepenovanja i dodavanje testova u dva eksperimentalna uslova.
- **Antigravity CLI** – korišćen za izvršavanje istog programskog zadatka u dva eksperimentalna uslova.
- **ChatGPT (GPT-6)** –  korišćen kao pomoćni alat za razjašnjavanje pojedinih nedoumica tokom rada, proveru formulacija i jezičko uređivanje dokumentacije.

AI agenti su samostalno predlagali i sprovodili izmene u kodu. Njihovi rezultati provereni su pregledom izmena i pokretanjem automatskih testova.

Konačna odgovornost za proveru, razumevanje i predstavljanje koda i rezultata pripada autoru projekta.

## 20. Zaključak

Instrukcioni fajlovi predstavljaju koristan način za prenošenje projektnog konteksta, arhitektonskih smernica i pravila razvoja AI agentima.

U sprovedenom eksperimentu oba agenta uspešno su implementirala operator stepenovanja i prošla automatske testove, bez obzira na prisustvo fajla `AGENTS.md`.

Međutim, uočene su razlike u načinu implementacije. Oba agenta su bez instrukcionog fajla promenila postojeći algoritamski pristup i napravila širi skup izmena. Kada je `AGENTS.md` bio prisutan, oba agenta zadržala su postojeći Shunting-yard algoritam i ograničila izmene na datoteke sa logikom i testovima.

Rezultati ukazuju da instrukcioni fajl može da pomogne agentu da bolje razume strukturu i pravila konkretnog projekta. Njegova vrednost nije samo u tome da li će agent uspešno izvršiti zadatak, već i u tome koliko će se njegov način rada uklopiti u postojeću organizaciju softvera.

Ipak, zbog ograničenog broja izvršavanja, zaključci se odnose na konkretan eksperiment i ne mogu se generalizovati na sve AI agente i softverske projekte.

## 21. Literatura i izvori

1. AGENTS.md – zvanična stranica formata: [https://agents.md/](https://agents.md/)
2. Anthropic – Claude Code, Memory and CLAUDE.md: [https://code.claude.com/docs/en/memory](https://code.claude.com/docs/en/memory)
3. Osmani, A. (2025). *Beyond Vibe Coding*. O'Reilly Media, poglavlje 3.
4. Calculator – izvorni GitHub repozitorijum: [https://github.com/joseph1435/Calculator](https://github.com/joseph1435/Calculator)
