// =============================================================
//  NEON MOSS STUDIO :: lista gier i ustawienia strony
//  Tylko ten plik edytujesz, zeby dodac nowe demo.
// =============================================================
//
//  Jak dodac demo:
//   1. Eksport z Godota (Web, jednowatkowy) wrzuc do folderu games/<slug>/
//      (tak, zeby byl plik games/<slug>/index.html).
//   2. Okladke wrzuc do assets/games/<slug>.jpg (najlepiej 1280x720).
//   3. Dopisz wpis ponizej i ustaw play: "games/<slug>/".
//
//  Pola gry:
//   slug      krotka nazwa bez spacji (folder)
//   title     tytul gry
//   status    "demo" | "soon" | "released"
//   cover     sciezka do okladki albo null (wtedy rysuje sie neonowa plansza)
//   accent    "cyan" | "magenta" | "lime" | "moss" (kolor poswiaty karty)
//   tags      krotkie etykiety
//   desc      opis { pl: "...", en: "..." }
//   play      link do wersji w przegladarce albo null
//   download  link do pobrania (np. itch.io) albo null
//   itch      link do strony na itch.io albo null
//   release   { repo, asset } plik z GitHub Releases (wersja do pobrania + licznik);
//             pasuje tez nazwa z numerem wersji: <asset bez .zip>_v1.1.zip
//   engine    np. "Godot 4"
//   controls  lista klawiszy pod oknem gry (opcjonalnie)
//   shots     nazwy zrzutów ekranu (galeria na stronie gry)
//   note      tekst pod przyciskiem Zagraj { pl, en } (opcjonalnie)
//   dlInfo    opis wersji na Windows { pl, en } (opcjonalnie)
//   update    { date: "RRRR-MM-DD", days: 30 } badge "Nowa wersja" na kaflu przez days dni (opcjonalnie)
//   wishlist  id formularza beehiiv: pole zapisu na wishliste na stronie gry (opcjonalnie)
//   devlog    wpisy devloga (po angielsku), najnowszy pierwszy: { version, date, title, intro, sections: [{ title, items }], outro, links }
//   about     opis gry na stronie gry { en: {...}, pl: {...} }: tagline, intro, sections, features
//
//  Gra otwiera sie w oknie na stronie play.html?g=<slug>.
//  Po zmianie plikow podbij ?v= w index.html i play.html (cache przegladarki).
// =============================================================

window.NM_SITE = {
  // Linki w sekcji Kontakt. Discord, X, itch.io i email pokazuja sie zawsze,
  // a dopoki link jest pusty (""), jako wyszarzone "wkrotce".
  discord: "",
  x: "",
  itch: "",
  email: "contact@neonmoss.net",
  // Dodatkowe, pokazuja sie tylko gdy maja link:
  github: "",
  youtube: "",
  bluesky: ""
};

