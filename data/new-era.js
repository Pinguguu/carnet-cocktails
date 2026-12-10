// IBA — « New Era Drinks » (nouvelle ère)
export default [
  {
    id: "barracuda", name: "Barracuda", base: ["rhum", "vin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f2c46a", bubbles: true, garnish: ["lime-wheel"], taste: ["fruite", "petillant", "sucre"], year: 1960, origin: "Italie",
    ing: [[45, "ml", "Rhum ambré"], [15, "ml", "Galliano"], [60, "ml", "Jus d'ananas"], [1, "trait", "Jus de citron vert frais"], [null, "complément", "Prosecco"]],
    steps: "Secouer tous les ingrédients sauf le prosecco avec des glaçons.\nFiltrer dans le verre et compléter de prosecco.",
    history: "Classique italien de la seconde moitié du XXe siècle, il réunit le rhum, la vanille du Galliano et les bulles du prosecco. Il est entré dans la liste IBA avec les « New Era Drinks »."
  },
  {
    id: "bees-knees", name: "Bee's Knees", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f0d48a", garnish: ["lemon-twist"], taste: ["acide", "sucre"], year: 1920, origin: "Paris, France",
    ing: [[52.5, "ml", "Gin"], [22.5, "ml", "Sirop de miel (2 doses de miel pour 1 d'eau)"], [22.5, "ml", "Jus de citron frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie et exprimer un zeste de citron.",
    history: "« The bee's knees » voulait dire « le top du top » dans l'argot des années 1920. Souvent attribué à Frank Meier du Ritz de Paris, il permettait aussi de masquer le goût du gin de contrebande pendant la Prohibition."
  },
  {
    id: "bramble", name: "Bramble", base: ["gin"], glass: "rocks", method: "build", ice: "crushed",
    color: "#7a2050", color2: "#e8e0c4", garnish: ["berries", "lemon-slice"], taste: ["fruite", "acide"], year: 1984, origin: "Londres, Angleterre",
    ing: [[50, "ml", "Gin"], [25, "ml", "Jus de citron frais"], [12.5, "ml", "Sirop de sucre"], [15, "ml", "Crème de mûre"]],
    steps: "Verser le gin, le citron et le sirop sur de la glace pilée et remuer.\nCouronner de glace pilée.\nFaire couler la crème de mûre en filet sur le dessus et garnir de mûres et de citron.",
    history: "Créé en 1984 par Dick Bradsell au Fred's Club de Londres. Il voulait un cocktail typiquement britannique, inspiré de ses souvenirs d'enfance de cueillette de mûres dans les ronces (« brambles ») de l'île de Wight."
  },
  {
    id: "canchanchara", name: "Canchánchara", base: ["rhum"], glass: "rocks", method: "build", ice: "cubes",
    color: "#e8d59a", garnish: ["lime-wedge"], taste: ["acide", "sucre"], year: 1868, origin: "Trinidad, Cuba",
    ing: [[60, "ml", "Aguardiente cubain (ou rhum blanc)"], [15, "ml", "Miel"], [15, "ml", "Jus de citron vert frais"], [50, "ml", "Eau"]],
    steps: "Mélanger le miel avec le citron vert et l'eau au fond du verre.\nAjouter l'aguardiente et des glaçons, puis remuer.",
    history: "On dit que c'était la boisson des « mambises », les combattants de l'indépendance cubaine pendant la guerre de Dix Ans (1868). On la sert toujours dans des gobelets en terre cuite à Trinidad, à Cuba."
  },
  {
    id: "dark-n-stormy", name: "Dark 'n' Stormy", base: ["rhum"], glass: "highball", method: "build", ice: "cubes",
    color: "#3a1a0a", color2: "#d8b878", bubbles: true, garnish: ["lime-wedge"], taste: ["epice", "petillant"], year: 1920, origin: "Bermudes",
    ing: [[60, "ml", "Rhum ambré (Gosling's)"], [100, "ml", "Ginger beer"]],
    steps: "Remplir un verre highball de glaçons et verser le ginger beer.\nFaire flotter le rhum sur le dessus pour créer le « nuage d'orage ».\nGarnir d'un quartier de citron vert.",
    history: "Né aux Bermudes après la Première Guerre mondiale, quand les marins de la Royal Navy ont mélangé leur ginger beer au rhum de la famille Gosling. Le nom est une marque déposée par Gosling's."
  },
  {
    id: "espresso-martini", name: "Espresso Martini", base: ["vodka", "liqueur"], glass: "martini", method: "shake", ice: "none",
    color: "#24140c", foam: true, foamColor: "#c8a27a", garnish: ["coffee-beans"], taste: ["amer", "sucre", "cremeux"], year: 1983, origin: "Londres, Angleterre",
    ing: [[50, "ml", "Vodka"], [30, "ml", "Liqueur de café"], [30, "ml", "Espresso fraîchement coulé"], [10, "ml", "Sirop de sucre (facultatif)"]],
    steps: "Secouer très énergiquement tous les ingrédients avec des glaçons pour obtenir une belle mousse.\nFiltrer dans un verre à martini.\nGarnir de trois grains de café.",
    history: "Dick Bradsell l'a créé au début des années 1980 à Londres pour une cliente qui voulait un cocktail pour « la réveiller et l'achever dans la foulée ». Il s'appelait d'abord « Vodka Espresso »."
  },
  {
    id: "fernandito", name: "Fernandito", base: ["liqueur"], glass: "highball", method: "build", ice: "cubes",
    color: "#2a120c", bubbles: true, foam: true, foamColor: "#b58a6a", foamDepth: 7, garnish: [], taste: ["amer", "petillant"], year: 1980, origin: "Córdoba, Argentine",
    ing: [[50, "ml", "Fernet-Branca"], [null, "complément", "Cola"]],
    steps: "Verser le Fernet sur des glaçons.\nCompléter de cola en inclinant le verre pour limiter la mousse.",
    history: "Le « Fernet con coca » est la boisson nationale officieuse de l'Argentine, et surtout de Córdoba. Les immigrés italiens y avaient apporté le Fernet. Il s'en boit des millions de litres chaque année."
  },
  {
    id: "french-martini", name: "French Martini", base: ["vodka"], glass: "martini", method: "shake", ice: "none",
    color: "#d8506a", foam: true, foamColor: "#f2b4bf", garnish: ["lemon-twist"], taste: ["fruite", "sucre"], year: 1988, origin: "New York, États-Unis",
    ing: [[45, "ml", "Vodka"], [15, "ml", "Liqueur de framboise (Chambord)"], [15, "ml", "Jus d'ananas"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans un verre à martini et exprimer un zeste de citron.",
    history: "Né à la fin des années 1980 dans les restaurants new-yorkais de Keith McNally. Le jus d'ananas secoué lui donne sa mousse veloutée, et la liqueur de framboise française lui a donné son nom."
  },
  {
    id: "illegal", name: "Illegal", base: ["mezcal", "rhum"], glass: "coupe", method: "shake", ice: "none",
    color: "#e8e6b8", foam: true, garnish: [], taste: ["acide", "epice", "fort"], year: 2010, origin: "États-Unis",
    ing: [[30, "ml", "Mezcal espadín"], [15, "ml", "Rhum blanc jamaïcain overproof"], [15, "ml", "Falernum"], [22.5, "ml", "Jus de citron vert frais"], [1, "cuil. bar", "Liqueur de marasquin"], [3, "goutte", "Blanc d'œuf (facultatif)"]],
    steps: "Secouer tous les ingrédients avec des glaçons (d'abord sans glace s'il y a du blanc d'œuf).\nFiltrer dans une coupe refroidie.",
    history: "Cocktail moderne des années 2010. Son nom rappelle l'époque où le mezcal se distillait clandestinement au Mexique. Il marie la fumée de l'agave aux épices du falernum, une liqueur des Barbades."
  },
  {
    id: "lemon-drop-martini", name: "Lemon Drop Martini", base: ["vodka"], glass: "martini", method: "shake", ice: "none",
    color: "#f4e88a", garnish: ["sugar-rim", "lemon-slice"], taste: ["acide", "sucre"], year: 1970, origin: "San Francisco, États-Unis",
    ing: [[25, "ml", "Vodka citron"], [20, "ml", "Triple sec"], [15, "ml", "Jus de citron frais"]],
    steps: "Givrer le bord du verre de sucre.\nSecouer tous les ingrédients avec des glaçons.\nFiltrer dans le verre préparé.",
    history: "Attribué à Norman Jay Hobday, propriétaire du bar Henry Africa's à San Francisco dans les années 1970. Il évoque les bonbons au citron et fut l'un des premiers « martinis » sucrés."
  },
  {
    id: "naked-and-famous", name: "Naked and Famous", base: ["mezcal"], glass: "coupe", method: "shake", ice: "none",
    color: "#f2a24a", garnish: [], taste: ["amer", "acide", "herbace"], year: 2011, origin: "New York, États-Unis",
    ing: [[22.5, "ml", "Mezcal"], [22.5, "ml", "Chartreuse jaune"], [22.5, "ml", "Aperol"], [22.5, "ml", "Jus de citron vert frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Créé par Joaquín Simó au bar Death & Co de New York vers 2011. Il croise deux cocktails à parts égales, le Last Word et le Paper Plane, avec la fumée du mezcal."
  },
  {
    id: "new-york-sour", name: "New York Sour", base: ["whisky", "vin"], glass: "rocks", method: "shake", ice: "cubes",
    color: "#7a1428", color2: "#e8b86a", garnish: [], taste: ["acide", "fruite", "fort"], year: 1880, origin: "Chicago, États-Unis",
    ing: [[60, "ml", "Rye whiskey ou bourbon"], [22.5, "ml", "Jus de citron frais"], [15, "ml", "Sirop de sucre"], [3, "goutte", "Blanc d'œuf"], [30, "ml", "Vin rouge (en surface)"]],
    steps: "Secouer le whisky, le citron, le sirop et le blanc d'œuf avec des glaçons.\nFiltrer sur glace.\nFaire flotter délicatement le vin rouge sur le dessus à l'aide d'une cuillère.",
    history: "Né à Chicago dans les années 1880 sous le nom de « Continental Sour ». Le trait de vin rouge flottant, l'idée d'un barman local, lui donne son allure bicolore. Le nom de New York n'est venu que plus tard."
  },
  {
    id: "old-cuban", name: "Old Cuban", base: ["rhum", "vin"], glass: "coupe", method: "shake", ice: "none",
    color: "#e8e0b0", bubbles: true, garnish: ["mint"], taste: ["frais", "petillant", "herbace"], year: 2001, origin: "New York, États-Unis",
    ing: [[45, "ml", "Rhum ambré"], [22.5, "ml", "Jus de citron vert frais"], [30, "ml", "Sirop de sucre"], [6, "feuille", "Menthe fraîche"], [2, "trait", "Angostura bitters"], [60, "ml", "Champagne"]],
    steps: "Secouer le rhum, le citron vert, le sirop, la menthe et les bitters avec des glaçons.\nFiltrer finement dans une coupe et compléter de champagne.\nGarnir d'une feuille de menthe.",
    history: "Créé en 2001 par Audrey Saunders, figure du Pegu Club de New York. C'est le croisement d'un mojito et d'un French 75, plus élégant que les deux."
  },
  {
    id: "paloma", name: "Paloma", base: ["tequila"], glass: "highball", method: "build", ice: "cubes",
    color: "#f5c6b8", bubbles: true, garnish: ["salt-rim", "lime-wheel"], taste: ["acide", "frais", "petillant"], year: 1950, origin: "Mexique",
    ing: [[50, "ml", "Tequila"], [5, "ml", "Jus de citron vert frais"], [1, "pincée", "Sel"], [100, "ml", "Soda au pamplemousse rose"]],
    steps: "Givrer le bord du verre de sel (facultatif).\nVerser la tequila et le citron vert sur des glaçons avec une pincée de sel.\nCompléter de soda au pamplemousse.",
    history: "Au Mexique, on boit plus volontiers la Paloma (la « colombe ») que la Margarita. Ses origines sont floues, mais elle s'est répandue à partir des années 1950 avec l'arrivée des sodas au pamplemousse."
  },
  {
    id: "paper-plane", name: "Paper Plane", base: ["whisky"], glass: "coupe", method: "shake", ice: "none",
    color: "#f0943a", garnish: [], taste: ["amer", "acide", "fruite"], year: 2007, origin: "New York / Chicago, États-Unis",
    ing: [[30, "ml", "Bourbon"], [30, "ml", "Aperol"], [30, "ml", "Amaro Nonino"], [30, "ml", "Jus de citron frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Créé en 2007 par Sam Ross pour la carte du bar The Violet Hour de Chicago. Il l'a nommé d'après la chanson « Paper Planes » de M.I.A., qu'il écoutait en boucle cet été-là."
  },
  {
    id: "penicillin", name: "Penicillin", base: ["whisky"], glass: "rocks", method: "shake", ice: "big",
    color: "#e0b25a", garnish: ["ginger"], taste: ["epice", "acide", "fort"], year: 2005, origin: "New York, États-Unis",
    ing: [[60, "ml", "Blended scotch whisky"], [22.5, "ml", "Jus de citron frais"], [22.5, "ml", "Sirop miel-gingembre"], [7.5, "ml", "Scotch tourbé d'Islay (en surface)"]],
    steps: "Secouer le blended scotch, le citron et le sirop avec des glaçons.\nFiltrer sur un gros glaçon.\nFaire flotter le scotch d'Islay et garnir de gingembre confit.",
    history: "Inventé en 2005 par Sam Ross au bar Milk & Honey de New York. Le miel, le citron et le gingembre évoquent le remède contre le rhume, d'où son nom. C'est l'un des classiques modernes les plus copiés."
  },
  {
    id: "pisco-sour", name: "Pisco Sour", base: ["pisco"], glass: "coupe", method: "shake", ice: "none",
    color: "#ebe6c4", foam: true, garnish: [], taste: ["acide", "cremeux"], year: 1920, origin: "Lima, Pérou",
    ing: [[60, "ml", "Pisco"], [30, "ml", "Jus de citron vert frais"], [20, "ml", "Sirop de sucre"], [1, "pièce", "Blanc d'œuf"], [3, "goutte", "Angostura bitters (sur la mousse)"]],
    steps: "Secouer tous les ingrédients sans glace, puis avec glace.\nFiltrer dans une coupe.\nDéposer quelques gouttes d'Angostura sur la mousse.",
    history: "Mis au point dans les années 1920 par l'Américain Victor Morris dans son bar de Lima. Le Pérou et le Chili se disputent le pisco comme le cocktail, et chacun célèbre sa propre fête du Pisco Sour."
  },
  {
    id: "russian-spring-punch", name: "Russian Spring Punch", base: ["vodka", "vin"], glass: "highball", method: "shake", ice: "cubes",
    color: "#c2385a", bubbles: true, garnish: ["lemon-slice", "berries"], taste: ["fruite", "petillant", "acide"], year: 1980, origin: "Londres, Angleterre",
    ing: [[25, "ml", "Vodka"], [25, "ml", "Jus de citron frais"], [15, "ml", "Crème de cassis"], [10, "ml", "Sirop de sucre"], [null, "complément", "Champagne"]],
    steps: "Secouer la vodka, le citron, la crème de cassis et le sirop avec des glaçons.\nFiltrer dans un verre highball rempli de glaçons.\nCompléter de champagne et garnir de citron et de fruits rouges.",
    history: "Une autre création de Dick Bradsell dans le Londres des années 1980. Elle était pensée comme un punch à partager, rafraîchissant et pétillant."
  },
  {
    id: "south-side", name: "South Side", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#d8ecb8", garnish: ["mint"], taste: ["frais", "acide", "herbace"], year: 1920, origin: "Chicago / New York, États-Unis",
    ing: [[60, "ml", "Gin"], [30, "ml", "Jus de citron frais"], [15, "ml", "Sirop de sucre"], [2, "brin", "Menthe fraîche"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer finement dans une coupe et garnir d'une feuille de menthe.",
    history: "Deux légendes s'affrontent : le Southside Sportsmen's Club de Long Island, ou les gangs du South Side de Chicago qui masquaient leur gin de contrebande avec de la menthe. Il a fait la réputation du 21 Club de New York."
  },
  {
    id: "spicy-fifty", name: "Spicy Fifty", base: ["vodka"], glass: "coupe", method: "shake", ice: "none",
    color: "#ece6c4", garnish: ["chili"], taste: ["epice", "acide", "sucre"], year: 2005, origin: "Londres, Angleterre",
    ing: [[50, "ml", "Vodka vanille"], [15, "ml", "Sirop de fleur de sureau"], [15, "ml", "Jus de citron vert frais"], [10, "ml", "Sirop de miel"], [2, "tranche", "Piment rouge"]],
    steps: "Écraser légèrement le piment dans le shaker.\nAjouter les autres ingrédients et des glaçons, puis secouer.\nFiltrer finement dans une coupe et garnir d'un piment.",
    history: "Créé par Salvatore Calabrese au club Fifty de Londres dans les années 2000. La douceur de la vanille et du sureau y est réveillée par une pointe de piment."
  },
  {
    id: "spritz", name: "Spritz", base: ["vin", "liqueur"], glass: "wine", method: "build", ice: "cubes",
    color: "#f26b1d", bubbles: true, garnish: ["orange-slice"], taste: ["amer", "petillant", "frais"], year: 1950, origin: "Vénétie, Italie",
    ing: [[90, "ml", "Prosecco"], [60, "ml", "Aperol"], [null, "complément", "Eau gazeuse"]],
    steps: "Remplir un verre à vin de glaçons.\nVerser le prosecco, puis l'Aperol, et compléter d'un trait d'eau gazeuse.\nGarnir d'une tranche d'orange.",
    history: "Au XIXe siècle, les soldats autrichiens en Vénétie allongeaient le vin local d'eau gazeuse (« spritzen » signifie asperger). L'Aperol, né à Padoue en 1919, s'y est invité dans les années 1950."
  },
  {
    id: "suffering-bastard", name: "Suffering Bastard", base: ["cognac", "gin"], glass: "highball", method: "build", ice: "cubes",
    color: "#e2b265", bubbles: true, garnish: ["mint", "orange-slice"], taste: ["epice", "petillant", "fort"], year: 1942, origin: "Le Caire, Égypte",
    ing: [[30, "ml", "Cognac"], [30, "ml", "Gin"], [15, "ml", "Jus de citron vert frais"], [2, "trait", "Angostura bitters"], [null, "complément", "Ginger beer"]],
    steps: "Verser le cognac, le gin, le citron vert et les bitters sur des glaçons.\nCompléter de ginger beer et remuer.\nGarnir de menthe et d'une tranche d'orange.",
    history: "Créé en 1942 par Joe Scialom au Shepheard's Hotel du Caire, comme remède contre la gueule de bois des officiers britanniques pendant la Seconde Guerre mondiale. Ils en commandaient des litres jusque sur le front."
  },
  {
    id: "tipperary", name: "Tipperary", base: ["whisky"], glass: "coupe", method: "stir", ice: "none",
    color: "#b0562a", garnish: ["orange-twist"], taste: ["herbace", "fort", "sucre"], year: 1916, origin: "New York, États-Unis",
    ing: [[50, "ml", "Whiskey irlandais"], [25, "ml", "Vermouth rouge"], [15, "ml", "Chartreuse verte"], [2, "trait", "Angostura bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie et exprimer un zeste d'orange.",
    history: "Publié par Hugo Ensslin en 1916, en pleine Première Guerre mondiale. Son nom vient de la chanson « It's a Long Way to Tipperary », que chantaient les soldats britanniques."
  },
  {
    id: "tommys-margarita", name: "Tommy's Margarita", base: ["tequila"], glass: "rocks", method: "shake", ice: "cubes",
    color: "#e6e6b0", garnish: ["lime-wheel"], taste: ["acide", "frais"], year: 1990, origin: "San Francisco, États-Unis",
    ing: [[60, "ml", "Tequila 100 % agave"], [30, "ml", "Jus de citron vert frais"], [15, "ml", "Sirop d'agave"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer sur glace dans un verre old fashioned.",
    history: "Julio Bermejo l'a créée au début des années 1990 au restaurant familial Tommy's de San Francisco. En remplaçant le triple sec par du sirop d'agave, il met la tequila 100 % agave au premier plan."
  },
  {
    id: "trinidad-sour", name: "Trinidad Sour", base: ["liqueur", "whisky"], glass: "coupe", method: "shake", ice: "none",
    color: "#a6341f", garnish: [], taste: ["epice", "amer", "acide"], year: 2009, origin: "New York, États-Unis",
    ing: [[45, "ml", "Angostura bitters"], [30, "ml", "Sirop d'orgeat"], [22.5, "ml", "Jus de citron frais"], [15, "ml", "Rye whiskey"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Giuseppe González a créé ce cocktail vers 2009 au Clover Club de Brooklyn. Il ose une dose énorme d'Angostura, d'ordinaire versé au trait, qui devient ici l'ingrédient principal."
  },
  {
    id: "vento", name: "Ve.n.to", base: ["grappa"], glass: "rocks", method: "shake", ice: "cubes",
    color: "#f2e8b8", foam: true, garnish: ["lemon-twist"], taste: ["acide", "herbace", "cremeux"], year: 2011, origin: "Vénétie, Italie",
    ing: [[45, "ml", "Grappa blanche"], [22.5, "ml", "Jus de citron frais"], [15, "ml", "Sirop miel-camomille"], [10, "ml", "Cordial de camomille"], [10, "ml", "Blanc d'œuf (facultatif)"]],
    steps: "Secouer tous les ingrédients avec des glaçons (d'abord sans glace avec le blanc d'œuf).\nFiltrer sur glace.",
    history: "Né en Italie au début des années 2010 pour remettre la grappa à l'honneur en cocktail. Son nom joue avec « Veneto » (la Vénétie) et « vento » (le vent)."
  },
  {
    id: "yellow-bird", name: "Yellow Bird", base: ["rhum"], glass: "coupe", method: "shake", ice: "none",
    color: "#f5d23a", garnish: ["lime-wheel"], taste: ["fruite", "sucre", "acide"], year: 1960, origin: "Caraïbes",
    ing: [[30, "ml", "Rhum blanc"], [15, "ml", "Galliano"], [15, "ml", "Triple sec"], [15, "ml", "Jus de citron vert frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Populaire dans les Caraïbes des années 1960, il doit son nom à « Yellow Bird », chanson tirée d'une mélodie haïtienne qui faisait alors fureur. Sa couleur dorée vient du Galliano."
  }
];
