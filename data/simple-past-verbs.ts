/** Explicit, reviewed simple-past forms (not generated from weak-verb heuristics). */
export type PastVerb = { lemma: string; english: string; present:{ik:string;hij:string;wij:string}; past:{singular:string;plural:string;hij?:string}; perfect?:string;type:string; note?:string };
export const PAST_VERBS: PastVerb[] = [
  {
    "lemma": "gaan",
    "english": "to go",
    "present": {
      "ik": "ga",
      "wij": "gaan",
      "hij": "gaat"
    },
    "past": {
      "singular": "ging",
      "plural": "gingen"
    },
    "perfect": "gegaan",
    "type": "irregular vowel change"
  },
  {
    "lemma": "zijn",
    "english": "to be",
    "present": {
      "ik": "ben",
      "wij": "zijn",
      "hij": "is"
    },
    "past": {
      "singular": "was",
      "plural": "waren"
    },
    "perfect": "geweest",
    "type": "irregular"
  },
  {
    "lemma": "hebben",
    "english": "to have",
    "present": {
      "ik": "heb",
      "wij": "hebben",
      "hij": "heeft"
    },
    "past": {
      "singular": "had",
      "plural": "hadden"
    },
    "perfect": "gehad",
    "type": "irregular"
  },
  {
    "lemma": "doen",
    "english": "to do",
    "present": {
      "ik": "doe",
      "wij": "doen",
      "hij": "doet"
    },
    "past": {
      "singular": "deed",
      "plural": "deden"
    },
    "perfect": "gedaan",
    "type": "irregular"
  },
  {
    "lemma": "komen",
    "english": "to come",
    "present": {
      "ik": "kom",
      "wij": "komen",
      "hij": "komt"
    },
    "past": {
      "singular": "kwam",
      "plural": "kwamen"
    },
    "perfect": "gekomen",
    "type": "irregular"
  },
  {
    "lemma": "zien",
    "english": "to see",
    "present": {
      "ik": "zie",
      "wij": "zien",
      "hij": "ziet"
    },
    "past": {
      "singular": "zag",
      "plural": "zagen"
    },
    "perfect": "gezien",
    "type": "irregular"
  },
  {
    "lemma": "lezen",
    "english": "to read",
    "present": {
      "ik": "lees",
      "wij": "lezen",
      "hij": "leest"
    },
    "past": {
      "singular": "las",
      "plural": "lazen"
    },
    "perfect": "gelezen",
    "type": "irregular"
  },
  {
    "lemma": "schrijven",
    "english": "to write",
    "present": {
      "ik": "schrijf",
      "wij": "schrijven",
      "hij": "schrijft"
    },
    "past": {
      "singular": "schreef",
      "plural": "schreven"
    },
    "perfect": "geschreven",
    "type": "irregular"
  },
  {
    "lemma": "drinken",
    "english": "to drink",
    "present": {
      "ik": "drink",
      "wij": "drinken",
      "hij": "drinkt"
    },
    "past": {
      "singular": "dronk",
      "plural": "dronken"
    },
    "perfect": "gedronken",
    "type": "irregular"
  },
  {
    "lemma": "eten",
    "english": "to eat",
    "present": {
      "ik": "eet",
      "wij": "eten",
      "hij": "eet"
    },
    "past": {
      "singular": "at",
      "plural": "aten"
    },
    "perfect": "gegeten",
    "type": "irregular"
  },
  {
    "lemma": "lopen",
    "english": "to walk",
    "present": {
      "ik": "loop",
      "wij": "lopen",
      "hij": "loopt"
    },
    "past": {
      "singular": "liep",
      "plural": "liepen"
    },
    "perfect": "gelopen",
    "type": "irregular"
  },
  {
    "lemma": "fietsen",
    "english": "to cycle",
    "present": {
      "ik": "fiets",
      "wij": "fietsen",
      "hij": "fietst"
    },
    "past": {
      "singular": "fietste",
      "plural": "fietsten"
    },
    "perfect": "gefietst",
    "type": "regular"
  },
  {
    "lemma": "vragen",
    "english": "to ask",
    "present": {
      "ik": "vraag",
      "wij": "vragen",
      "hij": "vraagt"
    },
    "past": {
      "singular": "vroeg",
      "plural": "vroegen"
    },
    "perfect": "gevraagd",
    "type": "irregular"
  },
  {
    "lemma": "zeggen",
    "english": "to say",
    "present": {
      "ik": "zeg",
      "wij": "zeggen",
      "hij": "zegt"
    },
    "past": {
      "singular": "zei",
      "plural": "zeiden"
    },
    "perfect": "gezegd",
    "type": "irregular"
  },
  {
    "lemma": "denken",
    "english": "to think",
    "present": {
      "ik": "denk",
      "wij": "denken",
      "hij": "denkt"
    },
    "past": {
      "singular": "dacht",
      "plural": "dachten"
    },
    "perfect": "gedacht",
    "type": "irregular"
  },
  {
    "lemma": "brengen",
    "english": "to bring",
    "present": {
      "ik": "breng",
      "wij": "brengen",
      "hij": "brengt"
    },
    "past": {
      "singular": "bracht",
      "plural": "brachten"
    },
    "perfect": "gebracht",
    "type": "irregular"
  },
  {
    "lemma": "vinden",
    "english": "to find",
    "present": {
      "ik": "vind",
      "wij": "vinden",
      "hij": "vindt"
    },
    "past": {
      "singular": "vond",
      "plural": "vonden"
    },
    "perfect": "gevonden",
    "type": "irregular"
  },
  {
    "lemma": "geven",
    "english": "to give",
    "present": {
      "ik": "geef",
      "wij": "geven",
      "hij": "geeft"
    },
    "past": {
      "singular": "gaf",
      "plural": "gaven"
    },
    "perfect": "gegeven",
    "type": "irregular"
  },
  {
    "lemma": "nemen",
    "english": "to take",
    "present": {
      "ik": "neem",
      "wij": "nemen",
      "hij": "neemt"
    },
    "past": {
      "singular": "nam",
      "plural": "namen"
    },
    "perfect": "genomen",
    "type": "irregular"
  },
  {
    "lemma": "staan",
    "english": "to stand",
    "present": {
      "ik": "sta",
      "wij": "staan",
      "hij": "staat"
    },
    "past": {
      "singular": "stond",
      "plural": "stonden"
    },
    "perfect": "gestaan",
    "type": "irregular"
  },
  {
    "lemma": "liggen",
    "english": "to lie",
    "present": {
      "ik": "lig",
      "wij": "liggen",
      "hij": "ligt"
    },
    "past": {
      "singular": "lag",
      "plural": "lagen"
    },
    "perfect": "gelegen",
    "type": "irregular"
  },
  {
    "lemma": "blijven",
    "english": "to stay",
    "present": {
      "ik": "blijf",
      "wij": "blijven",
      "hij": "blijft"
    },
    "past": {
      "singular": "bleef",
      "plural": "bleven"
    },
    "perfect": "gebleven",
    "type": "irregular"
  },
  {
    "lemma": "rijden",
    "english": "to drive",
    "present": {
      "ik": "rijd",
      "wij": "rijden",
      "hij": "rijdt"
    },
    "past": {
      "singular": "reed",
      "plural": "reden"
    },
    "perfect": "gereden",
    "type": "irregular"
  },
  {
    "lemma": "weten",
    "english": "to know",
    "present": {
      "ik": "weet",
      "wij": "weten",
      "hij": "weet"
    },
    "past": {
      "singular": "wist",
      "plural": "wisten"
    },
    "perfect": "geweten",
    "type": "irregular"
  },
  {
    "lemma": "beginnen",
    "english": "to begin",
    "present": {
      "ik": "begin",
      "wij": "beginnen",
      "hij": "begint"
    },
    "past": {
      "singular": "begon",
      "plural": "begonnen"
    },
    "perfect": "begonnen",
    "type": "irregular"
  },
  {
    "lemma": "helpen",
    "english": "to help",
    "present": {
      "ik": "help",
      "wij": "helpen",
      "hij": "helpt"
    },
    "past": {
      "singular": "hielp",
      "plural": "hielpen"
    },
    "perfect": "geholpen",
    "type": "irregular"
  },
  {
    "lemma": "bellen",
    "english": "to call",
    "present": {
      "ik": "bel",
      "wij": "bellen",
      "hij": "belt"
    },
    "past": {
      "singular": "belde",
      "plural": "belden"
    },
    "perfect": "gebeld",
    "type": "regular"
  },
  {
    "lemma": "spelen",
    "english": "to play",
    "present": {
      "ik": "speel",
      "wij": "spelen",
      "hij": "speelt"
    },
    "past": {
      "singular": "speelde",
      "plural": "speelden"
    },
    "perfect": "gespeeld",
    "type": "regular"
  },
  {
    "lemma": "bezoeken",
    "english": "to visit",
    "present": {
      "ik": "bezoek",
      "wij": "bezoeken",
      "hij": "bezoekt"
    },
    "past": {
      "singular": "bezocht",
      "plural": "bezochten"
    },
    "perfect": "bezocht",
    "type": "regular"
  },
  {
    "lemma": "vertrekken",
    "english": "to depart",
    "present": {
      "ik": "vertrek",
      "wij": "vertrekken",
      "hij": "vertrekt"
    },
    "past": {
      "singular": "vertrok",
      "plural": "vertrokken"
    },
    "perfect": "vertrokken",
    "type": "irregular"
  },
  {
    "lemma": "wandelen",
    "english": "to walk",
    "present": {
      "ik": "wandel",
      "wij": "wandelen",
      "hij": "wandelt"
    },
    "past": {
      "singular": "wandelde",
      "plural": "wandelden"
    },
    "perfect": "gewandeld",
    "type": "regular"
  },
  {
    "lemma": "kajakken",
    "english": "to kayak",
    "present": {
      "ik": "kajak",
      "wij": "kajakken",
      "hij": "kajakt"
    },
    "past": {
      "singular": "kajakte",
      "plural": "kajakten"
    },
    "perfect": "gekajakt",
    "type": "regular"
  },
  {
    "lemma": "krijgen",
    "english": "to get",
    "present": {
      "ik": "krijg",
      "wij": "krijgen",
      "hij": "krijgt"
    },
    "past": {
      "singular": "kreeg",
      "plural": "kregen"
    },
    "perfect": "gekregen",
    "type": "irregular"
  },
  {
    "lemma": "verliezen",
    "english": "to lose",
    "present": {
      "ik": "verlies",
      "wij": "verliezen",
      "hij": "verliest"
    },
    "past": {
      "singular": "verloor",
      "plural": "verloren"
    },
    "perfect": "verloren",
    "type": "irregular"
  },
  {
    "lemma": "houden",
    "english": "to hold/keep",
    "present": {
      "ik": "houd",
      "wij": "houden",
      "hij": "houdt"
    },
    "past": {
      "singular": "hield",
      "plural": "hielden"
    },
    "perfect": "gehouden",
    "type": "irregular"
  },
  {
    "lemma": "kunnen",
    "english": "can",
    "present": {
      "ik": "kan",
      "wij": "kunnen",
      "hij": "kan"
    },
    "past": {
      "singular": "kon",
      "plural": "konden"
    },
    "perfect": "gekund",
    "type": "modal"
  },
  {
    "lemma": "mogen",
    "english": "may",
    "present": {
      "ik": "mag",
      "wij": "mogen",
      "hij": "mag"
    },
    "past": {
      "singular": "mocht",
      "plural": "mochten"
    },
    "perfect": "gemogen",
    "type": "modal"
  },
  {
    "lemma": "moeten",
    "english": "must",
    "present": {
      "ik": "moet",
      "wij": "moeten",
      "hij": "moet"
    },
    "past": {
      "singular": "moest",
      "plural": "moesten"
    },
    "perfect": "gemoeten",
    "type": "modal"
  },
  {
    "lemma": "willen",
    "english": "want",
    "present": {
      "ik": "wil",
      "wij": "willen",
      "hij": "wil"
    },
    "past": {
      "singular": "wilde",
      "plural": "wilden"
    },
    "perfect": "gewild",
    "type": "modal"
  },
  {
    "lemma": "zullen",
    "english": "shall",
    "present": {
      "ik": "zal",
      "wij": "zullen",
      "hij": "zal"
    },
    "past": {
      "singular": "zou",
      "plural": "zouden"
    },
    "perfect": "—",
    "type": "modal"
  },
  {
    "lemma": "wonen",
    "english": "to live",
    "present": {
      "ik": "woon",
      "wij": "wonen",
      "hij": "woont"
    },
    "past": {
      "singular": "woonde",
      "plural": "woonden"
    },
    "perfect": "gewoond",
    "type": "regular"
  },
  {
    "lemma": "reizen",
    "english": "to travel",
    "present": {
      "ik": "reis",
      "wij": "reizen",
      "hij": "reist"
    },
    "past": {
      "singular": "reisde",
      "plural": "reisden"
    },
    "perfect": "gereisd",
    "type": "regular"
  },
  {
    "lemma": "verhuizen",
    "english": "to move home",
    "present": {
      "ik": "verhuis",
      "wij": "verhuizen",
      "hij": "verhuist"
    },
    "past": {
      "singular": "verhuisde",
      "plural": "verhuisden"
    },
    "perfect": "verhuisd",
    "type": "regular"
  },
  {
    "lemma": "luisteren",
    "english": "to listen",
    "present": {
      "ik": "luister",
      "wij": "luisteren",
      "hij": "luistert"
    },
    "past": {
      "singular": "luisterde",
      "plural": "luisterden"
    },
    "perfect": "geluisterd",
    "type": "regular"
  },
  {
    "lemma": "betalen",
    "english": "to pay",
    "present": {
      "ik": "betaal",
      "wij": "betalen",
      "hij": "betaalt"
    },
    "past": {
      "singular": "betaalde",
      "plural": "betaalden"
    },
    "perfect": "betaald",
    "type": "regular"
  },
  {
    "lemma": "openen",
    "english": "to open",
    "present": {
      "ik": "open",
      "wij": "openen",
      "hij": "opent"
    },
    "past": {
      "singular": "opende",
      "plural": "openden"
    },
    "perfect": "geopend",
    "type": "regular"
  },
  {
    "lemma": "sluiten",
    "english": "to close",
    "present": {
      "ik": "sluit",
      "wij": "sluiten",
      "hij": "sluit"
    },
    "past": {
      "singular": "sloot",
      "plural": "sloten"
    },
    "perfect": "gesloten",
    "type": "irregular"
  },
  {
    "lemma": "vergeten",
    "english": "to forget",
    "present": {
      "ik": "vergeet",
      "wij": "vergeten",
      "hij": "vergeet"
    },
    "past": {
      "singular": "vergat",
      "plural": "vergaten"
    },
    "perfect": "vergeten",
    "type": "irregular"
  },
  {
    "lemma": "winnen",
    "english": "to win",
    "present": {
      "ik": "win",
      "wij": "winnen",
      "hij": "wint"
    },
    "past": {
      "singular": "won",
      "plural": "wonnen"
    },
    "perfect": "gewonnen",
    "type": "irregular"
  },
  {
    "lemma": "zoeken",
    "english": "to search",
    "present": {
      "ik": "zoek",
      "wij": "zoeken",
      "hij": "zoekt"
    },
    "past": {
      "singular": "zocht",
      "plural": "zochten"
    },
    "perfect": "gezocht",
    "type": "irregular"
  },
  {
    "lemma": "wachten",
    "english": "to wait",
    "present": {
      "ik": "wacht",
      "wij": "wachten",
      "hij": "wacht"
    },
    "past": {
      "singular": "wachtte",
      "plural": "wachtten"
    },
    "perfect": "gewacht",
    "type": "regular"
  },
  {
    "lemma": "proberen",
    "english": "to try",
    "present": {
      "ik": "probeer",
      "wij": "proberen",
      "hij": "probeert"
    },
    "past": {
      "singular": "probeerde",
      "plural": "probeerden"
    },
    "perfect": "heb geprobeerd",
    "type": "mixed",
    "note": "The long ee in probeer becomes one e in the open syllable of proberen."
  },
  {
    "lemma": "overwegen",
    "english": "to consider",
    "present": {
      "ik": "overweeg",
      "wij": "overwegen",
      "hij": "overweegt"
    },
    "past": {
      "singular": "overwoog",
      "plural": "overwogen"
    },
    "perfect": "heb overwogen",
    "type": "mixed",
    "note": "Overwegen is inseparable in this meaning. Overwogen is an irregular participle without ge-."
  },
  {
    "lemma": "kopen",
    "english": "to buy",
    "present": {
      "ik": "koop",
      "wij": "kopen",
      "hij": "koopt"
    },
    "past": {
      "singular": "kocht",
      "plural": "kochten"
    },
    "perfect": "heb gekocht",
    "type": "mixed",
    "note": "Kopen has irregular past kocht and participle gekocht."
  },
  {
    "lemma": "kiezen",
    "english": "to choose",
    "present": {
      "ik": "kies",
      "wij": "kiezen",
      "hij": "kiest"
    },
    "past": {
      "singular": "koos",
      "plural": "kozen"
    },
    "perfect": "heb gekozen",
    "type": "mixed",
    "note": "Kiezen changes its vowel: kies, koos, gekozen."
  },
  {
    "lemma": "leren",
    "english": "to learn",
    "present": {
      "ik": "leer",
      "wij": "leren",
      "hij": "leert"
    },
    "past": {
      "singular": "leerde",
      "plural": "leerden"
    },
    "perfect": "heb geleerd",
    "type": "mixed",
    "note": "After iets, the adjective nieuw receives -s: iets nieuws."
  },
  {
    "lemma": "werken",
    "english": "to work",
    "present": {
      "ik": "werk",
      "wij": "werken",
      "hij": "werkt"
    },
    "past": {
      "singular": "werkte",
      "plural": "werkten"
    },
    "perfect": "heb gewerkt",
    "type": "mixed",
    "note": "The past suffix is -te; the participle ends in -t: gewerkt."
  },
  {
    "lemma": "plannen",
    "english": "to plan",
    "present": {
      "ik": "plan",
      "wij": "plannen",
      "hij": "plant"
    },
    "past": {
      "singular": "plande",
      "plural": "planden"
    },
    "perfect": "heb gepland",
    "type": "mixed",
    "note": "Plannen means arranging a plan. Van plan zijn expresses an intention and is a separate structure."
  },
  {
    "lemma": "koken",
    "english": "to cook",
    "present": {
      "ik": "kook",
      "wij": "koken",
      "hij": "kookt"
    },
    "past": {
      "singular": "kookte",
      "plural": "kookten"
    },
    "perfect": "heb gekookt",
    "type": "mixed",
    "note": "Koken becomes kook for ik; the past and participle use -t."
  },
  {
    "lemma": "roepen",
    "english": "to call out",
    "present": {
      "ik": "roep",
      "wij": "roepen",
      "hij": "roept"
    },
    "past": {
      "singular": "riep",
      "plural": "riepen"
    },
    "perfect": "heb geroepen",
    "type": "mixed",
    "note": "Roepen is calling out, not making a telephone call. The past is riep."
  },
  {
    "lemma": "zitten",
    "english": "to sit",
    "present": {
      "ik": "zit",
      "wij": "zitten",
      "hij": "zit"
    },
    "past": {
      "singular": "zat",
      "plural": "zaten"
    },
    "perfect": "heb gezeten",
    "type": "mixed",
    "note": "Zitten describes a position and uses hebben. Taking a seat is gaan zitten."
  },
  {
    "lemma": "verkopen",
    "english": "to sell",
    "present": {
      "ik": "verkoop",
      "wij": "verkopen",
      "hij": "verkoopt"
    },
    "past": {
      "singular": "verkocht",
      "plural": "verkochten"
    },
    "perfect": "heb verkocht",
    "type": "mixed",
    "note": "Verkopen is inseparable; ver- does not take ge-. Aan introduces the buyer."
  },
  {
    "lemma": "begrijpen",
    "english": "to understand",
    "present": {
      "ik": "begrijp",
      "wij": "begrijpen",
      "hij": "begrijpt"
    },
    "past": {
      "singular": "begreep",
      "plural": "begrepen"
    },
    "perfect": "heb begrepen",
    "type": "mixed",
    "note": "Begrijpen is irregular and its participle begrepen has no ge- before be-."
  },
  {
    "lemma": "opsturen",
    "english": "to send off",
    "present": {
      "ik": "stuur op",
      "wij": "sturen op",
      "hij": "stuurt op"
    },
    "past": {
      "singular": "stuurde op",
      "plural": "stuurden op"
    },
    "perfect": "heb opgestuurd",
    "type": "separable",
    "note": "Opsturen splits when finite: stuur ... op. After a modal it stays together: kan opsturen."
  },
  {
    "lemma": "invullen",
    "english": "to fill in",
    "present": {
      "ik": "vul in",
      "wij": "vullen in",
      "hij": "vult in"
    },
    "past": {
      "singular": "vulde in",
      "plural": "vulden in"
    },
    "perfect": "heb ingevuld",
    "type": "separable",
    "note": "Invullen splits as vul ... in; with te it becomes in te vullen."
  },
  {
    "lemma": "aanvragen",
    "english": "to apply for",
    "present": {
      "ik": "vraag aan",
      "wij": "vragen aan",
      "hij": "vraagt aan"
    },
    "past": {
      "singular": "vroeg aan",
      "plural": "vroegen aan"
    },
    "perfect": "heb aangevraagd",
    "type": "separable",
    "note": "Aanvragen has irregular finite past vroeg aan, but its participle is aangevraagd."
  },
  {
    "lemma": "opruimen",
    "english": "to tidy up",
    "present": {
      "ik": "ruim op",
      "wij": "ruimen op",
      "hij": "ruimt op"
    },
    "past": {
      "singular": "ruimde op",
      "plural": "ruimden op"
    },
    "perfect": "heb opgeruimd",
    "type": "separable",
    "note": "Opruimen means putting things in order. Schoonmaken means cleaning away dirt."
  },
  {
    "lemma": "afmaken",
    "english": "to finish",
    "present": {
      "ik": "maak af",
      "wij": "maken af",
      "hij": "maakt af"
    },
    "past": {
      "singular": "maakte af",
      "plural": "maakten af"
    },
    "perfect": "heb afgemaakt",
    "type": "separable",
    "note": "Afmaken splits as maak ... af. The perfect places ge- between af and maakt."
  },
  {
    "lemma": "inloggen",
    "english": "to sign in",
    "present": {
      "ik": "log in",
      "wij": "loggen in",
      "hij": "logt in"
    },
    "past": {
      "singular": "logde in",
      "plural": "logden in"
    },
    "perfect": "heb ingelogd",
    "type": "separable",
    "note": "Inloggen is separable. The stem log takes -de in the past and -d in ingelogd."
  },
  {
    "lemma": "aankomen",
    "english": "to arrive",
    "present": {
      "ik": "kom aan",
      "wij": "komen aan",
      "hij": "komt aan"
    },
    "past": {
      "singular": "kwam aan",
      "plural": "kwamen aan"
    },
    "perfect": "ben aangekomen",
    "type": "separable",
    "note": "Aankomen uses zijn for arrival. Its participle is aangekomen, not aangekoomd."
  },
  {
    "lemma": "meenemen",
    "english": "to take along",
    "present": {
      "ik": "neem mee",
      "wij": "nemen mee",
      "hij": "neemt mee"
    },
    "past": {
      "singular": "nam mee",
      "plural": "namen mee"
    },
    "perfect": "heb meegenomen",
    "type": "separable",
    "note": "Meenemen has irregular nam and meegenomen. Mee stays separate from the finite main verb."
  },
  {
    "lemma": "slapen",
    "english": "to sleep",
    "present": {
      "ik": "slaap",
      "hij": "slaapt",
      "wij": "slapen"
    },
    "past": {
      "singular": "sliep",
      "plural": "sliepen"
    },
    "perfect": "geslapen",
    "type": "irregular"
  },
  {
    "lemma": "opstaan",
    "english": "to get up",
    "present": {
      "ik": "sta op",
      "hij": "staat op",
      "wij": "staan op"
    },
    "past": {
      "singular": "stond op",
      "plural": "stonden op"
    },
    "perfect": "opgestaan",
    "type": "separable"
  },
  {
    "lemma": "spreken",
    "english": "to speak",
    "present": {
      "ik": "spreek",
      "hij": "spreekt",
      "wij": "spreken"
    },
    "past": {
      "singular": "sprak",
      "plural": "spraken"
    },
    "perfect": "gesproken",
    "type": "irregular"
  },
  {
    "lemma": "afspreken",
    "english": "to arrange to meet",
    "present": {
      "ik": "spreek af",
      "hij": "spreekt af",
      "wij": "spreken af"
    },
    "past": {
      "singular": "sprak af",
      "plural": "spraken af"
    },
    "perfect": "afgesproken",
    "type": "separable"
  },
  {
    "lemma": "kijken",
    "english": "to look or watch",
    "present": {
      "ik": "kijk",
      "hij": "kijkt",
      "wij": "kijken"
    },
    "past": {
      "singular": "keek",
      "plural": "keken"
    },
    "perfect": "gekeken",
    "type": "irregular"
  },
  {
    "lemma": "horen",
    "english": "to hear",
    "present": {
      "ik": "hoor",
      "hij": "hoort",
      "wij": "horen"
    },
    "past": {
      "singular": "hoorde",
      "plural": "hoorden"
    },
    "perfect": "gehoord",
    "type": "regular"
  },
  {
    "lemma": "voelen",
    "english": "to feel",
    "present": {
      "ik": "voel",
      "hij": "voelt",
      "wij": "voelen"
    },
    "past": {
      "singular": "voelde",
      "plural": "voelden"
    },
    "perfect": "gevoeld",
    "type": "regular"
  },
  {
    "lemma": "ruiken",
    "english": "to smell",
    "present": {
      "ik": "ruik",
      "hij": "ruikt",
      "wij": "ruiken"
    },
    "past": {
      "singular": "rook",
      "plural": "roken"
    },
    "perfect": "geroken",
    "type": "irregular"
  },
  {
    "lemma": "ontdekken",
    "english": "to discover",
    "present": {
      "ik": "ontdek",
      "hij": "ontdekt",
      "wij": "ontdekken"
    },
    "past": {
      "singular": "ontdekte",
      "plural": "ontdekten"
    },
    "perfect": "ontdekt",
    "type": "regular"
  },
  {
    "lemma": "vergaderen",
    "english": "to have a meeting",
    "present": {
      "ik": "vergader",
      "hij": "vergadert",
      "wij": "vergaderen"
    },
    "past": {
      "singular": "vergaderde",
      "plural": "vergaderden"
    },
    "perfect": "vergaderd",
    "type": "regular"
  },
  {
    "lemma": "repareren",
    "english": "to repair",
    "present": {
      "ik": "repareer",
      "hij": "repareert",
      "wij": "repareren"
    },
    "past": {
      "singular": "repareerde",
      "plural": "repareerden"
    },
    "perfect": "gerepareerd",
    "type": "regular"
  },
  {
    "lemma": "schilderen",
    "english": "to paint",
    "present": {
      "ik": "schilder",
      "hij": "schildert",
      "wij": "schilderen"
    },
    "past": {
      "singular": "schilderde",
      "plural": "schilderden"
    },
    "perfect": "geschilderd",
    "type": "regular"
  },
  {
    "lemma": "vallen",
    "english": "to fall",
    "present": {
      "ik": "val",
      "hij": "valt",
      "wij": "vallen"
    },
    "past": {
      "singular": "viel",
      "plural": "vielen"
    },
    "perfect": "gevallen",
    "type": "irregular"
  },
  {
    "lemma": "opvallen",
    "english": "to stand out",
    "present": {
      "ik": "val op",
      "hij": "valt op",
      "wij": "vallen op"
    },
    "past": {
      "singular": "viel op",
      "plural": "vielen op"
    },
    "perfect": "opgevallen",
    "type": "separable"
  },
  {
    "lemma": "onthouden",
    "english": "to remember",
    "present": {
      "ik": "onthoud",
      "hij": "onthoudt",
      "wij": "onthouden"
    },
    "past": {
      "singular": "onthield",
      "plural": "onthielden"
    },
    "perfect": "onthouden",
    "type": "irregular"
  },
  {
    "lemma": "ontmoeten",
    "english": "to meet",
    "present": {
      "ik": "ontmoet",
      "hij": "ontmoet",
      "wij": "ontmoeten"
    },
    "past": {
      "singular": "ontmoette",
      "plural": "ontmoetten"
    },
    "perfect": "ontmoet",
    "type": "regular"
  },
  {
    "lemma": "laten",
    "english": "to let or allow",
    "present": {
      "ik": "laat",
      "hij": "laat",
      "wij": "laten"
    },
    "past": {
      "singular": "liet",
      "plural": "lieten"
    },
    "perfect": "gelaten",
    "type": "irregular"
  },
  {
    "lemma": "maken",
    "english": "to make",
    "present": {
      "ik": "maak",
      "hij": "maakt",
      "wij": "maken"
    },
    "past": {
      "singular": "maakte",
      "plural": "maakten"
    },
    "perfect": "gemaakt",
    "type": "regular"
  },
  {
    "lemma": "bewegen",
    "english": "to move",
    "present": {
      "ik": "beweeg",
      "hij": "beweegt",
      "wij": "bewegen"
    },
    "past": {
      "singular": "bewoog",
      "plural": "bewogen"
    },
    "perfect": "bewogen",
    "type": "irregular"
  },
  {
    "lemma": "gebruiken",
    "english": "to use",
    "present": {
      "ik": "gebruik",
      "hij": "gebruikt",
      "wij": "gebruiken"
    },
    "past": {
      "singular": "gebruikte",
      "plural": "gebruikten"
    },
    "perfect": "gebruikt",
    "type": "regular"
  },
  {
    "lemma": "vertellen",
    "english": "to tell",
    "present": {
      "ik": "vertel",
      "hij": "vertelt",
      "wij": "vertellen"
    },
    "past": {
      "singular": "vertelde",
      "plural": "vertelden"
    },
    "perfect": "verteld",
    "type": "regular"
  },
  {
    "lemma": "uitleggen",
    "english": "to explain",
    "present": {
      "ik": "leg uit",
      "hij": "legt uit",
      "wij": "leggen uit"
    },
    "past": {
      "singular": "legde uit",
      "plural": "legden uit"
    },
    "perfect": "uitgelegd",
    "type": "separable"
  },
  {
    "lemma": "beantwoorden",
    "english": "to answer a question",
    "present": {
      "ik": "beantwoord",
      "hij": "beantwoordt",
      "wij": "beantwoorden"
    },
    "past": {
      "singular": "beantwoordde",
      "plural": "beantwoordden"
    },
    "perfect": "beantwoord",
    "type": "regular"
  },
  {
    "lemma": "antwoorden",
    "english": "to answer",
    "present": {
      "ik": "antwoord",
      "hij": "antwoordt",
      "wij": "antwoorden"
    },
    "past": {
      "singular": "antwoordde",
      "plural": "antwoordden"
    },
    "perfect": "geantwoord",
    "type": "regular"
  },
  {
    "lemma": "studeren",
    "english": "to study",
    "present": {
      "ik": "studeer",
      "hij": "studeert",
      "wij": "studeren"
    },
    "past": {
      "singular": "studeerde",
      "plural": "studeerden"
    },
    "perfect": "gestudeerd",
    "type": "regular"
  },
  {
    "lemma": "oefenen",
    "english": "to practise",
    "present": {
      "ik": "oefen",
      "hij": "oefent",
      "wij": "oefenen"
    },
    "past": {
      "singular": "oefende",
      "plural": "oefenden"
    },
    "perfect": "geoefend",
    "type": "regular"
  },
  {
    "lemma": "herhalen",
    "english": "to repeat",
    "present": {
      "ik": "herhaal",
      "hij": "herhaalt",
      "wij": "herhalen"
    },
    "past": {
      "singular": "herhaalde",
      "plural": "herhaalden"
    },
    "perfect": "herhaald",
    "type": "regular"
  },
  {
    "lemma": "verbeteren",
    "english": "to improve or correct",
    "present": {
      "ik": "verbeter",
      "hij": "verbetert",
      "wij": "verbeteren"
    },
    "past": {
      "singular": "verbeterde",
      "plural": "verbeterden"
    },
    "perfect": "verbeterd",
    "type": "regular"
  },
  {
    "lemma": "controleren",
    "english": "to check",
    "present": {
      "ik": "controleer",
      "hij": "controleert",
      "wij": "controleren"
    },
    "past": {
      "singular": "controleerde",
      "plural": "controleerden"
    },
    "perfect": "gecontroleerd",
    "type": "regular"
  },
  {
    "lemma": "bestellen",
    "english": "to order",
    "present": {
      "ik": "bestel",
      "hij": "bestelt",
      "wij": "bestellen"
    },
    "past": {
      "singular": "bestelde",
      "plural": "bestelden"
    },
    "perfect": "besteld",
    "type": "regular"
  },
  {
    "lemma": "bezorgen",
    "english": "to deliver",
    "present": {
      "ik": "bezorg",
      "hij": "bezorgt",
      "wij": "bezorgen"
    },
    "past": {
      "singular": "bezorgde",
      "plural": "bezorgden"
    },
    "perfect": "bezorgd",
    "type": "regular"
  },
  {
    "lemma": "leveren",
    "english": "to deliver or supply",
    "present": {
      "ik": "lever",
      "hij": "levert",
      "wij": "leveren"
    },
    "past": {
      "singular": "leverde",
      "plural": "leverden"
    },
    "perfect": "geleverd",
    "type": "regular"
  },
  {
    "lemma": "ontvangen",
    "english": "to receive",
    "present": {
      "ik": "ontvang",
      "hij": "ontvangt",
      "wij": "ontvangen"
    },
    "past": {
      "singular": "ontving",
      "plural": "ontvingen"
    },
    "perfect": "ontvangen",
    "type": "irregular"
  },
  {
    "lemma": "sturen",
    "english": "to send",
    "present": {
      "ik": "stuur",
      "hij": "stuurt",
      "wij": "sturen"
    },
    "past": {
      "singular": "stuurde",
      "plural": "stuurden"
    },
    "perfect": "gestuurd",
    "type": "regular"
  },
  {
    "lemma": "mailen",
    "english": "to email",
    "present": {
      "ik": "mail",
      "hij": "mailt",
      "wij": "mailen"
    },
    "past": {
      "singular": "mailde",
      "plural": "mailden"
    },
    "perfect": "gemaild",
    "type": "regular"
  },
  {
    "lemma": "printen",
    "english": "to print",
    "present": {
      "ik": "print",
      "hij": "print",
      "wij": "printen"
    },
    "past": {
      "singular": "printte",
      "plural": "printten"
    },
    "perfect": "geprint",
    "type": "regular"
  },
  {
    "lemma": "opslaan",
    "english": "to save a file",
    "present": {
      "ik": "sla op",
      "hij": "slaat op",
      "wij": "slaan op"
    },
    "past": {
      "singular": "sloeg op",
      "plural": "sloegen op"
    },
    "perfect": "opgeslagen",
    "type": "separable"
  },
  {
    "lemma": "verwijderen",
    "english": "to remove or delete",
    "present": {
      "ik": "verwijder",
      "hij": "verwijdert",
      "wij": "verwijderen"
    },
    "past": {
      "singular": "verwijderde",
      "plural": "verwijderden"
    },
    "perfect": "verwijderd",
    "type": "regular"
  },
  {
    "lemma": "downloaden",
    "english": "to download",
    "present": {
      "ik": "download",
      "hij": "downloadt",
      "wij": "downloaden"
    },
    "past": {
      "singular": "downloadde",
      "plural": "downloadden"
    },
    "perfect": "gedownload",
    "type": "regular"
  },
  {
    "lemma": "uploaden",
    "english": "to upload",
    "present": {
      "ik": "upload",
      "hij": "uploadt",
      "wij": "uploaden"
    },
    "past": {
      "singular": "uploadde",
      "plural": "uploadden"
    },
    "perfect": "geüpload",
    "type": "regular"
  },
  {
    "lemma": "installeren",
    "english": "to install",
    "present": {
      "ik": "installeer",
      "hij": "installeert",
      "wij": "installeren"
    },
    "past": {
      "singular": "installeerde",
      "plural": "installeerden"
    },
    "perfect": "geïnstalleerd",
    "type": "regular"
  },
  {
    "lemma": "configureren",
    "english": "to configure",
    "present": {
      "ik": "configureer",
      "hij": "configureert",
      "wij": "configureren"
    },
    "past": {
      "singular": "configureerde",
      "plural": "configureerden"
    },
    "perfect": "geconfigureerd",
    "type": "regular"
  },
  {
    "lemma": "testen",
    "english": "to test",
    "present": {
      "ik": "test",
      "hij": "test",
      "wij": "testen"
    },
    "past": {
      "singular": "testte",
      "plural": "testten"
    },
    "perfect": "getest",
    "type": "regular"
  },
  {
    "lemma": "herstarten",
    "english": "to restart",
    "present": {
      "ik": "herstart",
      "hij": "herstart",
      "wij": "herstarten"
    },
    "past": {
      "singular": "herstartte",
      "plural": "herstartten"
    },
    "perfect": "herstart",
    "type": "regular"
  },
  {
    "lemma": "opstarten",
    "english": "to boot up",
    "present": {
      "ik": "start op",
      "hij": "start op",
      "wij": "starten op"
    },
    "past": {
      "singular": "startte op",
      "plural": "startten op"
    },
    "perfect": "opgestart",
    "type": "separable"
  },
  {
    "lemma": "uitzetten",
    "english": "to turn off",
    "present": {
      "ik": "zet uit",
      "hij": "zet uit",
      "wij": "zetten uit"
    },
    "past": {
      "singular": "zette uit",
      "plural": "zetten uit"
    },
    "perfect": "uitgezet",
    "type": "separable"
  },
  {
    "lemma": "aanzetten",
    "english": "to turn on",
    "present": {
      "ik": "zet aan",
      "hij": "zet aan",
      "wij": "zetten aan"
    },
    "past": {
      "singular": "zette aan",
      "plural": "zetten aan"
    },
    "perfect": "aangezet",
    "type": "separable"
  },
  {
    "lemma": "aanmelden",
    "english": "to sign in or register oneself",
    "present": {
      "ik": "meld me aan",
      "hij": "meldt zich aan",
      "wij": "melden ons aan"
    },
    "past": {
      "singular": "meldde me aan",
      "plural": "meldden ons aan",
      "hij": "meldde zich aan"
    },
    "perfect": "aangemeld",
    "type": "separable",
    "note": "Reflexive use: ik meld me aan; hij meldt zich aan; wij melden ons aan. Simple past: ik meldde me aan, hij meldde zich aan, wij meldden ons aan."
  },
  {
    "lemma": "afmelden",
    "english": "to sign out or cancel one's registration",
    "present": {
      "ik": "meld me af",
      "hij": "meldt zich af",
      "wij": "melden ons af"
    },
    "past": {
      "singular": "meldde me af",
      "plural": "meldden ons af",
      "hij": "meldde zich af"
    },
    "perfect": "afgemeld",
    "type": "separable",
    "note": "Reflexive use: ik meld me af; hij meldt zich af; wij melden ons af. Simple past: ik meldde me af, hij meldde zich af, wij meldden ons af."
  },
  {
    "lemma": "uitloggen",
    "english": "to log out",
    "present": {
      "ik": "log uit",
      "hij": "logt uit",
      "wij": "loggen uit"
    },
    "past": {
      "singular": "logde uit",
      "plural": "logden uit"
    },
    "perfect": "uitgelogd",
    "type": "separable"
  },
  {
    "lemma": "verbinden",
    "english": "to connect",
    "present": {
      "ik": "verbind",
      "hij": "verbindt",
      "wij": "verbinden"
    },
    "past": {
      "singular": "verbond",
      "plural": "verbonden"
    },
    "perfect": "verbonden",
    "type": "irregular"
  },
  {
    "lemma": "verbreken",
    "english": "to break or disconnect",
    "present": {
      "ik": "verbreek",
      "hij": "verbreekt",
      "wij": "verbreken"
    },
    "past": {
      "singular": "verbrak",
      "plural": "verbraken"
    },
    "perfect": "verbroken",
    "type": "irregular"
  },
  {
    "lemma": "herstellen",
    "english": "to restore",
    "present": {
      "ik": "herstel",
      "hij": "herstelt",
      "wij": "herstellen"
    },
    "past": {
      "singular": "herstelde",
      "plural": "herstelden"
    },
    "perfect": "hersteld",
    "type": "regular"
  },
  {
    "lemma": "oplossen",
    "english": "to solve",
    "present": {
      "ik": "los op",
      "hij": "lost op",
      "wij": "lossen op"
    },
    "past": {
      "singular": "loste op",
      "plural": "losten op"
    },
    "perfect": "opgelost",
    "type": "separable"
  },
  {
    "lemma": "vastlopen",
    "english": "to freeze or get stuck",
    "present": {
      "ik": "loop vast",
      "hij": "loopt vast",
      "wij": "lopen vast"
    },
    "past": {
      "singular": "liep vast",
      "plural": "liepen vast"
    },
    "perfect": "vastgelopen",
    "type": "separable"
  },
  {
    "lemma": "uitvallen",
    "english": "to fail or drop out",
    "present": {
      "ik": "val uit",
      "hij": "valt uit",
      "wij": "vallen uit"
    },
    "past": {
      "singular": "viel uit",
      "plural": "vielen uit"
    },
    "perfect": "uitgevallen",
    "type": "separable"
  },
  {
    "lemma": "terugzetten",
    "english": "to restore or put back",
    "present": {
      "ik": "zet terug",
      "hij": "zet terug",
      "wij": "zetten terug"
    },
    "past": {
      "singular": "zette terug",
      "plural": "zetten terug"
    },
    "perfect": "teruggezet",
    "type": "separable"
  },
  {
    "lemma": "bijwerken",
    "english": "to update",
    "present": {
      "ik": "werk bij",
      "hij": "werkt bij",
      "wij": "werken bij"
    },
    "past": {
      "singular": "werkte bij",
      "plural": "werkten bij"
    },
    "perfect": "bijgewerkt",
    "type": "separable"
  },
  {
    "lemma": "uitvoeren",
    "english": "to carry out",
    "present": {
      "ik": "voer uit",
      "hij": "voert uit",
      "wij": "voeren uit"
    },
    "past": {
      "singular": "voerde uit",
      "plural": "voerden uit"
    },
    "perfect": "uitgevoerd",
    "type": "separable"
  },
  {
    "lemma": "toestaan",
    "english": "to allow",
    "present": {
      "ik": "sta toe",
      "hij": "staat toe",
      "wij": "staan toe"
    },
    "past": {
      "singular": "stond toe",
      "plural": "stonden toe"
    },
    "perfect": "toegestaan",
    "type": "separable"
  },
  {
    "lemma": "weigeren",
    "english": "to refuse",
    "present": {
      "ik": "weiger",
      "hij": "weigert",
      "wij": "weigeren"
    },
    "past": {
      "singular": "weigerde",
      "plural": "weigerden"
    },
    "perfect": "geweigerd",
    "type": "regular"
  },
  {
    "lemma": "bevestigen",
    "english": "to confirm",
    "present": {
      "ik": "bevestig",
      "hij": "bevestigt",
      "wij": "bevestigen"
    },
    "past": {
      "singular": "bevestigde",
      "plural": "bevestigden"
    },
    "perfect": "bevestigd",
    "type": "regular"
  },
  {
    "lemma": "wijzigen",
    "english": "to change",
    "present": {
      "ik": "wijzig",
      "hij": "wijzigt",
      "wij": "wijzigen"
    },
    "past": {
      "singular": "wijzigde",
      "plural": "wijzigden"
    },
    "perfect": "gewijzigd",
    "type": "regular"
  },
  {
    "lemma": "aanpassen",
    "english": "to adjust",
    "present": {
      "ik": "pas aan",
      "hij": "past aan",
      "wij": "passen aan"
    },
    "past": {
      "singular": "paste aan",
      "plural": "pasten aan"
    },
    "perfect": "aangepast",
    "type": "separable"
  },
  {
    "lemma": "toevoegen",
    "english": "to add",
    "present": {
      "ik": "voeg toe",
      "hij": "voegt toe",
      "wij": "voegen toe"
    },
    "past": {
      "singular": "voegde toe",
      "plural": "voegden toe"
    },
    "perfect": "toegevoegd",
    "type": "separable"
  },
  {
    "lemma": "afdrukken",
    "english": "to print out",
    "present": {
      "ik": "druk af",
      "hij": "drukt af",
      "wij": "drukken af"
    },
    "past": {
      "singular": "drukte af",
      "plural": "drukten af"
    },
    "perfect": "afgedrukt",
    "type": "separable"
  },
  {
    "lemma": "aansluiten",
    "english": "to connect a device",
    "present": {
      "ik": "sluit aan",
      "hij": "sluit aan",
      "wij": "sluiten aan"
    },
    "past": {
      "singular": "sloot aan",
      "plural": "sloten aan"
    },
    "perfect": "aangesloten",
    "type": "separable"
  },
  {
    "lemma": "loskoppelen",
    "english": "to disconnect",
    "present": {
      "ik": "koppel los",
      "hij": "koppelt los",
      "wij": "koppelen los"
    },
    "past": {
      "singular": "koppelde los",
      "plural": "koppelden los"
    },
    "perfect": "losgekoppeld",
    "type": "separable"
  },
  {
    "lemma": "nakijken",
    "english": "to check over",
    "present": {
      "ik": "kijk na",
      "hij": "kijkt na",
      "wij": "kijken na"
    },
    "past": {
      "singular": "keek na",
      "plural": "keken na"
    },
    "perfect": "nagekeken",
    "type": "separable"
  },
  {
    "lemma": "overschrijven",
    "english": "to overwrite",
    "present": {
      "ik": "schrijf over",
      "hij": "schrijft over",
      "wij": "schrijven over"
    },
    "past": {
      "singular": "schreef over",
      "plural": "schreven over"
    },
    "perfect": "overgeschreven",
    "type": "separable"
  },
  {
    "lemma": "afsluiten",
    "english": "to close or shut down",
    "present": {
      "ik": "sluit af",
      "hij": "sluit af",
      "wij": "sluiten af"
    },
    "past": {
      "singular": "sloot af",
      "plural": "sloten af"
    },
    "perfect": "afgesloten",
    "type": "separable"
  },
  {
    "lemma": "invoeren",
    "english": "to enter data",
    "present": {
      "ik": "voer in",
      "hij": "voert in",
      "wij": "voeren in"
    },
    "past": {
      "singular": "voerde in",
      "plural": "voerden in"
    },
    "perfect": "ingevoerd",
    "type": "separable"
  },
  {
    "lemma": "opzoeken",
    "english": "to look up",
    "present": {
      "ik": "zoek op",
      "hij": "zoekt op",
      "wij": "zoeken op"
    },
    "past": {
      "singular": "zocht op",
      "plural": "zochten op"
    },
    "perfect": "opgezocht",
    "type": "separable"
  },
  {
    "lemma": "vergelijken",
    "english": "to compare",
    "present": {
      "ik": "vergelijk",
      "hij": "vergelijkt",
      "wij": "vergelijken"
    },
    "past": {
      "singular": "vergeleek",
      "plural": "vergeleken"
    },
    "perfect": "vergeleken",
    "type": "irregular"
  },
  {
    "lemma": "bespreken",
    "english": "to discuss",
    "present": {
      "ik": "bespreek",
      "hij": "bespreekt",
      "wij": "bespreken"
    },
    "past": {
      "singular": "besprak",
      "plural": "bespraken"
    },
    "perfect": "besproken",
    "type": "irregular"
  },
  {
    "lemma": "beslissen",
    "english": "to decide",
    "present": {
      "ik": "beslis",
      "hij": "beslist",
      "wij": "beslissen"
    },
    "past": {
      "singular": "besliste",
      "plural": "beslisten"
    },
    "perfect": "beslist",
    "type": "regular"
  },
  {
    "lemma": "wensen",
    "english": "to wish",
    "present": {
      "ik": "wens",
      "hij": "wenst",
      "wij": "wensen"
    },
    "past": {
      "singular": "wenste",
      "plural": "wensten"
    },
    "perfect": "gewenst",
    "type": "regular"
  },
  {
    "lemma": "hopen",
    "english": "to hope",
    "present": {
      "ik": "hoop",
      "hij": "hoopt",
      "wij": "hopen"
    },
    "past": {
      "singular": "hoopte",
      "plural": "hoopten"
    },
    "perfect": "gehoopt",
    "type": "regular"
  },
  {
    "lemma": "durven",
    "english": "to dare",
    "present": {
      "ik": "durf",
      "hij": "durft",
      "wij": "durven"
    },
    "past": {
      "singular": "durfde",
      "plural": "durfden"
    },
    "perfect": "gedurfd",
    "type": "regular"
  }
];
