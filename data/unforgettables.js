// IBA — « The Unforgettables » (les inoubliables)
// Format ingrédient : [quantité, unité, nom]. Quantité null = « compléter ».
export default [
  {
    id: "alexander", name: "Alexander", base: ["cognac"], glass: "coupe", method: "shake", ice: "none",
    color: "#c39a6b", foam: true, garnish: ["nutmeg"], taste: ["cremeux", "sucre"], year: 1915, origin: "New York, États-Unis",
    ing: [[30, "ml", "Cognac"], [30, "ml", "Crème de cacao brune"], [30, "ml", "Crème fraîche liquide"]],
    steps: "Verser tous les ingrédients dans un shaker rempli de glaçons.\nSecouer énergiquement puis filtrer dans une coupe refroidie.\nRâper un peu de noix de muscade sur le dessus.",
    history: "Né au début du XXe siècle à New York, il s'est d'abord préparé au gin. La version au cognac, longtemps appelée « Brandy Alexander », s'impose dans les années 1920 et devient le grand digestif crémeux de l'après-guerre."
  },
  {
    id: "americano", name: "Americano", base: ["liqueur"], glass: "rocks", method: "build", ice: "cubes",
    color: "#b8402c", bubbles: true, garnish: ["orange-slice", "lemon-twist"], taste: ["amer", "petillant", "frais"], year: 1860, origin: "Milan, Italie",
    ing: [[30, "ml", "Campari"], [30, "ml", "Vermouth rouge"], [null, "complément", "Eau gazeuse"]],
    steps: "Verser le Campari et le vermouth sur des glaçons.\nCompléter d'un trait d'eau gazeuse et remuer doucement.\nGarnir d'une demi-tranche d'orange et d'un zeste de citron.",
    history: "Descendant du « Milano-Torino » servi au Caffè Campari dans les années 1860, il aurait pris son nom des touristes américains qui l'adoraient. C'est le premier cocktail commandé par James Bond dans le roman Casino Royale."
  },
  {
    id: "angel-face", name: "Angel Face", base: ["gin", "cognac"], glass: "coupe", method: "shake", ice: "none",
    color: "#d9a55a", garnish: [], taste: ["fort", "fruite"], year: 1930, origin: "Londres, Angleterre",
    ing: [[30, "ml", "Gin"], [30, "ml", "Liqueur d'abricot (apricot brandy)"], [30, "ml", "Calvados"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Publié dans le Savoy Cocktail Book d'Harry Craddock en 1930. Sans agrume ni sucre ajouté, il repose sur l'accord du gin, du calvados et de l'abricot : un « visage d'ange » qui cache une belle puissance."
  },
  {
    id: "aviation", name: "Aviation", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#b9b3dc", garnish: ["cherry"], taste: ["acide", "herbace"], year: 1916, origin: "New York, États-Unis",
    ing: [[45, "ml", "Gin"], [15, "ml", "Liqueur de marasquin"], [15, "ml", "Jus de citron frais"], [1, "cuil. bar", "Crème de violette"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie et garnir d'une cerise.",
    history: "Créé par Hugo Ensslin, chef barman de l'hôtel Wallick à New York, et publié en 1916. La crème de violette, qui lui donne sa teinte de ciel, a disparu du marché pendant des décennies : le cocktail a été bu sans elle jusqu'à son retour en 2007."
  },
  {
    id: "between-the-sheets", name: "Between the Sheets", base: ["rhum", "cognac"], glass: "coupe", method: "shake", ice: "none",
    color: "#e2b266", garnish: ["lemon-twist"], taste: ["acide", "fort"], year: 1930, origin: "Paris, France",
    ing: [[30, "ml", "Rhum blanc"], [30, "ml", "Cognac"], [30, "ml", "Triple sec"], [20, "ml", "Jus de citron frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Cousin du Sidecar auquel on ajoute du rhum, il est souvent attribué à Harry MacElhone du Harry's New York Bar à Paris, dans l'entre-deux-guerres. Son nom un brin coquin a fait beaucoup pour sa réputation."
  },
  {
    id: "boulevardier", name: "Boulevardier", base: ["whisky"], glass: "rocks", method: "stir", ice: "big",
    color: "#8a2a1e", garnish: ["orange-twist"], taste: ["amer", "fort"], year: 1927, origin: "Paris, France",
    ing: [[45, "ml", "Bourbon ou rye whiskey"], [30, "ml", "Campari"], [30, "ml", "Vermouth rouge"]],
    steps: "Remuer tous les ingrédients avec des glaçons dans un verre à mélange.\nFiltrer sur un gros glaçon (ou dans une coupe).\nExprimer un zeste d'orange au-dessus du verre.",
    history: "Le « Negroni au whisky » est associé à Erskine Gwynne, écrivain américain installé à Paris qui éditait le magazine Boulevardier. On le trouve en 1927 dans « Barflies and Cocktails » de Harry MacElhone."
  },
  {
    id: "brandy-crusta", name: "Brandy Crusta", base: ["cognac"], glass: "coupe", method: "shake", ice: "none",
    color: "#d4943f", garnish: ["sugar-rim", "lemon-twist"], taste: ["acide", "fort"], year: 1850, origin: "La Nouvelle-Orléans, États-Unis",
    ing: [[52.5, "ml", "Cognac ou brandy"], [7.5, "ml", "Liqueur de marasquin"], [1, "cuil. bar", "Curaçao"], [15, "ml", "Jus de citron frais"], [7.5, "ml", "Sirop de sucre"], [2, "trait", "Bitter aromatique"]],
    steps: "Givrer le bord du verre de sucre et y disposer un long ruban de zeste de citron.\nSecouer tous les ingrédients avec des glaçons.\nFiltrer dans le verre préparé.",
    history: "Inventé dans les années 1850 par Joseph Santini au Jewel of the South, à La Nouvelle-Orléans, puis publié par Jerry Thomas en 1862. Avec sa croûte de sucre et son long zeste, c'est l'ancêtre direct du Sidecar."
  },
  {
    id: "casino", name: "Casino", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#ebe3b9", garnish: ["cherry", "lemon-twist"], taste: ["acide", "herbace"], year: 1916, origin: "New York, États-Unis",
    ing: [[40, "ml", "Old Tom gin"], [10, "ml", "Liqueur de marasquin"], [10, "ml", "Orange bitters"], [10, "ml", "Jus de citron frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.\nGarnir d'un zeste de citron et d'une cerise.",
    history: "Proche parent de l'Aviation sans violette, il figure chez Hugo Ensslin puis dans le Savoy Cocktail Book (1930). Un classique d'avant la Prohibition, sec et parfumé."
  },
  {
    id: "clover-club", name: "Clover Club", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#e46a86", foam: true, garnish: ["berries"], taste: ["fruite", "acide", "cremeux"], year: 1900, origin: "Philadelphie, États-Unis",
    ing: [[45, "ml", "Gin"], [15, "ml", "Sirop de framboise"], [15, "ml", "Jus de citron frais"], [3, "goutte", "Blanc d'œuf"]],
    steps: "Secouer une première fois sans glace (dry shake) pour monter le blanc d'œuf.\nAjouter des glaçons et secouer à nouveau.\nFiltrer dans une coupe et garnir de framboises.",
    history: "Il doit son nom au Clover Club, cercle d'avocats et de journalistes qui se réunissait à l'hôtel Bellevue-Stratford de Philadelphie à la fin du XIXe siècle. Tombé dans l'oubli, il est redevenu à la mode dans les années 2000."
  },
  {
    id: "daiquiri", name: "Daiquiri", base: ["rhum"], glass: "coupe", method: "shake", ice: "none",
    color: "#e9e7c6", garnish: ["lime-wheel"], taste: ["acide", "frais"], year: 1898, origin: "Daiquirí, Cuba",
    ing: [[60, "ml", "Rhum blanc"], [20, "ml", "Jus de citron vert frais"], [10, "ml", "Sirop de sucre"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Attribué à Jennings Cox, ingénieur américain travaillant dans les mines près de Daiquirí à la fin des années 1890. Popularisé à La Havane, notamment au Floridita, il est la base de dizaines de variantes."
  },
  {
    id: "dry-martini", name: "Dry Martini", base: ["gin"], glass: "martini", method: "stir", ice: "none",
    color: "#eef0e4", garnish: ["olive"], taste: ["fort", "herbace"], year: 1900, origin: "États-Unis",
    ing: [[60, "ml", "Gin"], [10, "ml", "Vermouth dry"]],
    steps: "Remuer le gin et le vermouth avec beaucoup de glace dans un verre à mélange.\nFiltrer dans un verre à martini refroidi.\nGarnir d'une olive ou d'un zeste de citron exprimé.",
    history: "Issu du Martinez à la fin du XIXe siècle, il est devenu de plus en plus sec au fil du XXe siècle. Il est l'emblème du cocktail élégant, de Churchill à Hemingway en passant par le cinéma hollywoodien."
  },
  {
    id: "gin-fizz", name: "Gin Fizz", base: ["gin"], glass: "highball", method: "shake", ice: "cubes",
    color: "#f1eed8", bubbles: true, garnish: ["lemon-slice"], taste: ["acide", "petillant", "frais"], year: 1876, origin: "États-Unis",
    ing: [[45, "ml", "Gin"], [30, "ml", "Jus de citron frais"], [10, "ml", "Sirop de sucre"], [null, "complément", "Eau gazeuse"]],
    steps: "Secouer le gin, le citron et le sirop avec des glaçons.\nFiltrer dans un verre highball avec glaçons.\nCompléter d'eau gazeuse et garnir d'une tranche de citron.",
    history: "Les « fizz » apparaissent dans l'édition 1876 du guide de Jerry Thomas. Ils deviennent la boisson de la fin de matinée en Amérique, au point que certains bars faisaient travailler des équipes entières de shakers."
  },
  {
    id: "hanky-panky", name: "Hanky Panky", base: ["gin"], glass: "coupe", method: "stir", ice: "none",
    color: "#7a2a1a", garnish: ["orange-twist"], taste: ["amer", "herbace", "fort"], year: 1903, origin: "Londres, Angleterre",
    ing: [[45, "ml", "Gin"], [45, "ml", "Vermouth rouge"], [7.5, "ml", "Fernet-Branca"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie et exprimer un zeste d'orange.",
    history: "Créé par Ada « Coley » Coleman, cheffe barmaid de l'American Bar du Savoy à Londres, pour l'acteur Charles Hawtrey qui voulait « quelque chose avec du punch ». En goûtant, il se serait exclamé : « That is the real hanky-panky! »"
  },
  {
    id: "john-collins", name: "John Collins", base: ["gin"], glass: "highball", method: "build", ice: "cubes",
    color: "#f2efd6", bubbles: true, garnish: ["lemon-slice", "cherry"], taste: ["acide", "petillant", "frais"], year: 1869, origin: "Londres, Angleterre",
    ing: [[45, "ml", "Gin"], [30, "ml", "Jus de citron frais"], [15, "ml", "Sirop de sucre"], [60, "ml", "Eau gazeuse"]],
    steps: "Verser le gin, le citron et le sirop dans un verre highball rempli de glaçons.\nCompléter d'eau gazeuse et remuer doucement.\nGarnir d'une tranche de citron et d'une cerise.",
    history: "On l'attribue à John Collins, maître d'hôtel du Limmer's Old House à Londres au XIXe siècle. Préparé à l'Old Tom gin, il est devenu le « Tom Collins », et les deux noms se mélangent depuis."
  },
  {
    id: "last-word", name: "Last Word", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#c8d58b", garnish: [], taste: ["herbace", "acide", "fort"], year: 1915, origin: "Detroit, États-Unis",
    ing: [[22.5, "ml", "Gin"], [22.5, "ml", "Chartreuse verte"], [22.5, "ml", "Liqueur de marasquin"], [22.5, "ml", "Jus de citron vert frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Servi au Detroit Athletic Club vers 1915, il a été oublié pendant des décennies. En 2004, Murray Stenson le ressort d'un vieux livre au Zig Zag Café de Seattle : c'est devenu l'un des symboles du renouveau des cocktails."
  },
  {
    id: "manhattan", name: "Manhattan", base: ["whisky"], glass: "coupe", method: "stir", ice: "none",
    color: "#8e3216", garnish: ["cherry"], taste: ["fort", "sucre"], year: 1874, origin: "New York, États-Unis",
    ing: [[50, "ml", "Rye whiskey"], [20, "ml", "Vermouth rouge"], [1, "trait", "Angostura bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons dans un verre à mélange.\nFiltrer dans une coupe refroidie et garnir d'une cerise.",
    history: "Associé au Manhattan Club de New York dans les années 1870. La légende d'une réception donnée par la mère de Winston Churchill ne tient pas (elle était alors en Angleterre), mais le cocktail est bien le grand classique du whisky."
  },
  {
    id: "martinez", name: "Martinez", base: ["gin"], glass: "coupe", method: "stir", ice: "none",
    color: "#9b3c1e", garnish: ["lemon-twist"], taste: ["sucre", "herbace"], year: 1887, origin: "Californie, États-Unis",
    ing: [[45, "ml", "Gin"], [45, "ml", "Vermouth rouge"], [1, "cuil. bar", "Liqueur de marasquin"], [2, "trait", "Orange bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie et garnir d'un zeste de citron.",
    history: "Considéré comme l'ancêtre du Martini, il apparaît dans les guides de Jerry Thomas (1887). San Francisco et la petite ville de Martinez, en Californie, se disputent sa paternité."
  },
  {
    id: "mary-pickford", name: "Mary Pickford", base: ["rhum"], glass: "coupe", method: "shake", ice: "none",
    color: "#f08e8e", garnish: ["cherry"], taste: ["fruite", "sucre"], year: 1920, origin: "La Havane, Cuba",
    ing: [[60, "ml", "Rhum blanc"], [60, "ml", "Jus d'ananas"], [1, "cuil. bar", "Liqueur de marasquin"], [10, "ml", "Grenadine"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie et garnir d'une cerise.",
    history: "Créé à La Havane dans les années 1920, en pleine Prohibition américaine, en l'honneur de Mary Pickford, star du cinéma muet en visite à Cuba."
  },
  {
    id: "monkey-gland", name: "Monkey Gland", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f19a4a", garnish: ["orange-twist"], taste: ["fruite", "herbace"], year: 1920, origin: "Paris, France",
    ing: [[50, "ml", "Gin"], [30, "ml", "Jus d'orange frais"], [2, "goutte", "Absinthe"], [2, "goutte", "Grenadine"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Imaginé par Harry MacElhone à Paris dans les années 1920. Son nom fait référence aux greffes de tissus de singe que pratiquait le docteur Serge Voronoff, censées rendre la jeunesse : un sujet de conversation très en vogue à l'époque."
  },
  {
    id: "negroni", name: "Negroni", base: ["gin"], glass: "rocks", method: "stir", ice: "big",
    color: "#b3242a", garnish: ["orange-slice"], taste: ["amer", "fort"], year: 1919, origin: "Florence, Italie",
    ing: [[30, "ml", "Gin"], [30, "ml", "Campari"], [30, "ml", "Vermouth rouge"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer sur un gros glaçon dans un verre old fashioned.\nGarnir d'une demi-tranche d'orange.",
    history: "Selon l'histoire la plus répandue, le comte Camillo Negroni aurait demandé vers 1919, au Caffè Casoni de Florence, que l'eau gazeuse de son Americano soit remplacée par du gin. Il est devenu l'un des cocktails les plus commandés au monde."
  },
  {
    id: "old-fashioned", name: "Old Fashioned", base: ["whisky"], glass: "rocks", method: "build", ice: "big",
    color: "#b5651d", garnish: ["orange-twist", "cherry"], taste: ["fort", "sucre"], year: 1880, origin: "Louisville, États-Unis",
    ing: [[45, "ml", "Bourbon ou rye whiskey"], [1, "pièce", "Morceau de sucre"], [3, "trait", "Angostura bitters"], [2, "trait", "Eau"]],
    steps: "Imbiber le sucre de bitters et d'eau dans le verre, puis l'écraser.\nAjouter un gros glaçon et le whisky, puis remuer longuement.\nGarnir d'un zeste d'orange et d'une cerise.",
    history: "C'est la forme originelle du « cocktail », défini dès 1806 comme un mélange d'alcool, de sucre, d'eau et de bitters. Quand les recettes se sont compliquées, les clients ont réclamé un cocktail « à l'ancienne ». Le Pendennis Club de Louisville revendique la version moderne."
  },
  {
    id: "paradise", name: "Paradise", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f2a33a", garnish: [], taste: ["fruite", "sucre"], year: 1930, origin: "Londres, Angleterre",
    ing: [[35, "ml", "Gin"], [20, "ml", "Liqueur d'abricot (apricot brandy)"], [15, "ml", "Jus d'orange frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Publié par Harry Craddock dans le Savoy Cocktail Book en 1930, ce cocktail fruité et lumineux a traversé le siècle sans jamais vraiment changer de recette."
  },
  {
    id: "planters-punch", name: "Planter's Punch", base: ["rhum"], glass: "highball", method: "shake", ice: "cubes",
    color: "#d9632b", color2: "#e9a24a", garnish: ["orange-slice", "cherry"], taste: ["fruite", "fort"], year: 1878, origin: "Jamaïque",
    ing: [[45, "ml", "Rhum jamaïcain"], [15, "ml", "Jus de citron vert frais"], [30, "ml", "Sirop de canne"], [3, "trait", "Angostura bitters"], [null, "complément", "Eau gazeuse (facultatif)"]],
    steps: "Secouer le rhum, le citron vert, le sirop et les bitters avec des glaçons.\nFiltrer dans un verre highball rempli de glaçons.\nCompléter éventuellement d'eau gazeuse et garnir d'orange et d'une cerise.",
    history: "Né dans les plantations jamaïcaines au XIXe siècle, il suit une vieille comptine : « un d'acide, deux de sucré, trois de fort, quatre de léger ». La maison Myers's en a fait une publicité inlassable."
  },
  {
    id: "porto-flip", name: "Porto Flip", base: ["vin", "cognac"], glass: "coupe", method: "shake", ice: "none",
    color: "#7a2333", foam: true, foamColor: "#c99a86", garnish: ["nutmeg"], taste: ["cremeux", "sucre"], year: 1862, origin: "Angleterre",
    ing: [[15, "ml", "Cognac"], [45, "ml", "Porto rouge"], [10, "ml", "Jaune d'œuf"]],
    steps: "Secouer énergiquement tous les ingrédients avec des glaçons.\nFiltrer dans une coupe et râper de la muscade.",
    history: "Les « flips » étaient à l'origine des boissons chaudes du XVIIe siècle, à base de bière, de rhum et d'œuf, mélangées au tisonnier brûlant. Jerry Thomas en publie des versions froides en 1862, dont cette version au porto."
  },
  {
    id: "ramos-fizz", name: "Ramos Fizz", base: ["gin"], glass: "highball", method: "shake", ice: "none",
    color: "#f5f2e6", foam: true, foamColor: "#fffaf0", bubbles: true, garnish: [], taste: ["cremeux", "acide", "petillant"], year: 1888, origin: "La Nouvelle-Orléans, États-Unis",
    ing: [[45, "ml", "Gin"], [15, "ml", "Jus de citron frais"], [15, "ml", "Jus de citron vert frais"], [30, "ml", "Sirop de sucre"], [60, "ml", "Crème fraîche liquide"], [30, "ml", "Blanc d'œuf"], [3, "trait", "Eau de fleur d'oranger"], [2, "goutte", "Extrait de vanille"], [null, "complément", "Eau gazeuse"]],
    steps: "Secouer longuement tous les ingrédients sans glace, puis avec glace.\nFiltrer dans un verre highball.\nCompléter doucement d'eau gazeuse pour faire monter la mousse.",
    history: "Inventé en 1888 par Henry C. Ramos à La Nouvelle-Orléans. Il fallait le secouer si longtemps que le bar employait une chaîne de « shaker boys » qui se passaient les shakers à tour de rôle."
  },
  {
    id: "rusty-nail", name: "Rusty Nail", base: ["whisky", "liqueur"], glass: "rocks", method: "build", ice: "big",
    color: "#c47a1e", garnish: ["lemon-twist"], taste: ["fort", "sucre"], year: 1937, origin: "Royaume-Uni / États-Unis",
    ing: [[45, "ml", "Scotch whisky"], [25, "ml", "Drambuie"]],
    steps: "Verser le whisky et le Drambuie sur un gros glaçon.\nRemuer doucement et garnir d'un zeste de citron.",
    history: "Le mélange scotch et Drambuie existe depuis les années 1930 sous divers noms. Il prend le nom de « clou rouillé » dans les années 1960 et devient la boisson fétiche du Rat Pack de Frank Sinatra."
  },
  {
    id: "sazerac", name: "Sazerac", base: ["cognac", "whisky"], glass: "rocks", method: "stir", ice: "none",
    color: "#a24a24", garnish: ["lemon-twist"], taste: ["fort", "herbace"], year: 1850, origin: "La Nouvelle-Orléans, États-Unis",
    ing: [[50, "ml", "Cognac (ou rye whiskey)"], [10, "ml", "Absinthe (pour rincer le verre)"], [1, "pièce", "Morceau de sucre"], [2, "trait", "Peychaud's bitters"]],
    steps: "Rincer un verre old fashioned refroidi avec l'absinthe et jeter l'excédent.\nDans un verre à mélange, dissoudre le sucre avec les bitters, ajouter le cognac et remuer avec de la glace.\nFiltrer dans le verre rincé, exprimer un zeste de citron et le retirer.",
    history: "Né dans les années 1850 à la Sazerac Coffee House de La Nouvelle-Orléans, avec les bitters du pharmacien Antoine Peychaud. Le phylloxéra ayant ravagé les vignes de cognac, le rye a pris le relais. C'est le cocktail officiel de la ville depuis 2008."
  },
  {
    id: "sidecar", name: "Sidecar", base: ["cognac"], glass: "coupe", method: "shake", ice: "none",
    color: "#e3a54a", garnish: ["sugar-rim"], taste: ["acide", "fort"], year: 1922, origin: "Paris ou Londres",
    ing: [[50, "ml", "Cognac"], [20, "ml", "Triple sec"], [20, "ml", "Jus de citron frais"]],
    steps: "Givrer éventuellement la coupe de sucre.\nSecouer tous les ingrédients avec des glaçons.\nFiltrer dans la coupe refroidie.",
    history: "Apparu juste après la Première Guerre mondiale, il est revendiqué par le Ritz de Paris comme par le Buck's Club de Londres. La légende parle d'un officier américain qui arrivait au bar dans le side-car d'une moto."
  },
  {
    id: "stinger", name: "Stinger", base: ["cognac", "liqueur"], glass: "coupe", method: "stir", ice: "none",
    color: "#e5d6a8", garnish: ["mint"], taste: ["frais", "fort"], year: 1890, origin: "New York, États-Unis",
    ing: [[50, "ml", "Cognac"], [20, "ml", "Crème de menthe blanche"]],
    steps: "Remuer les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Digestif de la haute société new-yorkaise à la fin du XIXe siècle, il était le dernier verre de la soirée. On le retrouve dans de nombreux films des années 1950, de « Kiss Me Kate » à « High Society »."
  },
  {
    id: "tuxedo", name: "Tuxedo", base: ["gin"], glass: "coupe", method: "stir", ice: "none",
    color: "#efeedd", garnish: ["cherry", "lemon-twist"], taste: ["herbace", "fort"], year: 1886, origin: "Tuxedo Park, New York",
    ing: [[30, "ml", "Old Tom gin"], [30, "ml", "Vermouth dry"], [0.5, "cuil. bar", "Liqueur de marasquin"], [0.25, "cuil. bar", "Absinthe"], [3, "trait", "Orange bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.\nGarnir d'une cerise et d'un zeste de citron.",
    history: "Né au Tuxedo Club, cercle très huppé de Tuxedo Park près de New York, dans les années 1880 : le même endroit qui a donné son nom au smoking à l'américaine."
  },
  {
    id: "vieux-carre", name: "Vieux Carré", base: ["whisky", "cognac"], glass: "rocks", method: "stir", ice: "big",
    color: "#93401c", garnish: ["orange-twist", "cherry"], taste: ["fort", "herbace"], year: 1938, origin: "La Nouvelle-Orléans, États-Unis",
    ing: [[30, "ml", "Rye whiskey"], [30, "ml", "Cognac"], [30, "ml", "Vermouth rouge"], [1, "cuil. bar", "Bénédictine"], [2, "trait", "Peychaud's bitters"]],
    steps: "Remuer tous les ingrédients avec des glaçons.\nFiltrer sur un gros glaçon.\nGarnir d'un zeste d'orange et d'une cerise.",
    history: "Créé en 1938 par Walter Bergeron, chef barman de l'hôtel Monteleone (aujourd'hui célèbre pour son Carousel Bar). Son nom désigne le quartier français de La Nouvelle-Orléans."
  },
  {
    id: "whiskey-sour", name: "Whiskey Sour", base: ["whisky"], glass: "rocks", method: "shake", ice: "cubes",
    color: "#e8c06a", foam: true, garnish: ["orange-slice", "cherry"], taste: ["acide", "cremeux"], year: 1862, origin: "États-Unis",
    ing: [[45, "ml", "Bourbon"], [25, "ml", "Jus de citron frais"], [20, "ml", "Sirop de sucre"], [20, "ml", "Blanc d'œuf (facultatif)"]],
    steps: "Avec le blanc d'œuf, secouer d'abord sans glace.\nAjouter des glaçons et secouer à nouveau.\nFiltrer sur glace et garnir d'une demi-tranche d'orange et d'une cerise.",
    history: "Publié par Jerry Thomas en 1862, le sour est l'une des plus anciennes familles de cocktails. La légende rattache les mélanges d'alcool et d'agrumes aux marins, qui recevaient des citrons contre le scorbut."
  },
  {
    id: "white-lady", name: "White Lady", base: ["gin"], glass: "coupe", method: "shake", ice: "none",
    color: "#f1efe1", foam: true, garnish: [], taste: ["acide", "frais"], year: 1929, origin: "Paris, France",
    ing: [[40, "ml", "Gin"], [30, "ml", "Triple sec"], [20, "ml", "Jus de citron frais"]],
    steps: "Secouer tous les ingrédients avec des glaçons.\nFiltrer dans une coupe refroidie.",
    history: "Harry MacElhone l'a d'abord créé en 1919 à Londres avec de la crème de menthe. En 1929, au Harry's Bar de Paris, il remplace la menthe par du gin : c'est cette version que l'on boit aujourd'hui."
  }
];