window.NM_GAMES = [
  {
    slug: "yall-got-balls",
    title: "Y'all Got Balls?",
    status: "demo",
    cover: "assets/games/yall-got-balls.jpg",
    accent: "magenta",
    engine: "HTML5",
    tags: ["2D", "autobattler", "roguelite"],
    desc: {
      pl: "Chaotyczny autobattler o loterii. Skreślasz numery na kuponie, bęben losuje kulki, a każda kulka to mały potworek Rollie. Wylosowane i skreślone walczą za ciebie. Wylosowane, których nie skreśliłeś, walczą przeciwko tobie.",
      en: "A chaotic lottery autobattler. Circle numbers on your ticket, the drum draws the balls, and every ball is a little monster called a Rollie. Drawn and circled ones fight for you. Drawn ones you missed fight against you."
    },
    play: "games/yall-got-balls/",
    // Formularz wishlisty w beehiiv (id formularza).
    wishlist: "da4a80dd-6339-4cd3-a9f3-cdff7f39897b",
    note: { pl: "Ok. 3 MB, ładuje się od razu. Dźwięk startuje po pierwszym kliknięciu.",
            en: "About 3 MB, loads instantly. Sound starts after your first click." },
    controls: [
      { k: "LPM / LMB", pl: "skreślanie numerów, kupowanie, celowanie armatą", en: "circle numbers, buy, aim the cannon" },
      { k: "Spacja / Space", pl: "strzał z armaty w walce", en: "fire the cannon in a fight" },
      { k: "Esc", pl: "menu (gra czeka, aż wrócisz)", en: "menu (the run waits for you)" }
    ],
    // Zrzuty 1920x1080 z gry (P:\Gry\Balls)
    shots: ["menu", "ticket", "draw", "unroll", "buzzsaw", "kaboom", "boulder", "boss",
            "aftermath", "shop", "coupon", "reward", "notebook", "practice", "end"],
    about: {
      en: {
        tagline: "Pick your numbers. The ones you miss fight against you.",
        intro: "Welcome to the Lucky Drum, the only lottery where the balls fight back. Every numbered ball is a Rollie, a cute little monster curled up and waiting to be drawn. Fill your ticket, pull the crank and pray. The numbers you circled unroll on your side. The numbers you missed unroll on the other side, and they are not happy about it.",
        sections: [
          { title: "Fill your ticket", shot: 2,
            text: "Your drum holds a handful of Rollies, but you can only circle a few. Each card shows who they are and what they do. Pick the ones you trust, and remember: anything you leave out can still be drawn, just not for you." },
          { title: "Pull the crank", shot: 3,
            text: "The Lucky Drum spins, the balls rattle and pop out of the chute one by one. Circled and drawn means fighting for you. Missed and drawn means fighting against you. Every draw is a small bet you already made." },
          { title: "Unroll and fight", shot: 5,
            text: "The fight plays itself, and every Rollie has a signature move. Prickle turns into a red-hot buzzsaw, Pebble rolls foes flat as pancakes, Bonk sends them flying like bowling pins and Shellby slides around like a hockey puck.",
            bullets: ["Cute balls, cartoon carnage: blood, bruises, knocked-out teeth and the odd Rollie cut in half.",
                      "Prefer it clean? Turn cartoon gore off in the main menu."] },
          { title: "Fire the cannon", shot: 6,
            text: "You are not just watching. Fire Power Balls from your cannon into the fight. Some help your Rollies, some wreck the enemy, and every Rollie reacts to each one in its own way." },
          { title: "Build your drum", shot: 10,
            text: "Between fights, spend coins in the Ball Shop. Buy new Rollies, upgrade the ones you always pick, drop the weak ones so your picks hit more often, paint balls with modifiers and collect charms. Same family on one side powers up at 2, 3 and 4." },
          { title: "Catch them all, one run at a time", shot: 13,
            text: "Beat bosses, hit goals and unlock new Rollies and Power Balls. Your Notebook shows every Rollie up close, which combos you found and what is still hiding as a silhouette." }
        ],
        features: [
          "A lottery drum autobattler where your own missed numbers turn against you",
          "20 Rollies in 5 families, each with its own signature move and personality",
          "10 Power Balls to fire from your cannon, and 200 combos to discover",
          "15 rounds with bosses on rounds 5, 10 and 15",
          "Ball Shop with upgrades, modifiers, charms and extra draws",
          "Unlocks between runs and a Notebook with practice fights",
          "A playground on the title screen where your Rollies wait to be poked",
          "Cartoon gore you can switch off",
          "Leave to the menu at any time and continue exactly where you were",
          "Progress saves automatically in your browser"
        ]
      },
      pl: {
        tagline: "Skreśl numery. Te, które pominiesz, walczą przeciwko tobie.",
        intro: "Witaj przy Lucky Drum, jedynej loterii, w której kulki oddają. Każda kulka z numerem to Rollie, mały potworek zwinięty w kłębek i czekający na losowanie. Wypełnij kupon, zakręć korbką i módl się. Numery, które skreśliłeś, rozwijają się po twojej stronie. Te, które pominąłeś, rozwijają się po drugiej stronie i nie są z tego zadowolone.",
        sections: [
          { title: "Wypełnij kupon", shot: 2,
            text: "W bębnie masz kilka Rollies, ale skreślić możesz tylko część. Każda karta pokazuje, kim jest dany Rollie i co robi. Wybierz tych, którym ufasz, i pamiętaj: każdy, kogo pominiesz, dalej może zostać wylosowany, tylko już nie dla ciebie." },
          { title: "Zakręć korbką", shot: 3,
            text: "Lucky Drum się kręci, kulki grzechoczą i wyskakują z rury jedna po drugiej. Skreślona i wylosowana walczy za ciebie. Pominięta i wylosowana walczy przeciwko tobie. Każde losowanie to mały zakład, który już postawiłeś." },
          { title: "Rozwiń i walcz", shot: 5,
            text: "Walka toczy się sama, a każdy Rollie ma swój popisowy ruch. Prickle zamienia się w rozgrzaną do czerwoności piłę tarczową, Pebble rozjeżdża wrogów na naleśnik, Bonk rozbija ich jak kręgle, a Shellby sunie po arenie jak krążek hokejowy.",
            bullets: ["Słodkie kulki, kreskówkowa rzeź: krew, siniaki, wybite zęby i niejeden Rollie przecięty na pół.",
                      "Wolisz bez krwi? Wyłącz gore w menu głównym."] },
          { title: "Strzelaj z armaty", shot: 6,
            text: "Nie tylko patrzysz. Strzelaj w walkę Power Ballami z armaty. Jedne pomagają twoim Rollies, inne demolują wrogów, a każdy Rollie reaguje na każdą kulkę po swojemu." },
          { title: "Buduj swój bęben", shot: 10,
            text: "Między walkami wydawaj monety w sklepie z kulkami. Kupuj nowe Rollies, ulepszaj tych, których zawsze skreślasz, wyrzucaj słabych, żeby twoje numery częściej wypadały, maluj kulki modyfikatorami i zbieraj amulety. Ta sama rodzina po jednej stronie dostaje bonus przy 2, 3 i 4." },
          { title: "Odkrywaj ich run po runie", shot: 13,
            text: "Pokonuj bossów, wykonuj cele i odblokowuj nowych Rollies i Power Balle. Notatnik pokazuje każdego Rollie z bliska, jakie combo już znalazłeś i co wciąż chowa się jako sylwetka." }
        ],
        features: [
          "Autobattler z bębnem loteryjnym, w którym twoje pominięte numery obracają się przeciwko tobie",
          "20 Rollies w 5 rodzinach, każdy z własnym popisowym ruchem i charakterem",
          "10 Power Balli do strzelania z armaty i 200 combo do odkrycia",
          "15 rund z bossami w rundach 5, 10 i 15",
          "Sklep z ulepszeniami, modyfikatorami, amuletami i dodatkowymi losowaniami",
          "Odblokowania między runami i Notatnik z walkami pokazowymi",
          "Wybieg na ekranie głównym, gdzie twoje Rollies czekają, aż je szturchniesz",
          "Kreskówkowe gore, które można wyłączyć",
          "Wyjście do menu w każdej chwili i powrót dokładnie tam, gdzie byłeś",
          "Postęp zapisuje się automatycznie w przeglądarce"
        ]
      }
    },
    // Devlog (tylko po angielsku)
    devlog: [
      {
        version: "0.1",
        date: "2026-12-05",
        title: "The drum is open: first playable demo",
        intro: "The first public demo of Y'all Got Balls? is here. It's a full 15 round run in your browser: fill your ticket, watch the drum, fire the cannon and see whose balls hold up. We built it to find out one thing: does the lottery bet make you want one more run?",
        sections: [
          { title: "What's in the demo",
            items: [
              "20 Rollies in 5 families: Fluffs, Toughies, Zoomies, Chaos and Spooks.",
              "Signature moves for the Fluffs and Toughies, with a close-up the first time you see each one.",
              "10 Power Balls for the cannon, and every Rollie reacts to each of them in its own way.",
              "15 rounds with three bosses, a Ball Shop, modifiers, charms and round modifiers.",
              "Unlocks between runs, a Notebook with practice fights and a playground on the title screen.",
              "Cartoon gore, with a switch in the main menu if you prefer it clean."
            ] },
          { title: "Your feedback",
            items: [
              "After round 3 the game asks one quick question, and at the end of a run there are three more.",
              "Every answer helps us decide what the full game becomes."
            ] }
        ],
        outro: "Thank you for playing. If you enjoy it, a short comment helps a lot, and the wishlist is the best way to hear when the full game is out."
      }
    ],
    release: null,
    download: null,
    itch: null
  },
  {
    slug: "grass-to-mars",
    title: "Get Your Grass to Mars",
    status: "demo",
    update: { date: "2026-11-20", days: 30 },
    cover: "assets/games/grass-to-mars.jpg",
    accent: "lime",
    engine: "Godot",
    tags: ["3D", "idle", "terraforming"],
    desc: {
      pl: "Przytulna gra 3D o sianiu trawy na Marsie. Zaczynasz z jedną konewką i polem golfowym do zazielenienia. Zarabiaj na każdym metrze trawnika, kupuj węże, zraszacze, wieże ciśnień, roboty i traktor, aż czerwona planeta zrobi się zielona.",
      en: "A cozy 3D game about growing grass on Mars. You start with one watering can and a golf course to turn green. Earn money from every square metre of lawn, buy hoses, sprinklers, water towers, robots and a tractor, until the red planet turns green."
    },
    play: "games/grass-to-mars/",
    // Formularz wishlisty w beehiiv (id formularza). Zapisy dostaja tag grass-to-mars.
    wishlist: "c3a706b1-e086-4fe3-be31-4f766507d7ee",
    note: { pl: "Ok. 205 MB do pobrania. Dźwięk startuje po kliknięciu.",
            en: "About 205 MB to download. Sound starts after you click." },
    dlInfo: { pl: "Wersja w przeglądarce ma uproszczoną grafikę (mniej trawy, prostsze cienie i tekstury). Pobierz wersję na Windows: pełna grafika i płynniejsza gra.",
              en: "The browser version has simplified graphics (less grass, simpler shadows and textures). Get the Windows version: full graphics and smoother play." },
    controls: [
      { k: "W A S D", pl: "ruch / jazda", en: "walk / drive" },
      { k: "Shift", pl: "trucht", en: "jog" },
      { k: "Spacja / Space", pl: "skok", en: "jump" },
      { k: "Mysz / Mouse", pl: "rozglądanie", en: "look around" },
      { k: "Kółko / Wheel", pl: "zoom", en: "zoom" },
      { k: "LPM / LMB", pl: "podlewanie, sianie, koszenie", en: "water, sow, mow" },
      { k: "F", pl: "narzędzie stale włączone", en: "keep the tool running" },
      { k: "Q", pl: "zmiana narzędzia", en: "switch tool" },
      { k: "E", pl: "woda, sklep, wsiadanie", en: "refill, shop, get in / out" },
      { k: "B G", pl: "budowa zestawu, następny", en: "build a kit, next kit" },
      { k: ", .", pl: "przyczepność", en: "grip" },
      { k: "M", pl: "mapa", en: "map" },
      { k: "Z", pl: "widok z orbity", en: "orbit view" },
      { k: "Esc", pl: "pauza", en: "pause" }
    ],
    // Źródła (1920x1080): P:\Godot\Media\take your grass to mars\web\itch\screenshots (F12 w edytorze)
    shots: ["menu", "sciezka", "pro_shop", "new_demo", "astronauta", "wieza", "mars", "zmierzch",
            "pierwsza_osoba", "kosiarka", "sklep", "garaz", "hangar", "traktor", "z_gory"],
    about: {
      en: {
        tagline: "One watering can. One planet. New mission: grass.",
        intro: "The Mars Exploration Authority went bankrupt. TurfKing Landscaping bought all of it: the base, the rover and you. Your new job is groundskeeper of the first golf course on Mars, and the whole equipment budget went on a launch party. So you get a watering can. One. It's green, at least.",
        sections: [
          { title: "Start With a Watering Can", shot: 2,
            text: "Walk out of the base, sow the red dust and water it until the grass comes up. Every square metre of lawn earns money, and the course has 18 holes waiting to turn green. Fill the can at the tank, hold the mouse button and watch the dust turn into turf." },
          { title: "Spend It at the Pro Shop", shot: 11,
            text: "The Pro Shop sells everything a groundskeeper on Mars could want.",
            bullets: ["Tools: a bigger can, a wider rose, Crater Striders, fertilizer, Fairway Seed and a push mower.",
                      "Water: a garden hose, sprinklers and water towers that keep the lawn green on their own.",
                      "Robots and vehicles: a solar station, robot mowers, seeder bots, a garage and a lawn tractor."] },
          { title: "Build Your Watering Network", shot: 6,
            text: "Place sprinkler and water tower kits wherever the lawn needs them. Each one shows its reach before you build it, so you can cover the course without wasting a drop." },
          { title: "Mow, Drive and Look Closer", shot: 10,
            text: "Push the mower around the fairways, then drive the lawn tractor out of the garage and mow wide strips in one pass. Scroll all the way in to see the course through the astronaut's helmet." },
          { title: "See the Whole Planet", shot: 7,
            text: "Zoom out past the clouds to orbit view. Your lawn is a tiny green dot on a red planet. At this pace greening all of Mars takes tens of thousands of years. The demo shows how it starts." }
        ],
        features: [
          "A cozy 3D lawn game on Mars, from one watering can to a whole fleet of machines",
          "A golf course with 18 holes to turn green",
          "Pro Shop with tools, water, robots, vehicles and perks",
          "A boss who gives advice and an illustrated groundskeeper's handbook",
          "Low gravity: loping walk, jumps and vehicles that fly over crests",
          "Sprinklers, water towers and seeder bots placed where you want them",
          "Push mower, lawn tractor and robot mowers",
          "Day and night cycle and a zoom from first person to orbit view",
          "Your lawn saves automatically"
        ]
      },
      pl: {
        tagline: "Jedna konewka. Jedna planeta. Nowa misja: trawa.",
        intro: "Marsjańska Agencja Eksploracji zbankrutowała. TurfKing Landscaping kupił wszystko: bazę, łazik i ciebie. Twoja nowa praca to greenkeeper pierwszego pola golfowego na Marsie, a cały budżet na sprzęt poszedł na imprezę z okazji startu. Dostajesz więc konewkę. Jedną. Przynajmniej jest zielona.",
        sections: [
          { title: "Zacznij od konewki", shot: 2,
            text: "Wyjdź z bazy, posiej czerwony pył i podlewaj, aż wzejdzie trawa. Każdy metr kwadratowy trawnika przynosi pieniądze, a na polu czeka 18 dołków do zazielenienia. Napełnij konewkę przy zbiorniku, przytrzymaj przycisk myszy i patrz, jak pył zmienia się w murawę." },
          { title: "Wydawaj w Pro Shopie", shot: 11,
            text: "Pro Shop ma wszystko, czego potrzebuje greenkeeper na Marsie.",
            bullets: ["Narzędzia: większa konewka, szersze sitko, Crater Striders, nawóz, Fairway Seed i kosiarka ręczna.",
                      "Woda: wąż ogrodowy, zraszacze i wieże ciśnień, które same utrzymują trawnik w zieleni.",
                      "Roboty i pojazdy: stacja solarna, roboty koszące, roboty siewne, garaż i traktorek."] },
          { title: "Zbuduj sieć nawadniania", shot: 6,
            text: "Stawiaj zestawy zraszaczy i wież ciśnień tam, gdzie trawnik ich potrzebuje. Każdy pokazuje swój zasięg, zanim go postawisz, więc pokryjesz pole bez marnowania kropli." },
          { title: "Koś, jeździj i przyjrzyj się z bliska", shot: 10,
            text: "Pchaj kosiarkę po torach, a potem wyjedź traktorkiem z garażu i koś szerokie pasy za jednym przejazdem. Przybliż widok do końca, a zobaczysz pole przez hełm astronauty." },
          { title: "Zobacz całą planetę", shot: 7,
            text: "Oddal widok ponad chmury, aż do orbity. Twój trawnik to maleńka zielona kropka na czerwonej planecie. W tym tempie zazielenienie całego Marsa zajmie dziesiątki tysięcy lat. Demo pokazuje, jak to się zaczyna." }
        ],
        features: [
          "Przytulna gra 3D o trawniku na Marsie: od jednej konewki do całej floty maszyn",
          "Pole golfowe z 18 dołkami do zazielenienia",
          "Pro Shop z narzędziami, wodą, robotami, pojazdami i bonusami",
          "Szef, który doradza, i ilustrowany poradnik greenkeepera",
          "Niska grawitacja: sprężysty chód, skoki i pojazdy wybijające się na garbach",
          "Zraszacze, wieże ciśnień i roboty siewne stawiane tam, gdzie chcesz",
          "Kosiarka ręczna, traktorek i roboty koszące",
          "Cykl dnia i nocy oraz zoom od widoku z oczu do orbity",
          "Trawnik zapisuje się automatycznie"
        ]
      }
    },
    // Devlog (tylko po angielsku). Najnowszy wpis pierwszy. Strona gry: play.html?g=grass-to-mars#devlog
    devlog: [
      {
        version: "1.1",
        date: "2026-11-20",
        title: "Update 1.1: smoother, prettier, and a lot more Mars",
        intro: "This is a big one. A few days after the demo went live on itch, we read every comment, every review and every Reddit thread and turned them into one long to-do list. Update 1.1 works through all of it. The Windows and browser versions both run much smoother, the game looks better, Mars finally feels like Mars, the economy is fairer, and there is someone on the base who explains how everything works. Here is everything that changed.",
        sections: [
          { title: "Performance, on Windows and in the browser",
            items: [
              "New quality settings: Low, Medium and High, in the main menu and the pause menu, on Windows and in the browser. Medium is the new default.",
              "The astronaut went from about 250 separate parts to 11. In the browser that cut draw calls from around 1300 to around 360.",
              "All heavy models (astronaut, buildings, vehicles) are about three times lighter, and every moving part still moves.",
              "Rocks are drawn in larger batches. In the browser, Low skips the smallest ones and Medium draws them over a shorter distance.",
              "Grass uses less geometry when you look down from above and switches to a simpler model sooner in the distance.",
              "The garden hose updates several times faster.",
              "Browser: grass is now built over several frames, so sowing no longer causes short freezes.",
              "Browser: shaders warm up while the game loads, so nothing stutters the first time it appears on screen.",
              "Browser: no more audio crackling.",
              "Browser: the download is about 30 MB smaller."
            ] },
          { title: "A better looking Mars",
            items: [
              "A new sky. Sunsets on Mars really are blue, and now they are in the game, with a soft glow around the sun.",
              "At night: stars, the Milky Way, both moons (Phobos and Deimos) and Earth as a small bright dot near the sun.",
              "Dust storms are now a real wall of dust. The sky, the ground, the planet and every object fade into the same dust colour.",
              "Browser: the sepia tint is gone. Colours, lighting and the astronaut now match the Windows version.",
              "First person: the whole right forearm is in view with a new pose, and the hose plugs into the centre of the can.",
              "Sprinkler Bots carry a real impact sprinkler on top.",
              "The boss now stands on the concrete in front of the Pro Shop, hands on hips, keeping an eye on the base."
            ] },
          { title: "Mars feels like Mars",
            items: [
              "The open zone has real terrain: gentle hills, dunes and old worn craters. The golf greens stay flat.",
              "Low gravity: a loping walk timed to your footsteps, momentum, a little sink and a puff of dust when you land. Press Space to jump.",
              "Vehicles ride on all four wheels, lift off over crests, hold their angle in the air and land on their suspension.",
              "New grip dial on the HUD. It shows your current grip, the range of your upgrade and where plain Mars sits. Change it with , and . (boots while walking, suspension while driving).",
              "Moon Boots are now called Crater Striders.",
              "The camera stops at buildings, parked vehicles and big rocks instead of going through them.",
              "You can stand on the garage apron, and you can no longer sow inside the garage or on its apron."
            ] },
          { title: "Dust storms",
            items: [
              "During a storm the camera drone is grounded. The view stays close to the astronaut and orbit view is off until the dust settles.",
              "The HUD says so clearly: the storm pill reads \"camera grounded\" and a notice pops up when you try to zoom out.",
              "A storm lasts about a minute and nothing is lost. Keep planting."
            ] },
          { title: "Building and robots",
            items: [
              "New placement mode: the camera pulls back, the cursor picks the spot, WASD walks you around and dragging with the middle mouse button turns the kit.",
              "No more building on golf greens. Anything from an older save that stands on a green is moved just outside it.",
              "Robot mowers and the seeder steer around buildings and around each other, and they skip spots they cannot reach instead of getting stuck.",
              "The hose no longer lags behind the can when you turn quickly in first person."
            ] },
          { title: "Economy",
            items: [
              "The one-time sprinkler kit is replaced by the Sprinkler Bot. If your save had old kits, you get their money back.",
              "Seeder jobs: after each square, the seeder drives to the nearest mostly bare square in its zone once its service is paid at the station (E). Press R for auto-pay with a 15% fee.",
              "Flower Seeds are now Fairway Seed. It grows in as short, ready-mown fairway grass that pays twice as much. Watering can only."
            ] },
          { title: "Help when you need it",
            items: [
              "The boss is now your adviser. Walk up to him and he tells you the most useful next step for where you are: the can, the sponsor, water towers, the mower, planting with the tractor, grip, robots or first person.",
              "The Groundskeeper's Handbook: 11 illustrated pages on everything in the game. Press E next to the boss, or open it from the main menu or the pause menu.",
              "One-time hints for things players kept missing, like first-person view and the Sponsor Deal (Perks tab, nothing else needed).",
              "Clearer texts for dust storms, tractor planting and the sponsor.",
              "At the end of the demo, and in the pause menu, you can now rate the game on itch or join the wishlist in one click."
            ] },
          { title: "Your save carries over",
            items: [
              "Your lawn, money and machines are right where you left them, on Windows and in the browser (same site and same browser)."
            ] }
        ],
        outro: "Thank you for playing, commenting and reviewing. Most of this update exists because of you. If you enjoy it, a rating and a short comment on itch help a lot, and the wishlist is the best way to hear when the full game is out.",
        links: [
          { label: "Rate & comment on itch", url: "https://neonmoss-studio.itch.io/get-your-grass-to-mars" },
          { label: "Join the wishlist", url: "#wishlist" }
        ]
      }
    ],
    release: { repo: "neonmoss-studio/neonmoss", asset: "GetYourGrassToMars_Demo_Windows.zip" },
    download: null,
    itch: null
  },
  {
    slug: "liv-love-loot",
    title: "Liv Love Loot",
    status: "demo",
    cover: "assets/games/liv-love-loot.jpg",
    accent: "magenta",
    engine: "Godot",
    tags: ["cards", "roguelike", "dungeon"],
    desc: {
      pl: "Dynamiczny roguelike z budowaniem talii o chciwości i przetrwaniu. Zbieraj skarby w mrocznych komnatach, podczas gdy nieustępliwy Cień depcze ci po piętach. Im więcej bierzesz, tym bliżej jest.",
      en: "A fast-paced deckbuilding roguelike about greed and survival. Grab treasures across dark chambers while an unrelenting Shadow stalks your every step. The more you take, the closer it gets."
    },
    play: "games/liv-love-loot/",
    // Sterowanie pokazywane pod oknem gry (play.html)
    controls: [
      { k: "← ↑ → ↓", pl: "ruch", en: "move" },
      { k: "A S D F G", pl: "karty", en: "cards" },
      { k: "Enter", pl: "zatwierdź", en: "confirm" },
      { k: "Shift", pl: "skupienie", en: "focus" },
      { k: "Q", pl: "pieczęć", en: "seal" },
      { k: "Tab", pl: "talia", en: "deck" },
      { k: "M", pl: "mapa", en: "map" },
      { k: "Esc", pl: "pauza", en: "pause" }
    ],
    // Zrzuty ekranu na stronie gry: assets/games/<slug>/shots/<nazwa>.webp (1920x1080)
    // i <nazwa>_t.webp (miniatura 640x360). Kolejność = kolejność w galerii.
    // Źródła (2560x1440): chambers-like/_shots/promo/na_strone
    shots: ["s01", "s02", "s03", "s04", "s05", "s06", "s07", "s08",
            "s09", "s10", "s11", "s12", "s13", "s14", "s15", "s16"],
    // Opis gry na stronie gry (play.html). shot = numer zrzutu z listy shots (od 1) obok sekcji.
    about: {
      en: {
        tagline: "A dark fairy tale card roguelike about greed.",
        intro: "Liv Love Loot sends you into the cursed depths beneath a castle. Grab as much treasure as you dare and get out before the Shadow catches you. Every coin makes it stronger. The more you take, the closer it gets.",
        sections: [
          { title: "A Curse Beneath the Castle", shot: 2,
            text: "Once upon a time life in the kingdom was like a fairy tale. Then a curse came. The depths below the castle filled with treasure, and whoever went down there never came back. Now four daring souls answer the royal decree: lift the curse and win the hand of Princess Liv." },
          { title: "Pick Your Hero", shot: 4,
            text: "Each hero brings a different ability and a starting deck.",
            bullets: ["Golden Knight: starts with a shield and forgives one mistake.",
                      "Thief: +1 gold for every treasure.",
                      "Alchemist: Focus recharges twice as fast.",
                      "Bard: always one extra card in hand."] },
          { title: "Grab the Loot, Outrun the Shadow", shot: 14,
            text: "Every chamber is full of gems and gold, and the Shadow is already on your trail. Grab half the treasures to open the doors, grab all of them to earn a new card. Hold Shift to Focus: time slows down, and so does the Shadow. Jump, push it back, freeze it or vanish into smoke, one card at a time." },
          { title: "Build Your Deck, Bend the Rules", shot: 12,
            text: "Spend your gold in shops, strike pacts at shrines and collect artifacts that change how every run plays. Each pact gives real power and asks for a price, usually a curse that sneaks into your deck." },
          { title: "Choose Your Path", shot: 8,
            text: "A branching map leads through three floors: the Castle Cellars, the Catacombs of Kings and the Sunken Crypts, where lava glows in the cracks. Pick hard chambers for artifacts, vaults for gold, or play it safe and rest. Somewhere below a Wanderer guards a crypt and a letter nobody was meant to read." }
        ],
        features: [
          "Real time dungeon runs driven by a deck of cards. The Shadow never waits for your turn.",
          "4 heroes with unique abilities and starting decks",
          "80 cards, including curses that pile up as you get greedy",
          "7 artifacts and 8 shrine pacts that reshape each run",
          "3 floors, 6 chambers each, on a branching map with shops, shrines, vaults, rest stops and bosses",
          "Hand painted story intro, English and Polish"
        ]
      },
      pl: {
        tagline: "Mroczna baśń: karciany roguelike o chciwości.",
        intro: "Liv Love Loot zabiera cię w przeklęte podziemia pod zamkiem. Zbierz tyle skarbów, ile się odważysz, i uciekaj, zanim dopadnie cię Cień. Każda moneta go wzmacnia. Im więcej bierzesz, tym bliżej jest.",
        sections: [
          { title: "Klątwa pod zamkiem", shot: 2,
            text: "Pewnego razu życie w królestwie było jak z bajki. Potem przyszła klątwa. Podziemia zamku wypełniły się skarbami, a kto tam zszedł, już nie wracał. Teraz czworo śmiałków odpowiada na królewskie obwieszczenie: zdjąć klątwę i zdobyć rękę królewny Liv." },
          { title: "Wybierz bohatera", shot: 4,
            text: "Każdy bohater ma inną zdolność i własną talię na start.",
            bullets: ["Złoty Rycerz: zaczyna z tarczą i wybacza jeden błąd.",
                      "Złodziejka: +1 złota za każdy skarb.",
                      "Alchemiczka: skupienie odnawia się dwa razy szybciej.",
                      "Bard: zawsze jedna karta więcej w ręce."] },
          { title: "Bierz łup, uciekaj przed Cieniem", shot: 14,
            text: "Każda komnata jest pełna klejnotów i złota, a Cień już idzie twoim tropem. Zbierz połowę skarbów, żeby otworzyć drzwi, zbierz wszystkie, żeby zdobyć nową kartę. Przytrzymaj Shift, żeby się skupić: czas zwalnia, Cień też. Skacz, odpychaj go, zamrażaj albo znikaj w dymie, karta po karcie." },
          { title: "Buduj talię, naginaj zasady", shot: 12,
            text: "Wydawaj złoto w sklepach, zawieraj pakty w kapliczkach i zbieraj artefakty, które zmieniają każdy run. Każdy pakt daje prawdziwą moc i każe za nią zapłacić, zwykle klątwą, która wkrada się do talii." },
          { title: "Wybierz drogę", shot: 8,
            text: "Rozgałęziona mapa prowadzi przez trzy piętra: Piwnice Zamku, Katakumby Królów i Zatopione Krypty, gdzie w szczelinach żarzy się lawa. Trudne komnaty dają artefakty, skarbce złoto, a odpoczynek chwilę wytchnienia. Gdzieś w głębi Włóczęga strzeże krypty i listu, którego nikt nie miał przeczytać." }
        ],
        features: [
          "Wyprawy w czasie rzeczywistym napędzane talią kart. Cień nie czeka na twoją turę.",
          "4 bohaterów z unikalnymi zdolnościami i talią startową",
          "80 kart, w tym klątwy, które rosną razem z twoją chciwością",
          "7 artefaktów i 8 paktów w kapliczkach, które zmieniają każdy run",
          "3 piętra po 6 komnat na rozgałęzionej mapie: sklepy, kapliczki, skarbce, odpoczynek i bossowie",
          "Ręcznie malowane intro, wersja angielska i polska"
        ]
      }
    },
    // Wersja na Windows z GitHub Releases. Link zawsze do najnowszego release,
    // licznik pobran z API GitHuba. Dopoki release nie istnieje, przycisk jest wyszarzony.
    release: { repo: "neonmoss-studio/neonmoss", asset: "LivLoveLoot-Windows.zip" },
    download: null,
    itch: null
  }
  ,{
    slug: "hourspire",
    title: "Hours of Spire",
    status: "demo",
    cover: "assets/games/hourspire.jpg",
    accent: "cyan",
    engine: "Godot",
    tags: ["roguelite", "action", "pixel art"],
    desc: {
      pl: "Roguelite akcji w świecie pixel art, w którym czas jest twoim życiem i walutą. Wspinaj się na Wieżę Czasu, walcz na arenach, kupuj karty za sekundy i dotrwaj do Strażnika Zegara, zanim zegar wybije zero.",
      en: "An action roguelite in a pixel art world where time is both your life and your currency. Climb the Tower of Time, fight in arenas, buy cards with seconds and reach the Clock Guardian before the clock hits zero."
    },
    play: "games/hourspire/",
    // Tekst pod przyciskiem Zagraj i opis wersji na Windows (inne niz domyslne w play.html)
    note: { pl: "Ok. 480 MB do pobrania. Dźwięk startuje po kliknięciu.",
            en: "About 480 MB to download. Sound starts after you click." },
    dlInfo: { pl: "Wersja w przeglądarce ma słabszą grafikę (bez mgły wolumetrycznej i części świateł) i może lekko przycinać. Pobierz wersję na Windows: instalator ze skrótem na pulpicie, pełna grafika i dźwięk.",
              en: "The browser version has lower quality graphics (no volumetric fog and fewer lights) and may stutter a bit. Get the Windows version: an installer with a desktop shortcut, full graphics and sound." },
    controls: [
      { k: "W A S D", pl: "ruch", en: "move" },
      { k: "Mysz / Mouse", pl: "celowanie", en: "aim" },
      { k: "LPM / LMB", pl: "strzał", en: "shoot" },
      { k: "Spacja / Space", pl: "skok", en: "jump" },
      { k: "Shift", pl: "unik", en: "dodge" },
      { k: "Q E R", pl: "runy", en: "runes" },
      { k: "F", pl: "rozmowa", en: "talk" },
      { k: "Tab", pl: "mechanizm", en: "mechanism" },
      { k: "Esc", pl: "pauza", en: "pause" }
    ],
    // Źródła (2560x1440): Desktop\DAWID\D\HOURSPIRE_strona.zip, folder obrazy
    // Pierwsze 12 = galeria brata (wersja z 31.10), 13 do 17 = obrazy przy sekcjach opisu.
    shots: ["menu", "komnata", "oltarz", "zegarmistrz", "mechanizm", "kronika",
            "ranking", "postacie2", "koniec", "koniec_demo", "pauza", "cards",
            "intro_wedrowiec", "postacie", "intro_portal", "intro_klepsydra", "intro_golem_mag"],
    about: {
      en: {
        tagline: "Every second is your life. And your coin.",
        intro: "Hours of Spire is a climb up a tower where time has stopped. The clock never stops ticking: every hit takes seconds away, every victory gives them back. You spend those same seconds at the Clockmaker on cards and runes. The more you buy, the less time you have for the next floor.",
        sections: [
          { title: "A Tower Where Time Stood Still", shot: 13,
            text: "Once everything here was ticking. Then the great cog cracked and the sands of time stopped flowing. The Wanderer wakes up on a stone floor, grabs a staff and heads up. The Clock Guardians wait at the top, and on every floor something wants to steal his last seconds." },
          { title: "Pick Your Hero and Weapon", shot: 14,
            text: "Every character and every weapon changes how you play.",
            bullets: ["Wanderer: 30 s at the start and 2 rune slots. A safe pick for any climb.",
                      "Clockmaker: only 20 s at the start, but 3 rune slots. Unlock her with Guardian Shards.",
                      "Wanderer's Lantern, Chronomancer's Staff and Clockwork Crossbow: different damage, pace and abilities."] },
          { title: "Fight Time in the Arenas", shot: 15,
            text: "Every floor is a different trial: waves of enemies in the arena, escaping the clock, a siege, crystal gathering or a platform climb to the top where a portal opens. Shoot to the beat of the music to build an endless combo, dodge to the beat to win back seconds. Tickers, Cuckoos, Chimes, Mirrors and Second Thieves will not wait for you to get ready." },
          { title: "Pay With Seconds, Build Your Mechanism", shot: 16,
            text: "Between floors you rest in the Clockmaker's Chamber. At the Card Altar you buy upgrades and runes, paying with your own time. The Second Thief will lend you time and sell you cursed cards, but he always takes his share back. The Clockmaker trades the cogs you collect from fallen enemies, and two matching cards fuse into a legendary one." },
          { title: "Choose Your Path, Face the Guardian", shot: 17,
            text: "Three portals lead out of the Chamber: each one is a different floor, map, reward and modifier. Choose carefully, because the Clockwork Golem waits on the tenth floor. Jump over its shockwave, then shoot the exposed core before it closes again." }
        ],
        features: [
          "Real time action roguelite where time is both your life and your currency",
          "8 floor types: arena, escape, siege, gathering, climb, elite, vault and events",
          "Cards, runes and legendary cards bought with seconds in the Clockmaker's Chamber",
          "A Mechanism with 32 cogs and 3 weapons to unlock",
          "A Chronicle with 30 challenges and a bestiary of enemies",
          "Clockwork Golem: a Clock Guardian with a two phase fight",
          "Rhythm combat, endless combos and a leaderboard of best runs",
          "Hand animated intro and cutscenes, English and Polish"
        ]
      },
      pl: {
        tagline: "Każda sekunda to twoje życie. I twoja moneta.",
        intro: "Hours of Spire to wspinaczka po wieży, w której zatrzymał się czas. Zegar odlicza nieustannie: każde trafienie zabiera ci sekundy, każde zwycięstwo je oddaje. Te same sekundy wydajesz u Zegarmistrza na karty i runy. Im więcej kupisz, tym mniej masz czasu na kolejne piętro.",
        sections: [
          { title: "Wieża, w której stanął czas", shot: 13,
            text: "Kiedyś wszystko tu tykało. Potem wielka zębatka pękła, a piasek czasu przestał płynąć. Wędrowiec budzi się na kamiennej posadzce, sięga po laskę i rusza w górę. Na szczycie czekają Strażnicy Zegara, a na każdym piętrze coś, co chce ukraść mu ostatnie sekundy." },
          { title: "Wybierz bohatera i broń", shot: 14,
            text: "Każda postać i każda broń zmienia styl gry.",
            bullets: ["Wędrowiec: 30 s na start i 2 sloty na runy. Pewny wybór na każdą wspinaczkę.",
                      "Zegarmistrzyni: tylko 20 s na start, ale 3 sloty na runy. Odblokujesz ją Odłamkami Strażnika.",
                      "Latarnia Wędrowca, Laska Chronomanty i Zegarowa Kusza: inne obrażenia, tempo i zdolności."] },
          { title: "Walcz z czasem na arenach", shot: 15,
            text: "Każde piętro to inna próba: fale wrogów na arenie, ucieczka przed zegarem, oblężenie, zbieranie kryształów albo wspinaczka po platformach na szczyt, gdzie otwiera się portal. Strzelaj w rytm muzyki, żeby nabijać combo bez limitu, unikaj w rytm, żeby odzyskiwać sekundy. Tykacze, Kukułki, Kuranty, Lustra i Złodzieje Sekund nie czekają, aż się przygotujesz." },
          { title: "Płać sekundami, buduj swój mechanizm", shot: 16,
            text: "Między piętrami odpoczywasz w Komnacie Zegarmistrza. Na Ołtarzu Kart kupujesz ulepszenia i runy, płacąc własnym czasem. Złodziej Sekund pożyczy ci czas i sprzeda przeklęte karty, ale zawsze odbierze swoje. Zegarmistrz wymieni trybiki zebrane z pokonanych wrogów, a dwie pasujące karty połączysz w kartę legendarną." },
          { title: "Wybierz drogę i stań przed Strażnikiem", shot: 17,
            text: "Z Komnaty prowadzą trzy portale: każdy to inne piętro, inna mapa, inna nagroda i inny modyfikator. Wybierz ostrożnie, bo na dziesiątym piętrze czeka Zegarowy Golem. Przeskocz jego falę uderzeniową, a potem strzelaj w odsłonięty rdzeń, zanim znów się zamknie." }
        ],
        features: [
          "Roguelite akcji w czasie rzeczywistym, w którym czas jest jednocześnie życiem i walutą",
          "8 rodzajów pięter: arena, ucieczka, oblężenie, zbieranie, wspinaczka, elita, skarbiec i wydarzenia",
          "Karty, runy i karty legendarne kupowane za sekundy w Komnacie Zegarmistrza",
          "Mechanizm z 32 zębatkami i 3 bronie do odblokowania",
          "Kronika z 30 wyzwaniami i bestiariusz wrogów",
          "Zegarowy Golem: Strażnik Zegara z dwiema fazami walki",
          "Walka w rytm muzyki i combo bez limitu, ranking najlepszych runów",
          "Ręcznie animowane intro i przerywniki, wersja polska i angielska"
        ]
      }
    },
    release: { repo: "neonmoss-studio/neonmoss", asset: "HOURSPIRE_Demo_Instalator.exe" },
    download: null,
    itch: null
  }
  ,{
    slug: "lootfall",
    title: "Lootfall: The Forgotten Light",
    status: "demo",
    cover: "assets/games/lootfall.jpg",
    accent: "lime",
    engine: "Godot",
    tags: ["2D", "action RPG", "pixel art"],
    desc: {
      pl: "Mroczny action RPG 2D w neonowym pixel arcie. Ludzie zapomnieli, czym jest dobro, a Portal pod Kryptą wypuścił koszmary. Wybierz jednego z czterech bohaterów, przebij się przez skażone krainy i krypty, zbieraj łupy, rozwijaj postać i zanieś ostatni płomień aż do Portalu.",
      en: "A dark 2D action RPG in neon pixel art. People have forgotten what goodness is, and a Portal beneath the Crypt has let the nightmares out. Pick one of four heroes, fight through corrupted lands and crypts, collect loot, build your character and carry the last flame down to the Portal."
    },
    play: "games/lootfall/",
    note: { pl: "Ok. 105 MB do pobrania. Dźwięk startuje po kliknięciu.",
            en: "About 105 MB to download. Sound starts after you click." },
    dlInfo: { pl: "Demo w przeglądarce działa wszędzie, ale wersja na Windows ładuje się szybciej i chodzi płynniej, zwłaszcza w dużych walkach. Obie wersje to to samo 30 minutowe demo.",
              en: "The browser demo runs everywhere, but the Windows version loads faster and runs smoother, especially in big fights. Both versions are the same 30-minute demo." },
    controls: [
      { k: "W A S D", pl: "ruch", en: "move" },
      { k: "LPM / LMB", pl: "atak w stronę kursora", en: "attack towards the cursor" },
      { k: "PPM / RMB / Shift", pl: "umiejętność klasy", en: "class skill" },
      { k: "Spacja / Space", pl: "przewrót", en: "dodge roll" },
      { k: "F", pl: "parowanie", en: "parry" },
      { k: "E / R", pl: "mikstura życia / many", en: "life / mana potion" },
      { k: "3 4 5 6", pl: "kamienie umiejętności", en: "skill gems" },
      { k: "T", pl: "portal do obozu", en: "portal to camp" },
      { k: "B", pl: "plecak", en: "backpack" },
      { k: "C", pl: "karta postaci", en: "character sheet" },
      { k: "P", pl: "drzewko pasywne", en: "passive tree" },
      { k: "M", pl: "Atlas Wygnańca", en: "Exile's Atlas" },
      { k: "G", pl: "okno kamieni umiejętności", en: "skill gems window" },
      { k: "Esc", pl: "pauza", en: "pause" }
    ],
    // Źródła (1920x1200): Desktop\LOOTFALLGAMES\strona_gotowa\lootfall\img (strona gry od Dawida)
    shots: ["menu", "camp", "classes", "fire", "combat", "crypt_intro",
            "crypt", "boss", "dryads_lair", "atlas", "passive_tree", "inventory"],
    about: {
      en: {
        tagline: "One last flame. One forgotten world. Close the Portal.",
        intro: "People forgot what goodness is, and their hearts grew cold and empty. Then a Portal opened beneath the Crypt. Devils, wraiths and nightmares came out of the rift between worlds. The earth rots, the sky bleeds red, and at the edge of the dead forest only one flame still burns. You are the last one who still remembers.",
        sections: [
          { title: "Light the last flame", shot: 2,
            text: "The Camp of the Last Flame is the only safe place left. Rest by the fire, refill your potions at the alchemist, upgrade your gear at the blacksmith and take quests from the people who still hold out. Every trip into the dark starts and ends here." },
          { title: "Choose who you are", shot: 3,
            text: "Four heroes stand around the fire.",
            bullets: ["Warrior: fights up close, with more life and armour.",
                      "Archer: fast, precise and deadly from a distance.",
                      "Mage: frost, fire and lightning, with faster mana regeneration.",
                      "Necromancer: talks to the dead and makes them rise. The more corpses around, the stronger he gets."] },
          { title: "Burn through the corrupted lands", shot: 4,
            text: "Leave the camp and walk into the Edge of the Dead Forest, the Hanged Grove and the Whispering Bog. Enemies come in packs, champions carry extra powers like Explosive, Vampiric or Icy, and every elemental hit has its own look and sound. Set them on fire and watch it spread." },
          { title: "Descend into the crypts", shot: 6,
            text: "Under every land lies a crypt. Go down through the gate, clear the floors and face what is waiting at the bottom. Each crypt tells a piece of the story of how the world forgot." },
          { title: "Face the guardians", shot: 8,
            text: "Bosses guard the way forward. They have two phases, fly into a frenzy when they are hurt and hit hard enough to make you use that dodge roll. The music changes when they notice you." },
          { title: "Loot, build, repeat", shot: 11,
            text: "Pick up items, orbs and stones, craft at the blacksmith and grow your hero on a large passive tree. Small nodes add up, notable nodes change how you play, and synergies reward a build that fits together." }
        ],
        features: [
          "A dark 2D action RPG in neon pixel art, inspired by Path of Exile 2 and Diablo",
          "Four classes with their own skills and two ascendancies each",
          "Four acts, 13 lands, 9 crypts and 10 bosses with two phases (the demo covers Act I)",
          "Around 60 enemy types and champions with extra powers",
          "Loot with rarities, sets, orbs, socketed stones and crafting",
          "A large passive tree with notable nodes, keystones and synergies",
          "Skill gems you can swap and combine",
          "The Exile's Atlas: a map of the whole world with waypoints",
          "Two visual styles: Neon and Pixel Art, switchable any time",
          "Flickering lights, real flames, lightning and frost that look the part",
          "Your progress saves automatically"
        ]
      },
      pl: {
        tagline: "Ostatni płomień. Zapomniany świat. Zamknij Portal.",
        intro: "Ludzie zapomnieli, czym jest dobro, a ich serca stały się zimne i puste. Wtedy pod Kryptą otworzył się Portal. Z wyrwy między światami wyszły diabły, upiory i koszmary. Ziemia gnije, niebo krwawi na czerwono, a na skraju martwego lasu płonie już tylko jeden płomień. Jesteś ostatnim, kto jeszcze pamięta.",
        sections: [
          { title: "Rozpal ostatni płomień", shot: 2,
            text: "Obóz Ostatniego Płomienia to jedyne bezpieczne miejsce, jakie zostało. Odpocznij przy ogniu, uzupełnij mikstury u alchemika, ulepsz sprzęt u kowala i bierz zadania od ludzi, którzy wciąż się trzymają. Każda wyprawa w ciemność zaczyna się i kończy tutaj." },
          { title: "Wybierz, kim jesteś", shot: 3,
            text: "Przy ognisku stoi czworo bohaterów.",
            bullets: ["Wojownik: walczy z bliska, ma więcej życia i pancerza.",
                      "Łucznik: szybki, precyzyjny i zabójczy z dystansu.",
                      "Mag: mróz, ogień i błyskawice, szybciej odnawia manę.",
                      "Nekromanta: rozmawia z umarłymi i każe im powstać. Im więcej trupów wokół, tym jest silniejszy."] },
          { title: "Przepal się przez skażone krainy", shot: 4,
            text: "Wyjdź z obozu na Skraj Martwego Lasu, do Gaju Wisielców i na Szepczące Bagno. Wrogowie chodzą stadami, czempioni mają dodatkowe moce, jak Wybuchowy, Wampiryczny czy Lodowy, a każde trafienie żywiołem ma swój wygląd i dźwięk. Podpal ich i patrz, jak ogień się rozchodzi." },
          { title: "Zejdź do krypt", shot: 6,
            text: "Pod każdą krainą leży krypta. Zejdź przez bramę, oczyść kolejne piętra i stań przed tym, co czeka na dole. Każda krypta opowiada kawałek historii o tym, jak świat zapomniał." },
          { title: "Stań przed strażnikami", shot: 8,
            text: "Bossowie strzegą drogi naprzód. Mają dwie fazy, wpadają w szał, gdy są ranni, i biją tak mocno, że przewrót naprawdę się przydaje. Muzyka zmienia się, gdy cię zauważą." },
          { title: "Łup, buduj, powtarzaj", shot: 11,
            text: "Zbieraj przedmioty, orby i kamienie, twórz sprzęt u kowala i rozwijaj bohatera na dużym drzewku pasywnym. Małe węzły się sumują, ważne węzły zmieniają styl gry, a synergie nagradzają build, który do siebie pasuje." }
        ],
        features: [
          "Mroczny action RPG 2D w neonowym pixel arcie, inspirowany Path of Exile 2 i Diablo",
          "Cztery klasy z własnymi umiejętnościami i dwiema specjalizacjami każda",
          "Cztery akty, 13 krain, 9 krypt i 10 bossów z dwiema fazami (demo obejmuje Akt I)",
          "Około 60 rodzajów wrogów i czempioni z dodatkowymi mocami",
          "Łupy z rzadkością, zestawami, orbami, kamieniami w gniazdach i craftingiem",
          "Duże drzewko pasywne z ważnymi węzłami, kluczowymi węzłami i synergiami",
          "Kamienie umiejętności, które możesz wymieniać i łączyć",
          "Atlas Wygnańca: mapa całego świata z punktami podróży",
          "Dwa style graficzne: Neon i Pixel Art, do zmiany w każdej chwili",
          "Migoczące światła, prawdziwe płomienie, błyskawice i mróz, które wyglądają jak trzeba",
          "Postęp zapisuje się automatycznie"
        ]
      }
    },
    // Devlog (tylko po angielsku). Linki do itch i wishlisty dopiszemy, gdy gra będzie na itch.
    devlog: [
      {
        version: "0.1",
        date: "2026-11-30",
        title: "The first descent: the Lootfall demo is out",
        intro: "The first public demo of Lootfall is here. It is 30 minutes of the first act: the camp, the first lands, the first crypts and the first boss. We built it to find out one thing: is the descent fun? Play it in the browser or on Windows, and tell us what you think.",
        sections: [
          { title: "What's in the demo",
            items: [
              "Four classes: Warrior, Archer, Mage and Necromancer, each with its own skill and two ascendancies.",
              "The Camp of the Last Flame with a blacksmith, an alchemist, a trader and a cartographer.",
              "Act I, The Dead Forest: open lands, crypts below them and their guardians.",
              "The Exile's Atlas: every place in the world on one map, with waypoints and routes.",
              "Two visual styles. Switch between Neon and Pixel Art at any time with \"Change Style\" in the main menu."
            ] },
          { title: "Made for this demo",
            items: [
              "A new world map in the style of a PoE atlas.",
              "Fire now looks like fire: real flames on burning enemies, fire pillars and fireballs.",
              "Every land has its own ground colour, and the crypts use the classic top-down view.",
              "Music for the menu, the first land and boss fights."
            ] },
          { title: "Your feedback",
            items: [
              "The demo ends after 30 minutes of play with a thank-you screen.",
              "Every comment helps us shape the full game."
            ] }
        ],
        outro: "Thank you for playing. If you enjoy it, a rating and a short comment on itch help a lot, and the wishlist is the best way to hear when the full game is out."
      }
    ],
    // Wersja na Windows z GitHub Releases (plik od Dawida: strona_gotowa\lootfall\download\LootfallDemo_Windows.zip)
    release: { repo: "neonmoss-studio/neonmoss", asset: "LootfallDemo_Windows.zip" },
    download: null,
    itch: null
  }
];

