// Grands classiques et classiques modernes hors liste IBA.
export default [
  // ---------- Gin ----------
  {
    id: "gimlet", name: "Gimlet", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#dfe8b0", garnish: ["lime-wheel"], taste: ["acide", "frais"], year: 1890, origin: "Royal Navy, Royaume-Uni",
    ing: [[60, "ml", "Gin"], [20, "ml", "Cordial de citron vert (ou 15 ml de jus + 15 ml de sirop)"]],
    steps: "Secouer avec des glaçons.\nFiltrer dans une coupe refroidie et garnir d'une rondelle de citron vert.",
    history: "Né dans la marine britannique, qui devait embarquer du jus de citron vert contre le scorbut. On l'associe au chirurgien Thomas Gimlette, mais c'est peut-être simplement le nom d'une petite vrille de marin. Raymond Chandler en a fait la boisson de Philip Marlowe."
  },
  {
    id: "tom-collins", name: "Tom Collins", base: ["gin"], glass: "highball", method: "shake", ice: "cubes",
    color: "#f3f0d8", bubbles: true, garnish: ["lemon-slice", "cherry"], taste: ["acide", "petillant", "frais"], year: 1876, origin: "New York, États-Unis",
    ing: [[50, "ml", "Old Tom gin"], [25, "ml", "Jus de citron frais"], [15, "ml", "Sirop de sucre"], [null, "complément", "Eau gazeuse"]],
    steps: "Secouer le gin, le citron et le sirop avec des glaçons.\nFiltrer dans un verre highball rempli de glaçons et compléter d'eau gazeuse.\nGarnir de citron et d'une cerise.",
    history: "En 1874, une farce a fait fureur à New York : on racontait à quelqu'un qu'un certain Tom Collins disait du mal de lui dans un bar voisin. Les barmen en ont profité pour baptiser leur gin fizz, publié par Jerry Thomas en 1876."
  },
  {
    id: "gin-tonic", name: "Gin Tonic", base: ["gin"], glass: "copa", method: "build", ice: "cubes",
    color: "#e6eee8", bubbles: true, garnish: ["lime-wheel"], taste: ["amer", "petillant", "frais"], year: 1850, origin: "Inde britannique",
    ing: [[50, "ml", "Gin"], [150, "ml", "Tonic bien frais"]],
    steps: "Remplir un verre ballon de glaçons.\nVerser le gin puis le tonic le long d'une cuillère pour garder les bulles.\nGarnir d'une rondelle de citron vert ou d'un aromate qui rappelle le gin.",
    history: "Les officiers britanniques en Inde prenaient de la quinine contre le paludisme et l'adoucissaient avec du sucre, du citron vert et du gin. L'Espagne l'a réinventé dans les années 2000 avec le grand verre ballon et des garnitures soignées."
  },
  {
    id: "gin-rickey", name: "Gin Rickey", base: ["gin"], glass: "highball", method: "build", ice: "cubes",
    color: "#eef2dc", bubbles: true, garnish: ["lime-wedge"], taste: ["acide", "petillant", "frais"], year: 1883, origin: "Washington, États-Unis",
    ing: [[50, "ml", "Gin"], [15, "ml", "Jus de citron vert frais"], [null, "complément", "Eau gazeuse"]],
    steps: "Verser le gin et le citron vert sur des glaçons.\nCompléter d'eau gazeuse et garnir d'un quartier de citron vert.",
    history: "Le colonel Joe Rickey, lobbyiste démocrate, le buvait au bourbon et sans sucre au bar Shoomaker's de Washington dans les années 1880. La version au gin s'est imposée dans les années 1890 : c'est le cocktail de « Gatsby le Magnifique »."
  },
  {
    id: "bronx", name: "Bronx", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f0b65a", garnish: ["orange-twist"], taste: ["fruite", "herbace"], year: 1900, origin: "New York, États-Unis",
    ing: [[30, "ml", "Gin"], [15, "ml", "Vermouth dry"], [15, "ml", "Vermouth rouge"], [30, "ml", "Jus d'orange frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Attribué à Johnny Solon, barman du Waldorf-Astoria vers 1900, qui l'aurait nommé après une visite au zoo du Bronx. Il fut l'un des cocktails les plus populaires d'Amérique avant la Prohibition."
  },
  {
    id: "pegu-club", name: "Pegu Club", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f2d690", garnish: ["lime-wheel"], taste: ["acide", "fort"], year: 1920, origin: "Rangoun, Birmanie",
    ing: [[60, "ml", "Gin"], [22.5, "ml", "Curaçao orange"], [15, "ml", "Jus de citron vert frais"], [1, "trait", "Angostura bitters"], [1, "trait", "Orange bitters"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "La boisson signature du Pegu Club, cercle des officiers britanniques de Rangoun dans les années 1920. Audrey Saunders a donné ce nom à son bar new-yorkais en 2005, l'un des lieux clés du renouveau des cocktails."
  },
  {
    id: "bijou", name: "Bijou", base: ["gin"], glass: "coupe", method: "stir", ice: "none",
    color: "#a8622a", garnish: ["cherry", "lemon-twist"], taste: ["herbace", "fort", "sucre"], year: 1900, origin: "États-Unis",
    ing: [[30, "ml", "Gin"], [30, "ml", "Vermouth rouge"], [30, "ml", "Chartreuse verte"], [1, "trait", "Orange bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.\nGarnir d'une cerise et d'un zeste de citron.",
    history: "Publié par Harry Johnson en 1900. Son nom de « bijou » viendrait de ses trois pierres précieuses : le gin pour le diamant, le vermouth pour le rubis et la Chartreuse pour l'émeraude."
  },
  {
    id: "gibson", name: "Gibson", base: ["gin"], glass: "martini", method: "stir", ice: "none",
    color: "#eef0e4", garnish: ["onion"], taste: ["fort", "herbace"], year: 1900, origin: "San Francisco ou New York",
    ing: [[60, "ml", "Gin"], [10, "ml", "Vermouth dry"]],
    steps: "Remuer avec beaucoup de glace.\nFiltrer dans un verre à martini refroidi.\nGarnir de deux oignons grelots sur une pique.",
    history: "Un Dry Martini avec des oignons grelots à la place de l'olive. On l'attribue tantôt à l'illustrateur Charles Dana Gibson, créateur des « Gibson Girls », tantôt à un homme d'affaires de San Francisco, Walter Gibson."
  },
  {
    id: "gin-basil-smash", name: "Gin Basil Smash", base: ["gin"], glass: "rocks", method: "shake", ice: "cubes",
    color: "#a9cf6a", garnish: ["basil"], taste: ["herbace", "acide", "frais"], year: 2008, origin: "Hambourg, Allemagne",
    ing: [[60, "ml", "Gin"], [25, "ml", "Jus de citron frais"], [15, "ml", "Sirop de sucre"], [10, "feuille", "Basilic frais"]],
    steps: "Piler le basilic avec le citron dans le shaker.\nAjouter le gin, le sirop et des glaçons, puis secouer fort.\nFiltrer finement sur glace et garnir de basilic.",
    history: "Créé en 2008 par Jörg Meyer au bar Le Lion de Hambourg. Sa couleur vert vif et sa simplicité en ont fait en quelques mois un classique moderne, joué dans le monde entier."
  },
  {
    id: "breakfast-martini", name: "Breakfast Martini", base: ["gin"], glass: "martini", method: "shake", ice: "none",
    color: "#f2c46a", garnish: ["orange-twist"], taste: ["fruite", "acide", "amer"], year: 1996, origin: "Londres, Angleterre",
    ing: [[50, "ml", "Gin"], [15, "ml", "Cointreau"], [15, "ml", "Jus de citron frais"], [1, "cuil. bar", "Marmelade d'orange amère"]],
    steps: "Dissoudre la marmelade avec le gin dans le shaker.\nAjouter le reste et des glaçons, secouer.\nFiltrer finement dans un verre à martini.",
    history: "Salvatore Calabrese l'a imaginé en 1996 à l'hôtel Lanesborough de Londres, inspiré par le petit-déjeuner de sa femme : un toast à la marmelade d'orange. Un lointain cousin du « Marmalade Cocktail » du Savoy."
  },
  {
    id: "white-negroni", name: "White Negroni", base: ["gin"], glass: "rocks", method: "stir", ice: "big",
    color: "#f2e6a6", garnish: ["lemon-twist"], taste: ["amer", "herbace", "fort"], year: 2001, origin: "Bordeaux, France",
    ing: [[30, "ml", "Gin"], [30, "ml", "Suze (gentiane)"], [30, "ml", "Lillet blanc"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer sur un gros glaçon et exprimer un zeste de citron.",
    history: "Créé en 2001 par le barman anglais Wayne Collins lors du salon Vinexpo à Bordeaux. Faute de Campari et de vermouth, il a puisé dans deux apéritifs français : la Suze et le Lillet."
  },
  {
    id: "army-and-navy", name: "Army & Navy", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f1e2bc", garnish: ["lemon-twist"], taste: ["acide", "sucre"], year: 1948, origin: "États-Unis",
    ing: [[60, "ml", "Gin"], [22.5, "ml", "Jus de citron frais"], [15, "ml", "Sirop d'orgeat"], [1, "trait", "Angostura bitters"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "David Embury le publie en 1948 dans « The Fine Art of Mixing Drinks ». L'orgeat, sirop d'amande, arrondit le sour au gin. Son nom évoquerait le célèbre match de football américain entre l'armée et la marine."
  },
  {
    id: "jasmine", name: "Jasmine", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f3b39a", garnish: ["lemon-twist"], taste: ["amer", "acide", "fruite"], year: 1990, origin: "Berkeley, États-Unis",
    ing: [[45, "ml", "Gin"], [22.5, "ml", "Jus de citron frais"], [7.5, "ml", "Cointreau"], [7.5, "ml", "Campari"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Créé vers 1990 par Paul Harrington en Californie, pour un ami nommé Matt Jasmin. Petite magie : l'assemblage a le goût d'un jus de pamplemousse, alors qu'il n'en contient pas une goutte."
  },
  {
    id: "twentieth-century", name: "Twentieth Century", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f1e6c4", garnish: ["lemon-twist"], taste: ["acide", "cremeux"], year: 1937, origin: "Londres, Angleterre",
    ing: [[45, "ml", "Gin"], [22.5, "ml", "Lillet blanc"], [15, "ml", "Crème de cacao blanche"], [22.5, "ml", "Jus de citron frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Publié en 1937 dans le « Café Royal Cocktail Book » et signé C. A. Tuck. Il rend hommage au Twentieth Century Limited, le train de luxe qui reliait New York à Chicago."
  },
  {
    id: "gin-gin-mule", name: "Gin Gin Mule", base: ["gin"], glass: "highball", method: "shake", ice: "cubes",
    color: "#e6ecc4", bubbles: true, garnish: ["mint", "lime-wedge"], taste: ["epice", "frais", "herbace"], year: 2000, origin: "New York, États-Unis",
    ing: [[45, "ml", "Gin"], [22.5, "ml", "Jus de citron vert frais"], [30, "ml", "Sirop de sucre"], [6, "feuille", "Menthe fraîche"], [30, "ml", "Ginger beer"]],
    steps: "Presser légèrement la menthe avec le sirop et le citron vert.\nAjouter le gin et des glaçons, secouer.\nFiltrer sur glace, compléter de ginger beer et garnir de menthe.",
    history: "Audrey Saunders l'a créé en 2000 au bar Beacon de New York. Ce mélange de Mojito et de Moscow Mule au gin est devenu un emblème de son style, avant même l'ouverture du Pegu Club."
  },
  {
    id: "red-snapper", name: "Red Snapper", base: ["gin"], glass: "highball", method: "build", ice: "cubes",
    color: "#b72c22", garnish: ["celery", "lemon-slice"], taste: ["epice", "acide"], year: 1934, origin: "New York, États-Unis",
    ing: [[45, "ml", "Gin"], [90, "ml", "Jus de tomate"], [15, "ml", "Jus de citron frais"], [2, "trait", "Sauce Worcestershire"], [2, "trait", "Tabasco"], [1, "pincée", "Sel de céleri"], [1, "pincée", "Poivre noir"]],
    steps: "Rouler les ingrédients d'un verre à l'autre avec de la glace.\nServir sur glace avec céleri et citron.",
    history: "Le Bloody Mary au gin. Au King Cole Bar de l'hôtel St. Regis, dans les années 1930, le nom « Bloody Mary » paraissait trop vulgaire pour la clientèle : il fut rebaptisé Red Snapper (« vivaneau rouge »)."
  },
  {
    id: "earl-grey-marteani", name: "Earl Grey MarTEAni", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#e8cf9a", foam: true, garnish: ["sugar-rim", "lemon-twist"], taste: ["acide", "cremeux", "herbace"], year: 2000, origin: "New York, États-Unis",
    ing: [[45, "ml", "Gin infusé au thé Earl Grey"], [22.5, "ml", "Jus de citron frais"], [30, "ml", "Sirop de sucre"], [1, "pièce", "Blanc d'œuf"]],
    steps: "Infuser 2 cuillères de thé Earl Grey dans 75 cl de gin pendant 2 heures, puis filtrer.\nSecouer tous les ingrédients sans glace, puis avec glace.\nFiltrer dans une coupe à moitié givrée de sucre.",
    history: "Une création d'Audrey Saunders au début des années 2000, au Bemelmans Bar de New York. Le gin infusé au thé apporte la bergamote, le blanc d'œuf une texture soyeuse."
  },
  {
    id: "sloe-gin-fizz", name: "Sloe Gin Fizz", base: ["gin", "liqueur"], glass: "highball", method: "shake", ice: "cubes",
    color: "#c2405e", bubbles: true, foam: true, foamColor: "#f2c4cc", garnish: ["lemon-slice"], taste: ["fruite", "petillant", "acide"], year: 1900, origin: "États-Unis",
    ing: [[45, "ml", "Sloe gin (liqueur de prunelle)"], [30, "ml", "Jus de citron frais"], [10, "ml", "Sirop de sucre"], [null, "complément", "Eau gazeuse"]],
    steps: "Secouer le sloe gin, le citron et le sirop avec des glaçons.\nFiltrer sur glace et compléter d'eau gazeuse.",
    history: "Le sloe gin est une tradition anglaise : du gin où l'on fait macérer des prunelles sauvages. Ce fizz rose a connu son heure de gloire dans les bars américains du début du XXe siècle."
  },
  {
    id: "dirty-martini", name: "Dirty Martini", base: ["gin", "vodka"], glass: "martini", method: "stir", ice: "none",
    color: "#e2e2c2", garnish: ["olive"], taste: ["fort", "herbace"], year: 1901, origin: "New York, États-Unis",
    ing: [[60, "ml", "Gin ou vodka"], [10, "ml", "Vermouth dry"], [15, "ml", "Saumure d'olive"]],
    steps: "Remuer tous les ingrédients avec de la glace.\nFiltrer dans un verre à martini refroidi et garnir d'olives.",
    history: "La légende veut qu'un barman new-yorkais ait eu l'idée d'écraser une olive dans un Martini au tout début du XXe siècle. Le président Franklin Roosevelt, grand amateur, aurait aimé le sien « sale »."
  },

  // ---------- Vodka ----------
  {
    id: "white-russian", name: "White Russian", base: ["vodka", "liqueur"], glass: "rocks", method: "build", ice: "cubes",
    color: "#5a3420", color2: "#3a2014", foam: true, foamColor: "#f3e8d6", foamDepth: 18, garnish: [], taste: ["cremeux", "sucre"], year: 1965, origin: "États-Unis",
    ing: [[50, "ml", "Vodka"], [20, "ml", "Liqueur de café"], [30, "ml", "Crème fraîche liquide"]],
    steps: "Verser la vodka et la liqueur de café sur des glaçons.\nFaire flotter la crème sur le dessus, puis remuer au moment de boire.",
    history: "Le Black Russian additionné de crème apparaît dans la presse américaine en 1965. C'est « The Big Lebowski » (1998) qui l'a rendu culte : le Duc en boit neuf pendant le film."
  },
  {
    id: "screwdriver", name: "Screwdriver", base: ["vodka"], glass: "highball", method: "build", ice: "cubes",
    color: "#f6b23a", garnish: ["orange-slice"], taste: ["fruite", "frais"], year: 1949, origin: "Golfe Persique",
    ing: [[50, "ml", "Vodka"], [100, "ml", "Jus d'orange frais"]],
    steps: "Verser la vodka et le jus d'orange sur des glaçons.\nRemuer et garnir d'une tranche d'orange.",
    history: "La légende raconte que des ingénieurs pétroliers américains, dans le golfe Persique à la fin des années 1940, mélangeaient vodka et jus d'orange avec un tournevis. Simple et efficace, il a fait le tour du monde."
  },
  {
    id: "harvey-wallbanger", name: "Harvey Wallbanger", base: ["vodka", "liqueur"], glass: "highball", method: "build", ice: "cubes",
    color: "#f7c24a", color2: "#f4a63a", garnish: ["orange-slice", "cherry"], taste: ["fruite", "sucre"], year: 1952, origin: "Californie, États-Unis",
    ing: [[45, "ml", "Vodka"], [90, "ml", "Jus d'orange frais"], [15, "ml", "Galliano (en surface)"]],
    steps: "Verser la vodka et le jus d'orange sur des glaçons.\nFaire flotter le Galliano sur le dessus.",
    history: "Un Screwdriver coiffé de Galliano. Dans les années 1970, la marque Galliano en a fait sa mascotte : un surfeur nommé Harvey qui, après quelques verres, se cognait contre les murs."
  },
  {
    id: "salty-dog", name: "Salty Dog", base: ["vodka", "gin"], glass: "highball", method: "build", ice: "cubes",
    color: "#f5c8b6", garnish: ["salt-rim", "grapefruit"], taste: ["acide", "amer", "frais"], year: 1950, origin: "États-Unis",
    ing: [[50, "ml", "Vodka (ou gin)"], [120, "ml", "Jus de pamplemousse frais"]],
    steps: "Givrer le bord du verre de sel.\nRemplir de glaçons, verser la vodka et le jus de pamplemousse.",
    history: "À l'origine, le Greyhound mariait gin et pamplemousse. Dans les années 1950, l'ajout d'un bord salé l'a transformé en « chien salé », surnom des vieux marins."
  },
  {
    id: "kamikaze", name: "Kamikaze", base: ["vodka"], glass: "coupe", method: "shake", ice: "none",
    color: "#e7ecc0", garnish: ["lime-wheel"], taste: ["acide", "fort"], year: 1976, origin: "États-Unis",
    ing: [[30, "ml", "Vodka"], [30, "ml", "Triple sec"], [30, "ml", "Jus de citron vert frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe (ou en shooters).",
    history: "Popularisé dans les années 1970 comme shooter dans les bars américains. C'est en fait un Gimlet relevé de triple sec, et le grand frère du Cosmopolitan."
  },
  {
    id: "pornstar-martini", name: "Pornstar Martini", base: ["vodka"], glass: "coupe", method: "shake", ice: "none",
    color: "#f2b03a", foam: true, foamColor: "#f8e2a8", garnish: ["passionfruit"], taste: ["fruite", "sucre", "acide"], year: 2002, origin: "Londres, Angleterre",
    ing: [[45, "ml", "Vodka vanille"], [15, "ml", "Liqueur de fruit de la passion"], [30, "ml", "Purée de fruit de la passion"], [15, "ml", "Jus de citron vert frais"], [15, "ml", "Sirop de vanille"], [60, "ml", "Champagne (servi à côté)"]],
    steps: "Secouer tous les ingrédients sauf le champagne avec des glaçons.\nFiltrer dans une coupe et poser un demi fruit de la passion sur la mousse.\nServir le champagne à part, dans un petit verre.",
    history: "Créé en 2002 par Douglas Ankrah au Townhouse de Londres. Il l'appelait d'abord « Maverick Martini ». Il est devenu le cocktail le plus commandé du Royaume-Uni."
  },
  {
    id: "appletini", name: "Appletini", base: ["vodka", "liqueur"], glass: "martini", method: "shake", ice: "none",
    color: "#b8e07a", garnish: [], taste: ["fruite", "sucre", "acide"], year: 1996, origin: "Los Angeles, États-Unis",
    ing: [[45, "ml", "Vodka"], [30, "ml", "Liqueur de pomme verte"], [15, "ml", "Jus de citron frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans un verre à martini refroidi et garnir d'une fine tranche de pomme.",
    history: "Né à la fin des années 1990 à Los Angeles, en pleine vague des « -tinis ». Son vert fluo en a fait l'icône des années 2000, notamment dans la série « Scrubs »."
  },
  {
    id: "caipiroska", name: "Caipiroska", base: ["vodka"], glass: "rocks", method: "muddle", ice: "crushed",
    color: "#e6eebe", garnish: ["lime-wedge"], taste: ["acide", "frais"], year: 1980, origin: "Brésil",
    ing: [[50, "ml", "Vodka"], [0.5, "pièce", "Citron vert coupé en quartiers"], [2, "cuil. café", "Sucre blanc"]],
    steps: "Écraser le citron vert avec le sucre dans le verre.\nRemplir de glace pilée, ajouter la vodka et remuer.",
    history: "La Caipirinha où la vodka remplace la cachaça. Elle est très populaire au Brésil comme en Europe, où la cachaça a longtemps été difficile à trouver."
  },
  {
    id: "blue-lagoon", name: "Blue Lagoon", base: ["vodka", "liqueur"], glass: "highball", method: "build", ice: "cubes",
    color: "#3aa6d8", bubbles: true, garnish: ["lemon-slice", "cherry"], taste: ["sucre", "acide", "petillant"], year: 1960, origin: "Paris, France",
    ing: [[40, "ml", "Vodka"], [20, "ml", "Curaçao bleu"], [null, "complément", "Limonade"]],
    steps: "Verser la vodka et le curaçao bleu sur des glaçons.\nCompléter de limonade et garnir de citron.",
    history: "Attribué à Andy MacElhone, fils de Harry, au Harry's New York Bar de Paris vers 1960. Sa couleur de lagon tropical en a fait un incontournable des cartes de vacances."
  },

  // ---------- Rhum & cachaça ----------
  {
    id: "painkiller", name: "Painkiller", base: ["rhum"], glass: "tiki", method: "shake", ice: "crushed",
    color: "#f0c56a", garnish: ["pineapple", "nutmeg"], taste: ["cremeux", "fruite", "sucre"], year: 1971, origin: "Îles Vierges britanniques",
    ing: [[60, "ml", "Rhum navy (type Pusser's)"], [120, "ml", "Jus d'ananas"], [30, "ml", "Jus d'orange"], [30, "ml", "Crème de coco"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nVerser sur de la glace pilée.\nRâper de la noix de muscade et garnir d'ananas.",
    history: "Né dans les années 1970 au Soggy Dollar Bar, sur l'île de Jost Van Dyke, où l'on arrive à la nage, d'où les billets mouillés. Le rhum Pusser's en a depuis déposé le nom."
  },
  {
    id: "jungle-bird", name: "Jungle Bird", base: ["rhum", "liqueur"], glass: "rocks", method: "shake", ice: "cubes",
    color: "#d8553a", garnish: ["pineapple"], taste: ["amer", "fruite", "acide"], year: 1978, origin: "Kuala Lumpur, Malaisie",
    ing: [[45, "ml", "Rhum brun jamaïcain"], [22.5, "ml", "Campari"], [45, "ml", "Jus d'ananas"], [15, "ml", "Jus de citron vert frais"], [15, "ml", "Sirop de sucre"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer sur glace et garnir d'ananas.",
    history: "Créé en 1978 par Jeffrey Ong pour l'Aviary Bar du Hilton de Kuala Lumpur. Ce tiki qui ose le Campari a été redécouvert par les barmen new-yorkais dans les années 2010."
  },
  {
    id: "hurricane", name: "Hurricane", base: ["rhum"], glass: "hurricane", method: "shake", ice: "cubes",
    color: "#e8503a", garnish: ["orange-slice", "cherry"], taste: ["fruite", "sucre", "fort"], year: 1940, origin: "La Nouvelle-Orléans, États-Unis",
    ing: [[60, "ml", "Rhum blanc"], [60, "ml", "Rhum brun"], [60, "ml", "Jus de fruit de la passion"], [30, "ml", "Jus d'orange"], [15, "ml", "Jus de citron vert frais"], [15, "ml", "Sirop de sucre"], [1, "cuil. bar", "Grenadine"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans un verre hurricane rempli de glaçons.\nGarnir d'orange et d'une cerise.",
    history: "Né dans les années 1940 au Pat O'Brien's de La Nouvelle-Orléans. Pendant la guerre, le whisky manquait et les distributeurs imposaient d'acheter des caisses de rhum : il fallait les écouler. Il est servi dans un verre en forme de lampe-tempête."
  },
  {
    id: "el-presidente", name: "El Presidente", base: ["rhum"], glass: "coupe", method: "stir", ice: "none",
    color: "#e89a5a", garnish: ["orange-twist"], taste: ["fruite", "fort"], year: 1920, origin: "La Havane, Cuba",
    ing: [[45, "ml", "Rhum blanc"], [22.5, "ml", "Vermouth blanc (type Chambéry)"], [7.5, "ml", "Curaçao orange"], [1, "cuil. bar", "Grenadine"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et exprimer un zeste d'orange.",
    history: "La grande époque de La Havane, dans les années 1920, quand les Américains fuyaient la Prohibition. Il fut nommé en l'honneur d'un président cubain : Mario García Menocal ou Gerardo Machado selon les versions."
  },
  {
    id: "hotel-nacional", name: "Hotel Nacional Special", base: ["rhum"], glass: "coupe", method: "shake", ice: "none",
    color: "#f2c860", garnish: ["lime-wheel"], taste: ["fruite", "acide"], year: 1930, origin: "La Havane, Cuba",
    ing: [[45, "ml", "Rhum blanc"], [30, "ml", "Jus d'ananas"], [15, "ml", "Jus de citron vert frais"], [15, "ml", "Liqueur d'abricot"], [7.5, "ml", "Sirop de sucre"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "La boisson maison de l'Hotel Nacional de Cuba, palace ouvert en 1930 où se croisaient stars d'Hollywood et gangsters. L'abricot et l'ananas y adoucissent le daiquiri."
  },
  {
    id: "air-mail", name: "Air Mail", base: ["rhum", "vin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f1d68a", bubbles: true, garnish: ["lime-wheel"], taste: ["petillant", "acide", "sucre"], year: 1949, origin: "États-Unis",
    ing: [[45, "ml", "Rhum ambré"], [22.5, "ml", "Jus de citron vert frais"], [22.5, "ml", "Sirop de miel"], [null, "complément", "Champagne"]],
    steps: "Secouer le rhum, le citron vert et le miel avec des glaçons.\nFiltrer dans une coupe et compléter de champagne.",
    history: "Publié en 1949 dans l'« Esquire's Handbook for Hosts ». Son nom célèbre l'aéropostale, alors symbole de modernité. C'est en quelque sorte un French 75 des Caraïbes."
  },
  {
    id: "queens-park-swizzle", name: "Queen's Park Swizzle", base: ["rhum"], glass: "highball", method: "build", ice: "crushed",
    color: "#a8442a", color2: "#d9dca6", garnish: ["mint"], taste: ["frais", "herbace", "fort"], year: 1920, origin: "Port of Spain, Trinidad",
    ing: [[60, "ml", "Rhum Demerara"], [22.5, "ml", "Jus de citron vert frais"], [15, "ml", "Sirop de sucre"], [8, "feuille", "Menthe fraîche"], [6, "trait", "Angostura bitters (sur le dessus)"]],
    steps: "Presser la menthe au fond du verre, ajouter rhum, citron et sirop.\nRemplir de glace pilée et faire tourner un bâton swizzle entre les mains.\nAjouter de la glace et verser l'Angostura sur le dessus pour créer trois couches.",
    history: "La spécialité du Queen's Park Hotel de Trinidad dans les années 1920. Le barman Trader Vic le décrivait comme « le plus délicieux remontant du monde ». Ses couches verte, dorée et rouge en font un spectacle."
  },
  {
    id: "ti-punch", name: "Ti' Punch", base: ["rhum"], glass: "rocks", method: "build", ice: "none",
    color: "#f4eed6", garnish: ["lime-wheel"], taste: ["fort", "acide"], year: 1900, origin: "Martinique & Guadeloupe",
    ing: [[50, "ml", "Rhum agricole blanc"], [1, "cuil. café", "Sirop de canne"], [1, "tranche", "Citron vert (avec un peu de zeste)"]],
    steps: "Presser la tranche de citron vert dans un petit verre.\nAjouter le sirop de canne puis le rhum, et remuer avec un bâton lélé.\nGlaçon facultatif : traditionnellement, on le boit sans.",
    history: "L'apéritif des Antilles françaises, préparé avec du rhum agricole issu du jus de canne frais. La tradition veut que chacun prépare le sien : « chacun prépare sa propre mort », dit le dicton."
  },
  {
    id: "planteur", name: "Planteur", base: ["rhum"], glass: "highball", method: "shake", ice: "cubes",
    color: "#f2a23a", color2: "#e0702a", garnish: ["orange-slice", "cherry"], taste: ["fruite", "sucre", "epice"], year: 1900, origin: "Antilles françaises",
    ing: [[50, "ml", "Rhum agricole ambré"], [50, "ml", "Jus d'orange"], [50, "ml", "Jus d'ananas"], [10, "ml", "Sirop de canne"], [1, "trait", "Grenadine"], [1, "pincée", "Cannelle et muscade"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nVerser sur glace et garnir d'orange.",
    history: "Le punch des planteurs, servi dans toutes les familles antillaises avec sa recette secrète. Rhum ambré, jus de fruits et épices : il évoque la version créole du Planter's Punch jamaïcain."
  },
  {
    id: "blue-hawaii", name: "Blue Hawaii", base: ["rhum", "vodka"], glass: "hurricane", method: "shake", ice: "crushed",
    color: "#3fa7c9", garnish: ["pineapple", "cherry", "umbrella"], taste: ["fruite", "sucre"], year: 1957, origin: "Honolulu, Hawaï",
    ing: [[22.5, "ml", "Rhum blanc"], [22.5, "ml", "Vodka"], [15, "ml", "Curaçao bleu"], [90, "ml", "Jus d'ananas"], [30, "ml", "Jus de citron frais sucré"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nVerser sur glace pilée dans un verre hurricane et garnir généreusement.",
    history: "Créé en 1957 par Harry Yee au Hilton Hawaiian Village de Waikiki, à la demande d'une marque qui voulait vendre son curaçao bleu. Le film d'Elvis Presley sorti en 1961 a fini de le rendre célèbre."
  },
  {
    id: "nuclear-daiquiri", name: "Nuclear Daiquiri", base: ["rhum", "liqueur"], glass: "coupe", method: "shake", ice: "none",
    color: "#c6dc6a", garnish: [], taste: ["fort", "herbace", "acide"], year: 2005, origin: "Londres, Angleterre",
    ing: [[22.5, "ml", "Rhum blanc overproof"], [22.5, "ml", "Chartreuse verte"], [22.5, "ml", "Jus de citron vert frais"], [15, "ml", "Falernum"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Créé par Gregor de Gruyther au LAB Bar de Londres au milieu des années 2000. Sa couleur radioactive et sa puissance lui valent son nom : à boire avec respect."
  },
  {
    id: "corn-n-oil", name: "Corn 'n' Oil", base: ["rhum"], glass: "rocks", method: "build", ice: "cubes",
    color: "#2e180e", garnish: ["lime-wedge"], taste: ["epice", "sucre", "fort"], year: 1900, origin: "La Barbade",
    ing: [[60, "ml", "Rhum noir (type blackstrap)"], [15, "ml", "Falernum"], [2, "trait", "Angostura bitters"], [1, "tranche", "Citron vert"]],
    steps: "Presser le citron vert dans le verre.\nAjouter glaçons, falernum, bitters et rhum, puis remuer.",
    history: "Un classique de la Barbade, patrie du falernum, liqueur épicée au clou de girofle et au citron vert. Le rhum noir posé sur la liqueur dorée évoquerait le pétrole sur le maïs."
  },
  {
    id: "batida-de-coco", name: "Batida de Coco", base: ["cachaca"], glass: "highball", method: "blend", ice: "crushed",
    color: "#f6f0e0", garnish: ["pineapple"], taste: ["cremeux", "sucre"], year: 1950, origin: "Brésil",
    ing: [[50, "ml", "Cachaça"], [50, "ml", "Lait de coco"], [30, "ml", "Lait concentré sucré"]],
    steps: "Mixer tous les ingrédients avec un peu de glace pilée.\nVerser dans un verre et servir bien frais.",
    history: "« Batida » signifie « battu » en portugais : ce sont les cocktails mixés des bars de plage brésiliens. La version coco est la plus célèbre, crémeuse et douce comme un dessert."
  },

  // ---------- Tequila & mezcal ----------
  {
    id: "el-diablo", name: "El Diablo", base: ["tequila"], glass: "highball", method: "build", ice: "cubes",
    color: "#e8c890", color2: "#7a1a3a", bubbles: true, garnish: ["lime-wedge"], taste: ["epice", "fruite", "petillant"], year: 1946, origin: "Californie, États-Unis",
    ing: [[45, "ml", "Tequila reposado"], [15, "ml", "Crème de cassis"], [15, "ml", "Jus de citron vert frais"], [null, "complément", "Ginger beer"]],
    steps: "Verser la tequila et le citron vert sur des glaçons, compléter de ginger beer.\nFaire couler la crème de cassis : elle tombe au fond en nuage pourpre.",
    history: "Publié par Trader Vic en 1946 sous le nom de « Mexican El Diablo ». Le cassis et le gingembre forment un duo étonnant avec la tequila, à redécouvrir absolument."
  },
  {
    id: "batanga", name: "Batanga", base: ["tequila"], glass: "highball", method: "build", ice: "cubes",
    color: "#3a1a0e", bubbles: true, garnish: ["salt-rim", "lime-wedge"], taste: ["sucre", "petillant", "acide"], year: 1961, origin: "Tequila, Mexique",
    ing: [[50, "ml", "Tequila blanco"], [15, "ml", "Jus de citron vert frais"], [null, "complément", "Cola"]],
    steps: "Givrer le verre de sel, ajouter glaçons, tequila et citron vert.\nCompléter de cola et remuer, idéalement avec un couteau.",
    history: "Inventé en 1961 par Don Javier Delgado Corona à La Capilla, le plus vieux bar de la ville de Tequila. Il le remuait avec le grand couteau qui lui servait à couper les citrons verts."
  },
  {
    id: "oaxaca-old-fashioned", name: "Oaxaca Old Fashioned", base: ["tequila", "mezcal"], glass: "rocks", method: "stir", ice: "big",
    color: "#d4923a", garnish: ["orange-twist"], taste: ["fort", "epice"], year: 2007, origin: "New York, États-Unis",
    ing: [[45, "ml", "Tequila reposado"], [15, "ml", "Mezcal"], [1, "cuil. bar", "Sirop d'agave"], [2, "trait", "Angostura bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer sur un gros glaçon et flamber un zeste d'orange au-dessus du verre.",
    history: "Créé en 2007 par Phil Ward chez Death & Co à New York. Il a fait découvrir le mezcal à toute une génération de buveurs de cocktails."
  },
  {
    id: "division-bell", name: "Division Bell", base: ["mezcal"], glass: "coupe", method: "shake", ice: "none",
    color: "#f2a65a", garnish: ["grapefruit"], taste: ["amer", "acide", "fruite"], year: 2009, origin: "New York, États-Unis",
    ing: [[30, "ml", "Mezcal"], [22.5, "ml", "Aperol"], [15, "ml", "Liqueur de marasquin"], [22.5, "ml", "Jus de citron vert frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et exprimer un zeste de pamplemousse.",
    history: "Phil Ward l'a créé pour l'ouverture de Mayahuel, son bar à agave de New York, en 2009. Le nom est emprunté à un album de Pink Floyd."
  },
  {
    id: "siesta", name: "Siesta", base: ["tequila"], glass: "coupe", method: "shake", ice: "none",
    color: "#f2928a", garnish: ["grapefruit"], taste: ["amer", "acide", "frais"], year: 2006, origin: "New York, États-Unis",
    ing: [[45, "ml", "Tequila blanco"], [15, "ml", "Campari"], [22.5, "ml", "Jus de citron vert frais"], [15, "ml", "Jus de pamplemousse"], [15, "ml", "Sirop de sucre"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Créé en 2006 par Katie Stipe au Flatiron Lounge de New York. Une Margarita qui croise la Paloma et une touche de Campari : parfait pour un après-midi d'été."
  },
  {
    id: "mezcal-mule", name: "Mezcal Mule", base: ["mezcal"], glass: "mug", method: "shake", ice: "cubes",
    color: "#e8dca0", garnish: ["cucumber", "lime-wedge"], taste: ["epice", "frais", "fruite"], year: 2008, origin: "New York, États-Unis",
    ing: [[45, "ml", "Mezcal"], [22.5, "ml", "Jus de citron vert frais"], [22.5, "ml", "Purée de fruit de la passion"], [15, "ml", "Sirop d'agave"], [4, "tranche", "Concombre"], [null, "complément", "Ginger beer"]],
    steps: "Écraser le concombre dans le shaker.\nAjouter le reste sauf le ginger beer, secouer avec des glaçons.\nFiltrer dans un mug sur glace et compléter de ginger beer.",
    history: "Né au bar PDT de New York à la fin des années 2000. C'est une version fumée et fruitée du Moscow Mule, avec du concombre et du fruit de la passion."
  },
  {
    id: "bloody-maria", name: "Bloody Maria", base: ["tequila"], glass: "highball", method: "build", ice: "cubes",
    color: "#b8301e", garnish: ["celery", "lime-wedge"], taste: ["epice", "acide"], year: 1960, origin: "Mexique / États-Unis",
    ing: [[45, "ml", "Tequila"], [90, "ml", "Jus de tomate"], [15, "ml", "Jus de citron vert frais"], [2, "trait", "Sauce Worcestershire"], [3, "trait", "Sauce piquante"], [1, "pincée", "Sel de céleri"]],
    steps: "Rouler les ingrédients avec de la glace.\nServir sur glace avec une branche de céleri et du citron vert.",
    history: "Le Bloody Mary où la tequila remplace la vodka. Son goût végétal se marie parfaitement à la tomate et au piment, ce qui en fait le cocktail de brunch préféré de nombreux barmen."
  },

  // ---------- Whisky ----------
  {
    id: "rob-roy", name: "Rob Roy", base: ["whisky"], glass: "coupe", method: "stir", ice: "none",
    color: "#923a18", garnish: ["cherry"], taste: ["fort", "sucre"], year: 1894, origin: "New York, États-Unis",
    ing: [[50, "ml", "Scotch whisky"], [25, "ml", "Vermouth rouge"], [1, "trait", "Angostura bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et garnir d'une cerise.",
    history: "Le Manhattan au scotch, créé en 1894 au Waldorf-Astoria pour la première d'une opérette sur Rob Roy, le Robin des Bois écossais."
  },
  {
    id: "blood-and-sand", name: "Blood and Sand", base: ["whisky", "liqueur"], glass: "coupe", method: "shake", ice: "none",
    color: "#c2542a", garnish: ["orange-twist"], taste: ["fruite", "sucre"], year: 1930, origin: "Londres, Angleterre",
    ing: [[22.5, "ml", "Scotch whisky"], [22.5, "ml", "Liqueur de cerise (Cherry Heering)"], [22.5, "ml", "Vermouth rouge"], [22.5, "ml", "Jus d'orange frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Publié dans le Savoy Cocktail Book en 1930. Il emprunte son nom au film « Arènes sanglantes » (1922), où Rudolph Valentino joue un torero. Sa couleur rappelle le sang sur le sable de l'arène."
  },
  {
    id: "bobby-burns", name: "Bobby Burns", base: ["whisky"], glass: "coupe", method: "stir", ice: "none",
    color: "#a0461e", garnish: ["lemon-twist"], taste: ["fort", "herbace"], year: 1900, origin: "New York, États-Unis",
    ing: [[50, "ml", "Scotch whisky"], [25, "ml", "Vermouth rouge"], [1, "cuil. bar", "Bénédictine"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et exprimer un zeste de citron.",
    history: "Nommé d'après Robert Burns, le poète national écossais. C'est un Rob Roy enrichi de Bénédictine. On le boit volontiers lors des « Burns Suppers », chaque 25 janvier."
  },
  {
    id: "brooklyn", name: "Brooklyn", base: ["whisky"], glass: "coupe", method: "stir", ice: "none",
    color: "#a8521e", garnish: ["cherry"], taste: ["fort", "amer"], year: 1908, origin: "New York, États-Unis",
    ing: [[60, "ml", "Rye whiskey"], [30, "ml", "Vermouth dry"], [1, "cuil. bar", "Liqueur de marasquin"], [1, "cuil. bar", "Amer Picon (ou amaro)"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et garnir d'une cerise.",
    history: "Publié en 1908, il est le cousin du Manhattan. Son ingrédient clé, l'Amer Picon, est introuvable aux États-Unis, ce qui a inspiré aux barmen toute une série de variantes nommées d'après les quartiers de Brooklyn."
  },
  {
    id: "ward-eight", name: "Ward Eight", base: ["whisky"], glass: "coupe", method: "shake", ice: "none",
    color: "#d8683a", garnish: ["cherry"], taste: ["acide", "fruite"], year: 1898, origin: "Boston, États-Unis",
    ing: [[60, "ml", "Rye whiskey"], [15, "ml", "Jus de citron frais"], [15, "ml", "Jus d'orange frais"], [7.5, "ml", "Grenadine"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Créé en 1898 au Locke-Ober de Boston pour fêter l'élection de Martin Lomasney, homme politique du huitième district (« ward eight ») de la ville."
  },
  {
    id: "gold-rush", name: "Gold Rush", base: ["whisky"], glass: "rocks", method: "shake", ice: "big",
    color: "#e2aa4a", garnish: ["lemon-twist"], taste: ["acide", "sucre"], year: 2001, origin: "New York, États-Unis",
    ing: [[60, "ml", "Bourbon"], [22.5, "ml", "Jus de citron frais"], [22.5, "ml", "Sirop de miel"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer sur un gros glaçon.",
    history: "Créé au début des années 2000 au Milk & Honey de New York. Ce whiskey sour au miel, d'une simplicité désarmante, a inspiré le Penicillin."
  },
  {
    id: "brown-derby", name: "Brown Derby", base: ["whisky"], glass: "coupe", method: "shake", ice: "none",
    color: "#eaa66a", garnish: ["grapefruit"], taste: ["acide", "amer", "sucre"], year: 1930, origin: "Hollywood, États-Unis",
    ing: [[45, "ml", "Bourbon"], [30, "ml", "Jus de pamplemousse"], [15, "ml", "Sirop de miel"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Né dans les années 1930 au Vendome Club d'Hollywood et nommé d'après le Brown Derby, un restaurant voisin célèbre en forme de chapeau melon."
  },
  {
    id: "old-pal", name: "Old Pal", base: ["whisky"], glass: "coupe", method: "stir", ice: "none",
    color: "#b8462a", garnish: ["lemon-twist"], taste: ["amer", "fort"], year: 1922, origin: "Paris, France",
    ing: [[45, "ml", "Rye whiskey"], [30, "ml", "Vermouth dry"], [30, "ml", "Campari"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et exprimer un zeste de citron.",
    history: "Harry MacElhone le dédie en 1922 à William « Sparrow » Robertson, journaliste sportif du New York Herald à Paris. C'est le cousin plus sec du Boulevardier."
  },
  {
    id: "scofflaw", name: "Scofflaw", base: ["whisky"], glass: "coupe", method: "shake", ice: "none",
    color: "#d0703a", garnish: ["orange-twist"], taste: ["acide", "fruite", "fort"], year: 1924, origin: "Paris, France",
    ing: [[45, "ml", "Rye whiskey"], [30, "ml", "Vermouth dry"], [22.5, "ml", "Jus de citron frais"], [15, "ml", "Grenadine"], [1, "trait", "Orange bitters"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "En 1924, un concours de Boston invente le mot « scofflaw » pour désigner ceux qui se moquent de la Prohibition. Quelques jours plus tard, le Harry's Bar de Paris lui consacre ce cocktail."
  },
  {
    id: "godfather", name: "Godfather", base: ["whisky", "liqueur"], glass: "rocks", method: "build", ice: "big",
    color: "#b86a24", garnish: [], taste: ["sucre", "fort"], year: 1972, origin: "États-Unis",
    ing: [[45, "ml", "Scotch whisky"], [22.5, "ml", "Amaretto"]],
    steps: "Verser le whisky et l'amaretto sur un gros glaçon.\nRemuer doucement.",
    history: "Il doit son nom au film de Francis Ford Coppola sorti en 1972. On dit que Marlon Brando l'appréciait. Version vodka : le Godmother."
  },
  {
    id: "hot-toddy", name: "Hot Toddy", base: ["whisky"], glass: "irish", method: "build", ice: "none",
    color: "#d6a04a", garnish: ["lemon-slice", "cinnamon"], taste: ["epice", "sucre"], year: 1786, origin: "Écosse / Irlande",
    ing: [[45, "ml", "Whisky"], [15, "ml", "Miel"], [15, "ml", "Jus de citron frais"], [120, "ml", "Eau chaude"], [3, "pièce", "Clous de girofle"], [1, "pièce", "Bâton de cannelle"]],
    steps: "Dissoudre le miel dans l'eau chaude.\nAjouter le whisky, le citron et les épices.\nServir avec une rondelle de citron piquée de clous de girofle.",
    history: "Son nom viendrait du « taddy », une boisson de sève de palmier rencontrée en Inde par les Britanniques au XVIIIe siècle. En Écosse et en Irlande, c'est le remède de grand-mère contre le rhume."
  },
  {
    id: "whisky-highball", name: "Whisky Highball", base: ["whisky"], glass: "highball", method: "build", ice: "cubes",
    color: "#e8c26a", bubbles: true, garnish: ["lemon-twist"], taste: ["petillant", "frais"], year: 1890, origin: "Royaume-Uni / Japon",
    ing: [[45, "ml", "Whisky japonais ou scotch"], [120, "ml", "Eau gazeuse très froide"]],
    steps: "Remplir un verre bien froid de glaçons et remuer pour le refroidir.\nVerser le whisky, puis l'eau gazeuse le long d'une cuillère.\nRemuer une seule fois et exprimer un zeste de citron.",
    history: "Né dans les clubs britanniques à la fin du XIXe siècle, il est devenu au Japon un véritable art de vivre, le « haibōru », où l'on contrôle au degré près la glace et l'eau gazeuse."
  },
  {
    id: "remember-the-maine", name: "Remember the Maine", base: ["whisky"], glass: "coupe", method: "stir", ice: "none",
    color: "#8a2a18", garnish: ["cherry"], taste: ["fort", "herbace", "fruite"], year: 1939, origin: "La Havane, Cuba",
    ing: [[60, "ml", "Rye whiskey"], [22.5, "ml", "Vermouth rouge"], [2, "cuil. bar", "Liqueur de cerise (Cherry Heering)"], [0.5, "cuil. bar", "Absinthe"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et garnir d'une cerise.",
    history: "Publié par Charles H. Baker en 1939 dans « The Gentleman's Companion ». Son nom reprend le cri de ralliement américain après l'explosion du cuirassé USS Maine dans le port de La Havane en 1898."
  },
  {
    id: "red-hook", name: "Red Hook", base: ["whisky"], glass: "coupe", method: "stir", ice: "none",
    color: "#8a2e1a", garnish: ["cherry"], taste: ["amer", "fort"], year: 2003, origin: "New York, États-Unis",
    ing: [[60, "ml", "Rye whiskey"], [15, "ml", "Punt e Mes"], [7.5, "ml", "Liqueur de marasquin"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Créé en 2003 par Enzo Errico au Milk & Honey. C'est la variation la plus connue du Brooklyn, nommée d'après un quartier portuaire de Brooklyn."
  },

  // ---------- Cognac, calvados, pisco ----------
  {
    id: "jack-rose", name: "Jack Rose", base: ["cognac"], glass: "coupe", method: "shake", ice: "none",
    color: "#e8748a", garnish: ["lemon-twist"], taste: ["fruite", "acide"], year: 1905, origin: "New Jersey, États-Unis",
    ing: [[60, "ml", "Calvados ou applejack"], [22.5, "ml", "Jus de citron frais"], [15, "ml", "Grenadine"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Populaire dès le début du XXe siècle avec l'applejack, l'eau-de-vie de pomme américaine. Dans « Le soleil se lève aussi », Hemingway le fait boire à son héros au bar de l'hôtel Crillon, à Paris."
  },
  {
    id: "champs-elysees", name: "Champs-Élysées", base: ["cognac"], glass: "coupe", method: "shake", ice: "none",
    color: "#e6c26a", garnish: ["lemon-twist"], taste: ["herbace", "acide"], year: 1925, origin: "Paris, France",
    ing: [[45, "ml", "Cognac"], [15, "ml", "Chartreuse verte"], [22.5, "ml", "Jus de citron frais"], [15, "ml", "Sirop de sucre"], [1, "trait", "Angostura bitters"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Né dans le Paris des années folles et repris par le Savoy Cocktail Book en 1930. C'est un Sidecar herbacé, où la Chartreuse remplace le triple sec."
  },
  {
    id: "japanese-cocktail", name: "Japanese Cocktail", base: ["cognac"], glass: "coupe", method: "stir", ice: "none",
    color: "#c9843a", garnish: ["lemon-twist"], taste: ["fort", "sucre"], year: 1862, origin: "New York, États-Unis",
    ing: [[60, "ml", "Cognac"], [15, "ml", "Sirop d'orgeat"], [2, "trait", "Angostura bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et exprimer un zeste de citron.",
    history: "Publié par Jerry Thomas en 1862, deux ans après la venue à New York de la première délégation diplomatique japonaise, qui logeait près de son bar. Il ne contient pourtant rien de japonais."
  },
  {
    id: "pisco-punch", name: "Pisco Punch", base: ["pisco"], glass: "rocks", method: "shake", ice: "cubes",
    color: "#f2dc8a", garnish: ["pineapple"], taste: ["fruite", "acide"], year: 1890, origin: "San Francisco, États-Unis",
    ing: [[60, "ml", "Pisco"], [30, "ml", "Sirop d'ananas"], [22.5, "ml", "Jus de citron frais"], [15, "ml", "Eau"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer sur glace et garnir d'ananas.",
    history: "La boisson vedette du Bank Exchange de San Francisco dans les années 1890. Son propriétaire, Duncan Nicol, a emporté la recette exacte dans la tombe, ce qui alimente encore les recherches des barmen."
  },
  {
    id: "chilcano", name: "Chilcano", base: ["pisco"], glass: "highball", method: "build", ice: "cubes",
    color: "#f2eccc", bubbles: true, garnish: ["lime-wedge"], taste: ["petillant", "frais", "epice"], year: 1900, origin: "Pérou",
    ing: [[50, "ml", "Pisco"], [15, "ml", "Jus de citron vert frais"], [null, "complément", "Ginger ale"], [2, "trait", "Angostura bitters"]],
    steps: "Verser le pisco et le citron vert sur des glaçons.\nCompléter de ginger ale et ajouter les bitters.",
    history: "Le long drink le plus populaire du Pérou, peut-être héritier du « buongiorno » des immigrés italiens (grappa et ginger ale). Son nom vient d'une soupe de poisson réputée guérir les lendemains de fête."
  },

  // ---------- Vins, apéritifs & liqueurs ----------
  {
    id: "kir-royal", name: "Kir Royal", base: ["vin", "liqueur"], glass: "flute", method: "build", ice: "none",
    color: "#a8304e", bubbles: true, garnish: [], taste: ["fruite", "petillant"], year: 1950, origin: "Bourgogne, France",
    ing: [[10, "ml", "Crème de cassis"], [120, "ml", "Champagne"]],
    steps: "Verser la crème de cassis au fond d'une flûte.\nCompléter doucement de champagne.",
    history: "La version festive du Kir du chanoine Kir de Dijon, où le champagne remplace le vin blanc aligoté. Avec une liqueur de framboise, on parle de Kir Impérial."
  },
  {
    id: "hugo", name: "Hugo Spritz", base: ["vin"], glass: "wine", method: "build", ice: "cubes",
    color: "#eef0c8", bubbles: true, garnish: ["mint", "lime-wheel"], taste: ["frais", "petillant", "herbace"], year: 2005, origin: "Haut-Adige, Italie",
    ing: [[120, "ml", "Prosecco"], [20, "ml", "Sirop de fleur de sureau"], [30, "ml", "Eau gazeuse"], [6, "feuille", "Menthe fraîche"], [1, "tranche", "Citron vert"]],
    steps: "Remplir un verre à vin de glaçons, de menthe et de citron vert.\nAjouter le sirop de sureau, le prosecco et l'eau gazeuse.\nRemuer doucement.",
    history: "Créé en 2005 par Roland Gruber, barman à Naturns dans le Tyrol du Sud. Plus floral et léger que l'Aperol Spritz, il a conquis les terrasses de toute l'Europe."
  },
  {
    id: "negroni-sbagliato", name: "Negroni Sbagliato", base: ["vin", "liqueur"], glass: "rocks", method: "build", ice: "cubes",
    color: "#c2302a", bubbles: true, garnish: ["orange-slice"], taste: ["amer", "petillant"], year: 1972, origin: "Milan, Italie",
    ing: [[30, "ml", "Campari"], [30, "ml", "Vermouth rouge"], [30, "ml", "Prosecco"]],
    steps: "Verser le Campari et le vermouth sur des glaçons.\nCompléter de prosecco et garnir d'une tranche d'orange.",
    history: "En 1972, au Bar Basso de Milan, Mirko Stocchetto attrape par erreur une bouteille de prosecco au lieu du gin : le Negroni « raté » (sbagliato) était né. Il est devenu viral en 2022 grâce à une vidéo de l'acteur Emma D'Arcy."
  },
  {
    id: "garibaldi", name: "Garibaldi", base: ["liqueur"], glass: "highball", method: "build", ice: "cubes",
    color: "#ef6a2a", color2: "#d8302a", foam: true, foamColor: "#f7b878", foamDepth: 7, garnish: ["orange-slice"], taste: ["amer", "fruite", "frais"], year: 1860, origin: "Italie",
    ing: [[45, "ml", "Campari"], [120, "ml", "Jus d'orange frais, battu pour le rendre mousseux"]],
    steps: "Verser le Campari sur des glaçons.\nPasser le jus d'orange au mixeur pour qu'il mousse, puis compléter le verre.",
    history: "Nommé d'après Giuseppe Garibaldi, héros de l'unification italienne : le Campari du Nord rencontre les oranges du Sud. Le rouge rappelle aussi les célèbres chemises rouges de ses troupes."
  },
  {
    id: "death-in-the-afternoon", name: "Death in the Afternoon", base: ["vin", "liqueur"], glass: "flute", method: "build", ice: "none",
    color: "#dfe6b8", bubbles: true, garnish: [], taste: ["herbace", "petillant", "fort"], year: 1935, origin: "Ernest Hemingway",
    ing: [[15, "ml", "Absinthe"], [120, "ml", "Champagne très frais"]],
    steps: "Verser l'absinthe dans une flûte.\nCompléter lentement de champagne jusqu'à ce que le mélange devienne opalescent.",
    history: "La recette d'Hemingway, publiée en 1935 dans un recueil de recettes de célébrités, porte le titre de son livre sur la tauromachie. Sa consigne : « en boire trois à cinq, lentement »."
  },
  {
    id: "bamboo", name: "Bamboo", base: ["vin"], glass: "coupe", method: "stir", ice: "none",
    color: "#ecd8a0", garnish: ["lemon-twist"], taste: ["herbace", "frais"], year: 1890, origin: "Yokohama, Japon",
    ing: [[45, "ml", "Xérès fino"], [45, "ml", "Vermouth dry"], [2, "trait", "Orange bitters"], [1, "trait", "Angostura bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et exprimer un zeste de citron.",
    history: "Créé dans les années 1890 par Louis Eppinger au Grand Hotel de Yokohama, au Japon. Peu alcoolisé et très sec, c'est l'apéritif idéal, redevenu à la mode avec le retour du xérès."
  },
  {
    id: "adonis", name: "Adonis", base: ["vin"], glass: "coupe", method: "stir", ice: "none",
    color: "#b8642a", garnish: ["orange-twist"], taste: ["herbace", "sucre"], year: 1884, origin: "New York, États-Unis",
    ing: [[45, "ml", "Xérès fino"], [45, "ml", "Vermouth rouge"], [2, "trait", "Orange bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et exprimer un zeste d'orange.",
    history: "Créé en 1884 au Waldorf-Astoria pour célébrer « Adonis », l'une des premières comédies musicales de Broadway à dépasser les 500 représentations."
  },
  {
    id: "sherry-cobbler", name: "Sherry Cobbler", base: ["vin"], glass: "highball", method: "shake", ice: "crushed",
    color: "#e8b05a", garnish: ["orange-slice", "berries", "mint"], taste: ["fruite", "frais"], year: 1838, origin: "États-Unis",
    ing: [[90, "ml", "Xérès amontillado"], [15, "ml", "Sirop de sucre"], [2, "tranche", "Orange"]],
    steps: "Secouer le xérès, le sirop et l'orange avec des glaçons.\nVerser sur de la glace pilée et garnir de fruits de saison et de menthe.\nServir avec une paille.",
    history: "La boisson la plus à la mode de l'Amérique des années 1840. Elle a popularisé la glace pilée et la paille ! Dickens la décrit avec émerveillement dans « Martin Chuzzlewit » en 1843."
  },
  {
    id: "pimms-cup", name: "Pimm's Cup", base: ["liqueur"], glass: "highball", method: "build", ice: "cubes",
    color: "#b8642a", bubbles: true, garnish: ["cucumber", "mint", "berries"], taste: ["fruite", "frais", "petillant"], year: 1840, origin: "Londres, Angleterre",
    ing: [[50, "ml", "Pimm's No. 1"], [150, "ml", "Limonade (soda au citron)"], [3, "tranche", "Concombre"], [2, "pièce", "Fraises coupées"], [1, "brin", "Menthe fraîche"]],
    steps: "Remplir un verre de glaçons, de concombre et de fraises.\nVerser le Pimm's et compléter de limonade.\nGarnir de menthe.",
    history: "James Pimm servait sa liqueur à base de gin dans son bar à huîtres de Londres dans les années 1840. Elle est aujourd'hui la boisson officielle du tournoi de Wimbledon : on en sert des dizaines de milliers chaque année."
  },
  {
    id: "amaretto-sour", name: "Amaretto Sour", base: ["liqueur", "whisky"], glass: "rocks", method: "shake", ice: "cubes",
    color: "#e8a44a", foam: true, garnish: ["lemon-twist", "cherry"], taste: ["sucre", "acide", "cremeux"], year: 1974, origin: "États-Unis",
    ing: [[45, "ml", "Amaretto"], [15, "ml", "Bourbon"], [30, "ml", "Jus de citron frais"], [1, "cuil. café", "Sirop de sucre"], [15, "ml", "Blanc d'œuf"]],
    steps: "Secouer tous les ingrédients sans glace, puis avec glace.\nFiltrer sur glace et garnir de citron et d'une cerise.",
    history: "Populaire dans les années 1970, il était souvent trop sucré. En 2012, le barman Jeffrey Morgenthaler l'a remis au goût du jour avec du bourbon : c'est sa version qui fait référence."
  },
  {
    id: "chartreuse-swizzle", name: "Chartreuse Swizzle", base: ["liqueur"], glass: "highball", method: "build", ice: "crushed",
    color: "#c2d872", garnish: ["mint", "nutmeg"], taste: ["herbace", "frais", "fruite"], year: 2002, origin: "San Francisco, États-Unis",
    ing: [[45, "ml", "Chartreuse verte"], [15, "ml", "Falernum"], [30, "ml", "Jus d'ananas"], [22.5, "ml", "Jus de citron vert frais"]],
    steps: "Verser les ingrédients sur de la glace pilée.\nFaire tourner un bâton swizzle jusqu'à ce que le verre se couvre de givre.\nGarnir de menthe et de muscade.",
    history: "Créé au début des années 2000 par Marco Dionysos à San Francisco pour un concours de la maison Chartreuse. Il prouve que cette liqueur des moines peut aussi se boire en long drink tropical."
  }
];
