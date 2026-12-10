# Illustrations Canva : où on en est

**108 / 177** cocktails illustrés (dossier `images/`), 69 restants.

## Déjà générés dans Canva, pas encore intégrés à l'app
Ids Canva en fin de `media.txt` :
sloe-gin-fizz, dirty-martini, white-russian, screwdriver.
→ Les placer dans les emplacements, exporter, puis lancer `dl.py` et `sync.sh`.

## À générer (ordre de `prompts.json`)
sloe-gin-fizz dirty-martini white-russian screwdriver harvey-wallbanger salty-dog kamikaze pornstar-martini appletini caipiroska blue-lagoon painkiller jungle-bird hurricane el-presidente hotel-nacional air-mail queens-park-swizzle ti-punch planteur blue-hawaii nuclear-daiquiri corn-n-oil batida-de-coco el-diablo batanga oaxaca-old-fashioned division-bell siesta mezcal-mule bloody-maria rob-roy blood-and-sand bobby-burns brooklyn ward-eight gold-rush brown-derby old-pal scofflaw godfather hot-toddy whisky-highball remember-the-maine red-hook jack-rose champs-elysees japanese-cocktail pisco-punch chilcano kir-royal hugo negroni-sbagliato garibaldi death-in-the-afternoon bamboo adonis sherry-cobbler pimms-cup amaretto-sour chartreuse-swizzle nojito shirley-temple virgin-colada virgin-mary roy-rogers arnold-palmer cucumber-cooler virgin-sunrise

Ajustements de prompt à prévoir :
- harvey-wallbanger, salty-dog, kamikaze, appletini : relancer (refusés à cause de la limite de débit).
- pornstar-martini : ne pas citer le nom (filtre Canva). Décrire « passion fruit and vanilla vodka martini ».

## Méthode
1. `generate-image`, ratio PORTRAIT_4_5, gabarit de prompt de `prompts.json`.
   Limite de débit Canva : environ 4 à 9 générations par fenêtre, procéder par petits lots.
2. Design de travail Canva **DAHdWJqJ-Wo**, pages 9 à 32 : 24 emplacements.
   Leurs locators sont dans `slots24.txt`.
   `python3 ops.py id1,id2,…` génère les opérations `update_fill` (ordre des emplacements).
3. Ouvrir une transaction, appliquer `edit-design` (page_index 9), puis commit.
   Exporter en PNG, largeur 1000, sur les pages utilisées.
4. `lasturls.py u.txt`, puis `dl.py ids u.txt`, puis `sheet.py ids planche.png` (vérification visuelle), puis `sync.sh`.
   `dl.py` et `sync.sh` attendent des chemins de scratchpad : à adapter.