// Wspolne: sprawdza release na GitHubie i zwraca { url, count } albo null.
window.NM_release = function (g, cb) {
  var r = g && g.release;
  if (!r || !window.fetch) { cb(null); return; }
  var key = "nm_rel2_" + r.repo + "_" + r.asset, now = Date.now();
  try {
    var c = JSON.parse(sessionStorage.getItem(key) || "null");
    if (c && now - c.t < 10 * 60 * 1000) { cb(c.v); return; }
  } catch (e) {}
  // Pasuje dokladna nazwa (np. X.zip) albo ta sama z numerem wersji (X_v1.1.zip).
  // GitHub zwraca release od najnowszego, wiec link idzie do najnowszej wersji.
  var base = r.asset.replace(/\.zip$/i, "");
  function assetMatch(n) {
    return n === r.asset || (n.indexOf(base + "_v") === 0 && /\.zip$/i.test(n));
  }
  fetch("https://api.github.com/repos/" + r.repo + "/releases?per_page=100")
    .then(function (res) { return res.ok ? res.json() : []; })
    .then(function (list) {
      // Kazda gra moze miec osobny release, wiec link idzie do pliku z najnowszego
      // release, ktory go zawiera (dawniej: releases/latest/download/<asset>).
      var count = 0, url = null;
      (list || []).forEach(function (rel) {
        (rel.assets || []).forEach(function (a) {
          if (assetMatch(a.name)) { count += a.download_count || 0; if (!url) url = a.browser_download_url; }
        });
      });
      var v = url ? { url: url, count: count } : null;
      try { sessionStorage.setItem(key, JSON.stringify({ t: now, v: v })); } catch (e) {}
      cb(v);
    })
    .catch(function () { cb(null); });
};
