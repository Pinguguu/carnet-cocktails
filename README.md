# Le Carnet · cocktails

Web app installable (PWA) pour garder sous la main les classiques IBA et ses propres créations.

## Fonctionnalités

- **177 cocktails** : les 91 de la liste IBA (Inoubliables, Classiques contemporains, Nouvelle ère), 78 grands classiques et classiques modernes, et 8 sans alcool. Chacun a sa recette, sa préparation, son histoire et une illustration façon encre et aquarelle.
- **Tout est modifiable** : on peut éditer un classique (et rétablir l'original), le masquer, ou en tirer une variante.
- **Carnet de création** : versions successives archivées automatiquement, notes de dégustation sur 5, inspiration, photo.
- **Recherche et filtres** : par nom ou ingrédient, catégorie, spiritueux, goût, verre, technique, favoris.
- **Calculateur** : de 1 à 50 verres, conversion ml / cl / oz, et dose d'eau pour préparer un batch à l'avance.
- **Impression** d'une fiche, et **carte de bar** personnalisée avec des prix.
- **Hors ligne** et **sans compte** : les données restent sur l'appareil (IndexedDB), avec export et import d'une sauvegarde JSON.

## Lancer en local

Aucune dépendance ni étape de build :

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Structure

- `data/` : les recettes, un fichier par catégorie (une entrée = un objet ; ingrédients au format `[quantité, unité, nom]`).
- `js/visual.js` : le générateur d'illustrations SVG style encre et aquarelle (verre, liquide, glace, garnitures).
- `js/store.js` / `js/db.js` : les données utilisateur, stockées dans IndexedDB.
- `js/views/` : les écrans (liste, fiche, édition, carte, réglages).
- `sw.js` : le cache hors ligne. Pense à incrémenter `VERSION` à chaque mise en ligne.

## Hébergement

C'est un site statique : il suffit d'activer GitHub Pages (branche `main`, dossier racine).
