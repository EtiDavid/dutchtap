/** Explicit, reviewed simple-past forms (not generated from weak-verb heuristics). */
export type PastVerb = { lemma: string; english: string; present:{ik:string;hij:string;wij:string}; past:{singular:string;plural:string}; perfect?:string;type:string; note?:string };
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
  }
];
