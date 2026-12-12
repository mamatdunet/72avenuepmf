# Austerlitz vu du ciel

Une carte pour suivre, de 1934 à aujourd'hui, la transformation du quartier de la gare d'Austerlitz (Paris 13e) autour du 2 et du 72 avenue Pierre-Mendès-France, immeubles de la Caisse des Dépôts.

- **Sept mosaïques** de photographies aériennes de l'IGN (1934, 1950, 1960, 1973, 1985 en couleur, 1992, 1997), assemblées et calées pour ce projet, jusqu'à 6 cm par pixel ;
- les **orthophotos récentes** de l'IGN (2003, 2008, 2014, 2018, 2021, vue actuelle) affichées en direct ;
- trois modes de comparaison : rideau, transparence, image seule ;
- une **visite guidée en 14 étapes, avec voix off**, illustrée de vues obliques de 1923 et 1951.

Le périmètre est limité aux îlots situés à moins de 500 m des deux adresses.

## Voir le site

Le site est statique. En local :

```bash
python3 -m http.server 8000
```

puis ouvrir `http://localhost:8000/`. Il peut être déposé tel quel sur n'importe quel hébergement de fichiers statiques (`vercel.json` est fourni).

## Contenu

| | |
|---|---|
| `index.html`, `leaflet.js` | la visionneuse |
| `couches.js`, `tiles/` | les sept mosaïques, en tuiles |
| `zone.js` | le périmètre |
| `visite.js`, `audio/`, `docs/` | la visite : textes, voix, illustrations |
| `DEMARCHE.md` | comment c'est fait, ce qui a raté, ce qui n'est pas vérifié |
| `SOURCES.md` | d'où viennent les images et les faits |
| `fabrication/` | les programmes |

Photographies : IGN, Licence Ouverte Etalab 2.0. Assemblage, récit et programmes : Claude (Anthropic), à la demande de Matthieu.
