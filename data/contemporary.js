// IBA — « Contemporary Classics » (classiques contemporains)
export default [
  {
    id: "bellini", name: "Bellini", base: ["vin"], glass: "flute", method: "build", ice: "none",
    color: "#f6c5a0", bubbles: true, garnish: [], taste: ["fruite", "petillant"], year: 1948, origin: "Venise, Italie",
    ing: [[100, "ml", "Prosecco"], [50, "ml", "Purée de pêche blanche"]],
    steps: "Verser la purée de pêche bien froide dans une flûte.\nCompléter doucement de prosecco et remuer délicatement.",
    history: "Créé en 1948 par Giuseppe Cipriani au Harry's Bar de Venise. Sa teinte rosée lui rappelait la toge d'un saint peint par Giovanni Bellini, d'où son nom."
  },
  {
    id: "black-russian", name: "Black Russian", base: ["vodka", "liqueur"], glass: "rocks", method: "build", ice: "cubes",
    color: "#2b1710", garnish: [], taste: ["sucre", "fort"], year: 1949, origin: "Bruxelles, Belgique",
    ing: [[50, "ml", "Vodka"], [20, "ml", "Liqueur de café"]],
    steps: "Verser la vodka puis la liqueur de café sur des glaçons.\nRemuer doucement.",
    history: "Créé en 1949 par Gustave Tops à l'hôtel Métropole de Bruxelles pour Perle Mesta, ambassadrice des États-Unis au Luxembourg. Ajoutez-y de la crème : vous obtenez le White Russian, la boisson de « The Big Lebowski »."
  },
  {
    id: "bloody-mary", name: "Bloody Mary", base: ["vodka"], glass: "highball", method: "build", ice: "cubes",
    color: "#b3261e", garnish: ["celery", "lemon-slice"], taste: ["epice", "acide"], year: 1921, origin: "Paris / New York",
    ing: [[45, "ml", "Vodka"], [90, "ml", "Jus de tomate"], [15, "ml", "Jus de citron frais"], [2, "trait", "Sauce Worcestershire"], [2, "trait", "Tabasco"], [1, "pincée", "Sel de céleri"], [1, "pincée", "Poivre noir"]],
    steps: "Verser tous les ingrédients dans un verre à mélange avec de la glace.\nFaire rouler le mélange d'un verre à l'autre (sans secouer) pour garder la texture de la tomate.\nServir sur glace avec une branche de céleri et un quartier de citron.",
    history: "Fernand Petiot affirmait l'avoir créé au Harry's New York Bar de Paris au début des années 1920, avant de l'importer au King Cole Bar de l'hôtel St. Regis à New York. Il reste le grand cocktail du brunch."
  },
  {
    id: "caipirinha", name: "Caipirinha", base: ["cachaca"], glass: "rocks", method: "muddle", ice: "crushed",
    color: "#e5ecb8", garnish: ["lime-wedge"], taste: ["acide", "frais", "fort"], year: 1918, origin: "São Paulo, Brésil",
    ing: [[60, "ml", "Cachaça"], [0.5, "pièce", "Citron vert coupé en quartiers"], [4, "cuil. café", "Sucre blanc"]],
    steps: "Écraser les quartiers de citron vert avec le sucre au fond du verre.\nRemplir de glace pilée et ajouter la cachaça.\nRemuer.",
    history: "Elle viendrait de l'État de São Paulo au début du XXe siècle, où un mélange de citron, d'ail et de miel était donné contre la grippe espagnole. Débarrassée de l'ail, elle est devenue le cocktail national du Brésil."
  },
  {
    id: "champagne-cocktail", name: "Champagne Cocktail", base: ["vin", "cognac"], glass: "flute", method: "build", ice: "none",
    color: "#f2d27a", bubbles: true, garnish: ["orange-twist", "cherry"], taste: ["petillant", "fort"], year: 1862, origin: "États-Unis",
    ing: [[90, "ml", "Champagne"], [10, "ml", "Cognac"], [2, "trait", "Angostura bitters"], [1, "pièce", "Morceau de sucre"]],
    steps: "Imbiber le morceau de sucre de bitters et le déposer dans une flûte.\nAjouter le cognac puis compléter doucement de champagne.\nGarnir d'un zeste d'orange et d'une cerise.",
    history: "Déjà présent dans le livre de Jerry Thomas en 1862, il est le cocktail chic par excellence. On le voit dans « Casablanca », où les personnages le boivent dans le café de Rick."
  },
  {
    id: "corpse-reviver-2", name: "Corpse Reviver #2", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f0e6c0", garnish: ["orange-twist"], taste: ["acide", "herbace"], year: 1930, origin: "Londres, Angleterre",
    ing: [[30, "ml", "Gin"], [30, "ml", "Cointreau"], [30, "ml", "Lillet blanc"], [30, "ml", "Jus de citron frais"], [1, "trait", "Absinthe"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie et garnir d'un zeste d'orange.",
    history: "Les « réanimateurs de cadavre » étaient des remèdes contre la gueule de bois. Harry Craddock avertit dans le Savoy Cocktail Book (1930) : « Quatre de ces cocktails bus coup sur coup suffiront à faire repartir le cadavre. »"
  },
  {
    id: "cosmopolitan", name: "Cosmopolitan", base: ["vodka"], glass: "martini", method: "shake", ice: "none",
    color: "#e0446a", garnish: ["lime-wheel"], taste: ["fruite", "acide"], year: 1987, origin: "Miami / New York, États-Unis",
    ing: [[40, "ml", "Vodka citron"], [15, "ml", "Cointreau"], [15, "ml", "Jus de citron vert frais"], [30, "ml", "Jus de cranberry"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans un verre à martini refroidi.\nGarnir d'une rondelle de citron vert.",
    history: "Plusieurs barmen le revendiquent, de Cheryl Cook à Miami à Toby Cecchini au restaurant Odeon de New York à la fin des années 1980. La série « Sex and the City » en a fait l'emblème des années 1990."
  },
  {
    id: "cuba-libre", name: "Cuba Libre", base: ["rhum"], glass: "highball", method: "build", ice: "cubes",
    color: "#3d1c0e", bubbles: true, garnish: ["lime-wedge"], taste: ["sucre", "petillant", "frais"], year: 1900, origin: "La Havane, Cuba",
    ing: [[50, "ml", "Rhum blanc"], [120, "ml", "Cola"], [10, "ml", "Jus de citron vert frais"]],
    steps: "Verser le rhum et le citron vert dans un verre highball rempli de glaçons.\nCompléter de cola et garnir d'un quartier de citron vert.",
    history: "Né vers 1900 à La Havane, juste après la guerre d'indépendance cubaine, quand le cola est arrivé avec les soldats américains. Le toast « ¡Por Cuba libre! » lui a donné son nom."
  },
  {
    id: "french-75", name: "French 75", base: ["gin", "vin"], glass: "flute", method: "shake", ice: "none",
    color: "#f4ecc2", bubbles: true, garnish: ["lemon-twist"], taste: ["petillant", "acide"], year: 1915, origin: "Paris, France",
    ing: [[30, "ml", "Gin"], [15, "ml", "Jus de citron frais"], [15, "ml", "Sirop de sucre"], [60, "ml", "Champagne"]],
    steps: "Secouer le gin, le citron et le sirop avec des glaçons.\nFiltrer dans une flûte et compléter de champagne.",
    history: "Il doit son nom au canon de 75 mm de l'armée française pendant la Première Guerre mondiale, tant sa puissance est redoutable. On le trouve chez Harry MacElhone dans les années 1920, puis au Savoy."
  },
  {
    id: "french-connection", name: "French Connection", base: ["cognac", "liqueur"], glass: "rocks", method: "build", ice: "cubes",
    color: "#b0621f", garnish: [], taste: ["sucre", "fort"], year: 1971, origin: "États-Unis",
    ing: [[35, "ml", "Cognac"], [35, "ml", "Amaretto"]],
    steps: "Verser le cognac et l'amaretto sur des glaçons.\nRemuer doucement.",
    history: "Ce digestif tout simple doit son nom au film de William Friedkin sorti en 1971, avec Gene Hackman. C'est un cousin du Godfather (whisky et amaretto)."
  },
  {
    id: "golden-dream", name: "Golden Dream", base: ["liqueur"], glass: "coupe", method: "shake", ice: "none",
    color: "#f5d76e", foam: true, garnish: [], taste: ["cremeux", "sucre", "fruite"], year: 1960, origin: "Miami, États-Unis",
    ing: [[20, "ml", "Galliano"], [20, "ml", "Triple sec"], [20, "ml", "Jus d'orange frais"], [10, "ml", "Crème fraîche liquide"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Attribué à Raimundo Alvarez, barman de l'Old King Cole Bar de Miami dans les années 1960, qui l'aurait créé pour l'actrice Joan Crawford. C'est un dessert à boire typique des années disco."
  },
  {
    id: "grasshopper", name: "Grasshopper", base: ["liqueur"], glass: "coupe", method: "shake", ice: "none",
    color: "#8fd19e", foam: true, foamColor: "#e6f5e4", garnish: ["mint"], taste: ["cremeux", "sucre", "frais"], year: 1918, origin: "La Nouvelle-Orléans, États-Unis",
    ing: [[20, "ml", "Crème de menthe verte"], [20, "ml", "Crème de cacao blanche"], [20, "ml", "Crème fraîche liquide"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et garnir d'une feuille de menthe.",
    history: "Créé par Philip Guichet, propriétaire du bar Tujague's à La Nouvelle-Orléans, vers 1918. La « sauterelle » est devenue le digestif sucré préféré du sud des États-Unis dans les années 1950."
  },
  {
    id: "hemingway-special", name: "Hemingway Special", base: ["rhum"], glass: "coupe", method: "shake", ice: "none",
    color: "#f0e2c8", garnish: ["grapefruit"], taste: ["acide", "amer", "frais"], year: 1932, origin: "La Havane, Cuba",
    ing: [[60, "ml", "Rhum blanc"], [40, "ml", "Jus de pamplemousse"], [15, "ml", "Liqueur de marasquin"], [15, "ml", "Jus de citron vert frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Au Floridita de La Havane, Constantino Ribalaigua adapte le daiquiri pour Ernest Hemingway, qui le voulait sans sucre et avec double dose de rhum. On l'appelle aussi « Papa Doble »."
  },
  {
    id: "horses-neck", name: "Horse's Neck", base: ["cognac"], glass: "highball", method: "build", ice: "cubes",
    color: "#d8a855", bubbles: true, garnish: ["lemon-twist"], taste: ["petillant", "frais"], year: 1890, origin: "États-Unis",
    ing: [[40, "ml", "Cognac"], [120, "ml", "Ginger ale"], [2, "trait", "Angostura bitters (facultatif)"]],
    steps: "Disposer un long ruban de zeste de citron en spirale dans le verre.\nAjouter des glaçons, le cognac, puis compléter de ginger ale.",
    history: "Dans les années 1890, c'était une boisson sans alcool : du ginger ale avec un long zeste de citron qui pendait comme le cou d'un cheval. On y a ensuite ajouté du cognac, et elle est devenue la boisson des officiers de la Royal Navy."
  },
  {
    id: "irish-coffee", name: "Irish Coffee", base: ["whisky"], glass: "irish", method: "build", ice: "none",
    color: "#2e1a10", foam: true, foamColor: "#f4ecd8", foamDepth: 16, garnish: [], taste: ["cremeux", "sucre"], year: 1943, origin: "Foynes, Irlande",
    ing: [[50, "ml", "Whiskey irlandais"], [120, "ml", "Café chaud"], [1, "cuil. café", "Sucre roux"], [50, "ml", "Crème fraîche légèrement fouettée"]],
    steps: "Réchauffer le verre à l'eau chaude.\nDissoudre le sucre dans le café chaud, puis ajouter le whiskey.\nFaire couler délicatement la crème sur le dos d'une cuillère pour qu'elle flotte.",
    history: "Joe Sheridan l'a imaginé en 1943 à Foynes, en Irlande, pour réchauffer des passagers transatlantiques bloqués par la météo. Le journaliste Stanton Delaplane l'a fait connaître au Buena Vista Café de San Francisco en 1952."
  },
  {
    id: "kir", name: "Kir", base: ["vin", "liqueur"], glass: "wine", method: "build", ice: "none",
    color: "#c4486a", garnish: [], taste: ["fruite", "frais"], year: 1945, origin: "Dijon, France",
    ing: [[90, "ml", "Vin blanc sec (aligoté)"], [10, "ml", "Crème de cassis"]],
    steps: "Verser la crème de cassis dans un verre à vin.\nCompléter de vin blanc bien frais.",
    history: "Le chanoine Félix Kir, maire de Dijon après la Seconde Guerre mondiale, servait le « blanc-cassis » lors de toutes ses réceptions pour promouvoir les produits bourguignons. Au champagne, il devient le Kir Royal."
  },
  {
    id: "long-island-iced-tea", name: "Long Island Iced Tea", base: ["vodka", "gin", "rhum", "tequila"], glass: "highball", method: "build", ice: "cubes",
    color: "#7a3a1a", color2: "#a0542a", bubbles: true, garnish: ["lemon-slice"], taste: ["fort", "sucre"], year: 1972, origin: "Long Island, États-Unis",
    ing: [[15, "ml", "Vodka"], [15, "ml", "Tequila"], [15, "ml", "Rhum blanc"], [15, "ml", "Gin"], [15, "ml", "Cointreau"], [25, "ml", "Jus de citron frais"], [30, "ml", "Sirop de sucre"], [null, "complément", "Cola"]],
    steps: "Verser tous les ingrédients sauf le cola dans un verre highball rempli de glaçons.\nCompléter d'un trait de cola pour la couleur de thé.\nRemuer et garnir d'une tranche de citron.",
    history: "Robert « Rosebud » Butt affirme l'avoir inventé en 1972 à l'Oak Beach Inn, sur Long Island. Malgré son nom, il ne contient pas une goutte de thé : seulement cinq alcools blancs et un trait de cola."
  },
  {
    id: "mai-tai", name: "Mai Tai", base: ["rhum"], glass: "rocks", method: "shake", ice: "crushed",
    color: "#c8742a", color2: "#e8a85a", garnish: ["mint", "lime-wheel"], taste: ["fruite", "fort", "acide"], year: 1944, origin: "Oakland, États-Unis",
    ing: [[30, "ml", "Rhum ambré jamaïcain"], [30, "ml", "Rhum agricole de Martinique"], [15, "ml", "Curaçao orange"], [15, "ml", "Sirop d'orgeat"], [30, "ml", "Jus de citron vert frais"], [7.5, "ml", "Sirop de sucre"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nVerser sur de la glace pilée dans un verre old fashioned.\nGarnir d'un brin de menthe et d'une écorce de citron vert.",
    history: "Victor Bergeron, alias Trader Vic, l'a créé en 1944 à Oakland. Une amie tahitienne se serait écriée en le goûtant « Maita'i roa ae ! », ce qui veut dire « hors de ce monde ». Son rival Don the Beachcomber en revendiquait aussi la paternité."
  },
  {
    id: "margarita", name: "Margarita", base: ["tequila"], glass: "coupe", method: "shake", ice: "none",
    color: "#e8eab8", garnish: ["salt-rim", "lime-wheel"], taste: ["acide", "frais"], year: 1938, origin: "Mexique",
    ing: [[50, "ml", "Tequila"], [20, "ml", "Triple sec"], [15, "ml", "Jus de citron vert frais"]],
    steps: "Givrer la moitié du bord du verre de sel.\nSecouer tous les ingrédients avec des glaçons.\nFiltrer dans le verre préparé.",
    history: "Les prétendants à son invention se comptent par dizaines, de Carlos « Danny » Herrera vers 1938 à Margarita Sames à Acapulco en 1948. C'est sans doute une version mexicaine du « Daisy » : margarita veut justement dire marguerite."
  },
  {
    id: "mimosa", name: "Mimosa", base: ["vin"], glass: "flute", method: "build", ice: "none",
    color: "#f7b733", bubbles: true, garnish: ["orange-twist"], taste: ["fruite", "petillant"], year: 1925, origin: "Paris, France",
    ing: [[75, "ml", "Champagne"], [75, "ml", "Jus d'orange frais"]],
    steps: "Verser le jus d'orange dans une flûte.\nCompléter doucement de champagne bien frais.",
    history: "Attribué à Frank Meier, barman du Ritz de Paris, vers 1925, et nommé d'après la fleur jaune du mimosa. Son cousin anglais, le Buck's Fizz, est né en 1921 à Londres."
  },
  {
    id: "mint-julep", name: "Mint Julep", base: ["whisky"], glass: "julep", method: "muddle", ice: "crushed",
    color: "#d4a04a", garnish: ["mint"], taste: ["frais", "fort", "herbace"], year: 1800, origin: "Virginie / Kentucky, États-Unis",
    ing: [[60, "ml", "Bourbon"], [4, "brin", "Menthe fraîche"], [1, "cuil. café", "Sucre en poudre"], [2, "cuil. café", "Eau"]],
    steps: "Presser délicatement la menthe avec le sucre et l'eau au fond de la timbale.\nRemplir de glace pilée, ajouter le bourbon et remuer jusqu'à ce que la timbale se givre.\nCouronner de glace pilée et d'un gros bouquet de menthe.",
    history: "Bu dans les plantations de Virginie dès le XVIIIe siècle, souvent le matin comme remontant. C'est la boisson officielle du Kentucky Derby depuis 1938 : il s'en sert plus de 100 000 pendant le week-end de la course."
  },
  {
    id: "mojito", name: "Mojito", base: ["rhum"], glass: "highball", method: "muddle", ice: "cubes",
    color: "#e9f2d8", bubbles: true, garnish: ["mint", "lime-wedge"], taste: ["frais", "acide", "herbace", "petillant"], year: 1930, origin: "La Havane, Cuba",
    ing: [[45, "ml", "Rhum blanc"], [20, "ml", "Jus de citron vert frais"], [6, "feuille", "Menthe fraîche"], [2, "cuil. café", "Sucre blanc"], [null, "complément", "Eau gazeuse"]],
    steps: "Presser doucement la menthe avec le sucre et le citron vert dans le verre.\nAjouter le rhum et des glaçons, puis compléter d'eau gazeuse.\nRemuer et garnir d'un brin de menthe et de citron vert.",
    history: "On lui prête un ancêtre du XVIe siècle, « El Draque », associé au corsaire Francis Drake. Le mojito moderne s'impose à La Havane dans les années 1930, notamment à la Bodeguita del Medio."
  },
  {
    id: "moscow-mule", name: "Moscow Mule", base: ["vodka"], glass: "mug", method: "build", ice: "cubes",
    color: "#e8dcb0", bubbles: true, garnish: ["lime-wedge", "mint"], taste: ["epice", "frais", "petillant"], year: 1941, origin: "Los Angeles, États-Unis",
    ing: [[45, "ml", "Vodka"], [120, "ml", "Ginger beer"], [10, "ml", "Jus de citron vert frais"]],
    steps: "Remplir un mug en cuivre de glaçons.\nVerser la vodka et le citron vert, puis compléter de ginger beer.\nGarnir d'un quartier de citron vert.",
    history: "Né en 1941 au Cock 'n' Bull de Los Angeles, d'une alliance entre un importateur de vodka, un fabricant de ginger beer et une vendeuse de mugs en cuivre qui cherchaient tous à écouler leurs stocks. Un coup marketing réussi."
  },
  {
    id: "pina-colada", name: "Piña Colada", base: ["rhum"], glass: "hurricane", method: "blend", ice: "crushed",
    color: "#f5ecd0", garnish: ["pineapple", "cherry"], taste: ["cremeux", "fruite", "sucre"], year: 1954, origin: "San Juan, Porto Rico",
    ing: [[50, "ml", "Rhum blanc"], [30, "ml", "Crème de coco"], [50, "ml", "Jus d'ananas"]],
    steps: "Mixer tous les ingrédients avec de la glace pilée jusqu'à obtenir une texture lisse.\nVerser dans un verre hurricane.\nGarnir d'un morceau d'ananas et d'une cerise.",
    history: "Le Caribe Hilton de San Juan attribue sa création en 1954 à son barman Ramón « Monchito » Marrero. Elle est devenue la boisson officielle de Porto Rico en 1978."
  },
  {
    id: "rose", name: "Rose", base: ["liqueur"], glass: "coupe", method: "stir", ice: "none",
    color: "#f3b6c2", garnish: ["cherry"], taste: ["fruite", "herbace"], year: 1920, origin: "Paris, France",
    ing: [[20, "ml", "Kirsch"], [40, "ml", "Vermouth dry"], [3, "trait", "Sirop de fraise"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Attribué à Johnny Mitta, barman de l'hôtel Chatham à Paris dans les années 1920. Ce cocktail délicat et peu alcoolisé est l'un des rares grands classiques à base de vermouth."
  },
  {
    id: "sea-breeze", name: "Sea Breeze", base: ["vodka"], glass: "highball", method: "build", ice: "cubes",
    color: "#f08a86", color2: "#d03a5a", garnish: ["lime-wedge"], taste: ["fruite", "frais", "acide"], year: 1970, origin: "États-Unis",
    ing: [[40, "ml", "Vodka"], [120, "ml", "Jus de cranberry"], [30, "ml", "Jus de pamplemousse"]],
    steps: "Verser la vodka et le jus de cranberry sur des glaçons.\nAjouter le jus de pamplemousse sur le dessus.\nGarnir d'un quartier de citron vert.",
    history: "Une première version des années 1920 mariait gin et grenadine. La version moderne à la vodka et à la cranberry est née dans les années 1970, poussée par les producteurs de cranberry américains."
  },
  {
    id: "sex-on-the-beach", name: "Sex on the Beach", base: ["vodka"], glass: "highball", method: "build", ice: "cubes",
    color: "#f39050", color2: "#b8243a", garnish: ["orange-slice"], taste: ["fruite", "sucre"], year: 1987, origin: "Floride, États-Unis",
    ing: [[40, "ml", "Vodka"], [20, "ml", "Liqueur de pêche"], [40, "ml", "Jus d'orange"], [40, "ml", "Jus de cranberry"]],
    steps: "Verser tous les ingrédients sur des glaçons dans un verre highball.\nRemuer doucement et garnir d'une demi-tranche d'orange.",
    history: "Né en Floride en 1987, lors d'un concours organisé pour promouvoir une liqueur de pêche auprès des étudiants en vacances de printemps. Son nom a fait le reste."
  },
  {
    id: "singapore-sling", name: "Singapore Sling", base: ["gin"], glass: "hurricane", method: "shake", ice: "cubes",
    color: "#e8708a", foam: true, foamColor: "#f6c9cf", garnish: ["pineapple", "cherry"], taste: ["fruite", "sucre", "herbace"], year: 1915, origin: "Singapour",
    ing: [[30, "ml", "Gin"], [15, "ml", "Liqueur de cerise (Cherry Heering)"], [7.5, "ml", "Cointreau"], [7.5, "ml", "Bénédictine"], [120, "ml", "Jus d'ananas"], [15, "ml", "Jus de citron vert frais"], [10, "ml", "Grenadine"], [1, "trait", "Angostura bitters"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans un verre hurricane rempli de glaçons.\nGarnir d'ananas et d'une cerise.",
    history: "Créé vers 1915 par Ngiam Tong Boon au Long Bar de l'hôtel Raffles à Singapour. Sa couleur rose ressemblait à un jus de fruits, ce qui permettait aux femmes, qui ne pouvaient pas boire d'alcool en public, d'en commander."
  },
  {
    id: "tequila-sunrise", name: "Tequila Sunrise", base: ["tequila"], glass: "highball", method: "build", ice: "cubes",
    color: "#f8b040", color2: "#c4182b", garnish: ["orange-slice", "cherry"], taste: ["fruite", "sucre"], year: 1972, origin: "Sausalito, États-Unis",
    ing: [[45, "ml", "Tequila"], [90, "ml", "Jus d'orange frais"], [15, "ml", "Grenadine"]],
    steps: "Verser la tequila et le jus d'orange sur des glaçons.\nVerser la grenadine lentement : elle tombe au fond et dessine le lever de soleil.\nNe pas remuer.",
    history: "La version moderne vient du bar Trident de Sausalito au début des années 1970. Elle a suivi les Rolling Stones pendant leur tournée américaine de 1972 avant que les Eagles en fassent une chanson."
  },
  {
    id: "vesper", name: "Vesper", base: ["gin", "vodka"], glass: "martini", method: "shake", ice: "none",
    color: "#eef0dc", garnish: ["lemon-twist"], taste: ["fort", "herbace"], year: 1953, origin: "Roman de Ian Fleming",
    ing: [[45, "ml", "Gin"], [15, "ml", "Vodka"], [7.5, "ml", "Lillet blanc"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans un verre à martini refroidi.\nGarnir d'un long zeste de citron.",
    history: "Imaginé par Ian Fleming dans Casino Royale (1953) : James Bond le commande, puis le nomme d'après Vesper Lynd. Le Kina Lillet d'origine n'existe plus, on utilise aujourd'hui le Lillet blanc."
  },
  {
    id: "zombie", name: "Zombie", base: ["rhum"], glass: "tiki", method: "shake", ice: "crushed",
    color: "#c8582a", garnish: ["mint", "umbrella"], taste: ["fort", "fruite", "epice"], year: 1934, origin: "Hollywood, États-Unis",
    ing: [[45, "ml", "Rhum ambré jamaïcain"], [45, "ml", "Rhum doré de Porto Rico"], [30, "ml", "Rhum Demerara 151 proof"], [20, "ml", "Jus de citron vert frais"], [15, "ml", "Falernum"], [15, "ml", "« Donn's mix » (pamplemousse et sirop de cannelle)"], [1, "cuil. bar", "Grenadine"], [6, "goutte", "Pastis ou absinthe"], [1, "trait", "Angostura bitters"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nVerser dans un mug tiki rempli de glace pilée.\nGarnir d'un brin de menthe.",
    history: "Créé en 1934 par Donn Beach au Don the Beachcomber d'Hollywood. Il était si puissant que le bar limitait chaque client à deux verres. Sa recette est restée secrète pendant des décennies."
  }
];
