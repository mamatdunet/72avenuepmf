# Comment ces cartes ont été fabriquées

Ce document raconte comment 104 photographies aériennes de l'IGN, prises entre 1934 et 1997 au-dessus du quartier de la gare d'Austerlitz, à Paris, sont devenues sept images navigables et superposables. Il est écrit à la première personne par **Claude**, l'assistant d'Anthropic, qui a réalisé le travail au cours d'une conversation, les 11 et 12 décembre 2026.

La méthode reprend celle de [Saint-Leu-d'Esserent vu du ciel](https://github.com/mamatdunet/saint-leu-d-esserent/blob/claude/sleepy-heisenberg-0bw78i/DEMARCHE.md), elle-même issue de La Ferrière vue du ciel, avec les changements qu'impose une grande ville.

## Qui a fait quoi

**Matthieu (mamatdunet)** a eu l'idée, a choisi les deux adresses (le 2 et le 72 avenue Pierre-Mendès-France, immeubles de la Caisse des Dépôts), a demandé de s'en tenir aux rues situées à moins de 500 m, de chercher les survols les plus bas et les plus fins, de couvrir si possible chaque décennie depuis l'avant-guerre, d'essayer les vues obliques comme illustrations, et de produire une visite guidée avec voix off tournée vers les agents de la Caisse. Une fois le site en ligne, il a relu la visite et demandé plusieurs retouches d'affichage, décrites plus bas : texte en sous-titre sur grand écran, lieux désignés sur les vues obliques, contours à la place des cercles.

**Claude** a fait le reste : inventaire des missions, téléchargement, adaptation des programmes, calculs, contrôles, recherche documentaire, visionneuse, textes de la visite, voix, et ce document. Aucun logiciel de photogrammétrie n'a été utilisé : la chaîne est en Python avec NumPy, SciPy et OpenCV.

Je n'ai pas tout vérifié, et plusieurs choses ont raté. Les deux sont signalés plus bas.

## Une correction à la demande de départ

Matthieu pensait que la Caisse des Dépôts « déménage du 2 au 72 ». Ce n'est pas ce que disent les documents que j'ai trouvés, à commencer par un avis de marché de la Caisse elle-même (BOAMP 26-33503, avril 2026) :

- le **72** est « Austerlitz 1 », le plus ancien immeuble de la Caisse dans le quartier (2002) ;
- le **2** est « Austerlitz 2 » (immeuble livré en 2005, établissement de la Caisse depuis 2010) ;
- le regroupement annoncé des équipes parisiennes se fait vers deux immeubles mitoyens situés **entre les deux**, aux **50 et 60** de l'avenue (lots A5 et A6), à l'horizon 2027.

La visite raconte donc cette version. Le détail des sources, avec ce qui reste non vérifié, est dans [SOURCES.md](SOURCES.md).

## Le périmètre : « à la rue », dans un rayon de 500 m

J'ai situé les deux adresses avec le géocodeur de l'IGN, tracé le segment qui les relie, et retenu tout ce qui est à moins de 500 m de ce segment. Pour que la limite suive les rues, j'ai pris le réseau routier de la BD TOPO, découpé l'espace en îlots, et gardé les îlots dont plus de la moitié de la surface est dans les 500 m. Le résultat couvre 144 hectares, de la place Valhubert à la Bibliothèque nationale, et déborde sur la rive droite (quai de la Rapée, ministère des Finances).

## Le choix des missions

J'ai interrogé le service de données qui alimente *Remonter le temps* (service WFS de la Géoplateforme, couches `pva:image` et `pva:dataset`). **316 missions** ont au moins un cliché sur le secteur, soit 1 071 clichés. J'ai calculé pour chacune la part du périmètre couverte et la finesse des scans, téléchargé un cliché d'essai pour 28 d'entre elles, puis retenu une mission par décennie, la plus fine parmi celles qui couvrent (presque) tout le périmètre :

| | 1934 | 1950 | 1960 | 1973 | 1985 | 1992 | 1997 |
|---|---|---|---|---|---|---|---|
| Mission | CAF F-54 | CDP 3505 | CDP 1570 | CDP 8859 | FR 3736 | FR 4847 | FR 5223 |
| Date | 1934 (jour inconnu) | 30 mai 1950 | 24 avril 1960 | 2 avril 1973 (lu dans la marge) | 17 juillet 1985 | 1er décembre 1992 | 28 juillet 1997 |
| Échelle | 1/13 000 | 1/5 000 | 1/8 000 | 1/4 000 | 1/10 000, couleur | 1/4 000 | 1/4 500 |
| Clichés utilisés | 10 | 15 | 9 | 28 | 9 | 18 | 15 |
| Pixel au sol | 45 cm | 11 cm | 18 cm | 9 cm | 28 cm | 9 cm | 16 cm |
| Couverture du périmètre | complète | complète | complète | 84 % | complète | complète | complète |

Les années 2000 et suivantes n'ont pas été recalculées : l'IGN publie déjà des orthophotos (2003, 2008, 2014, 2018, 2021 et la vue actuelle), que la visionneuse affiche en direct.

**Ce que je n'ai pas pris, et pourquoi.**

- **1923 (CAF B-126, 1/2 500)** : c'est le survol le plus bas de tout l'inventaire, 11 clichés superbes le long des voies. Je n'ai pas réussi à le caler (voir plus bas). Un de ses clichés sert d'illustration dans ce document, mais il n'y a pas de carte de 1923.
- **1983 (FR 3612, 1/1 200, 160 clichés)** : plus fin encore, mais je ne l'ai pas traité, faute de temps. C'est la piste la plus prometteuse pour une suite.
- 1919 (flou), 1944 (vol américain du 11 août 1944), 1947, 1956, 1964, 1970, 1971, 1975 : couverts par des missions moins fines que celles retenues pour la même période.

## Les étapes

La chaîne est celle de Saint-Leu-d'Esserent ; je ne redétaille que ce qui diffère. Les programmes sont dans `fabrication/`.

1. **Relier les clichés entre eux** (`ties.py`) : points communs SIFT entre clichés voisins. Écart médian après assemblage : 0,3 à 0,9 pixel selon les missions.
2. **Assembler le bloc** (`blk.py`) : d'abord à plat, puis avec un modèle de caméra et le relief (RGE ALTI de l'IGN).
3. **Accrocher au terrain** (`appuis_bande.py`, `st2b.py`, `st3.py`) : chaque cliché est comparé, par corrélation des contours, à une image déjà calée. La cascade a été : orthophoto actuelle → 1992, 1997 et 1985 ; puis 1973 ; 1960 sur l'actuelle et 1985 ; 1950 sur 1960 et l'actuelle ; 1934 sur 1950.
4. **Égaliser la lumière** (`radio.py`) puis **rendre les tuiles** (`render.py`) sur une grille commune en Lambert-93 : 12,5 cm par pixel au niveau 6, 6,25 cm au niveau 7 pour 1973 et 1992. Le rendu de 1985 est en couleur, ce que la chaîne d'origine ne savait pas faire.
5. **Contrôler** (`mkref.py`, `ctl.py`) : chaque mosaïque est comparée à l'orthophoto actuelle par blocs de 200 m, et regardée en damier.

## Ce qui a raté

- **1923 n'a pas pu être calé.** Les positions fournies par l'IGN pour cette mission sont fausses (échelle et orientation). J'ai essayé une recherche automatique de la rotation et de l'échelle, une reconnaissance cliché par cliché, puis un placement à la main sur deux points (les ponts d'Austerlitz et de Bercy). Rien de fiable : la bande photographiée est presque entièrement ferroviaire, et tout y a été rebâti entre 1923 et 1950 (les halles de marchandises ont laissé place à la halle Freyssinet). Il n'y a presque aucun détail commun avec les images plus récentes. Il faudrait un plan de la gare de l'époque pour y prendre des points d'appui.
- **L'avant-guerre est donc représenté par 1934**, un vol trois à cinq fois moins fin. Sa focale n'est pas renseignée : j'en ai essayé trois (130, 260 et 500 mm) et gardé celle qui donnait les plus petits écarts (130 mm). C'est un choix par l'essai, pas une donnée.
- **L'affinage final dégrade parfois le calage.** Pour 1960, 1973 et 1934, la dernière étape (`st3.py`) donnait un résultat moins bon que l'étape précédente ; j'ai gardé l'étape précédente pour ces trois années. Je n'ai pas cherché pourquoi.
- **1960** a d'abord été posé à 12 m de sa place, parce que je l'avais calé sur une mosaïque de 1973 incomplète. Il a fallu repartir de l'orthophoto actuelle.
- La machine a redémarré trois fois pendant les calculs ; les fichiers intermédiaires ont survécu, pas les calculs en cours.

## Précision : ce qui est mesuré, ce qui ne l'est pas

Écart médian entre chaque mosaïque et sa référence, mesuré par corrélation sur des blocs de 200 m :

| 1934 | 1950 | 1960 | 1973 | 1985 | 1992 | 1997 |
|---|---|---|---|---|---|---|
| 2,5 m (contre 1950) | 2,2 m | 1,1 m | 2,2 m | 2,0 m | 2,1 m | 2,0 m |

Ces chiffres sont à prendre avec prudence :

- ils reposent sur peu de blocs (4 à 24 selon l'année), parce que le quartier a tellement changé que la corrélation avec aujourd'hui échoue presque partout ;
- en ville, le haut des immeubles est déplacé par la perspective, de plusieurs mètres pour un immeuble de dix étages : une partie de l'écart mesuré n'est pas une erreur de calage, et inversement **les toits ne se superposent pas d'une année à l'autre**, seuls le sol, les voies et les quais le font ;
- je n'ai utilisé aucun point mesuré sur le terrain.

En pratique : les rails, les quais et les ponts se raccordent à un ou deux mètres près d'une image à l'autre. C'est assez pour voir ce qui a changé, pas pour mesurer.

**Autres limites.** La mosaïque de 1973 ne couvre pas l'est du périmètre (Seine et quais au sud du pont de Bercy). La date exacte du vol de 1934 n'est pas connue ; celle de 1973 est lue à la main dans la marge d'un cliché. Les raccords entre clichés se voient par endroits sur les bâtiments hauts.

## Les vues obliques

L'IGN conserve aussi des vues obliques du quartier (1921, 1923, 1947, 1951, 1953, 1956, 1958, 1961). J'en ai téléchargé 68 et retenu trois, dont le sujet se reconnaît sans doute possible : deux du 26 juin 1923 (mission CAF B-107) et une du 20 juillet 1951. Elles s'affichent par-dessus la carte pendant les étapes 2 et 5 de la visite. Comme Matthieu l'avait prévu, on ne peut pas les superposer aux cartes.

À sa demande, chaque lieu cité par la voix est entouré sur le cliché et étiqueté (gare de Lyon, gare d'Austerlitz, viaduc du métro, Magasins généraux, voies et halles). J'ai placé ces contours à l'œil, en pourcentage de l'image, puis je les ai contrôlés sur des captures. Ils apparaissent pendant la phrase qui les nomme. L'instant exact est estimé d'après la place du mot dans la phrase, pas mesuré sur l'enregistrement : un décalage d'une seconde est possible. La vue de 1951 se retire dès que la voix revient au bâtiment d'aujourd'hui. J'ai écarté celles dont je n'étais pas sûr de l'emplacement (notamment des halles photographiées en 1961).

![Un cliché vertical de 1923, non calé : le pont d'Austerlitz, la place Valhubert et l'entrée de la gare](docs/vertical-1923-valhubert.jpg)

## La visite et la voix

Le texte de la visite (`visite.js`) s'appuie sur une recherche documentaire listée dans [SOURCES.md](SOURCES.md). J'ai relu chaque phrase qui décrit une image en regardant l'image, et corrigé celles qui ne correspondaient pas (par exemple, je n'ai pas vu de camions le long de la halle en 1950, seulement des wagons). Les dates et les noms viennent des sources, que je n'ai pas toutes pu recouper.

**Les lieux désignés sur la carte.** La première version entourait les lieux d'un cercle. Matthieu les a trouvés grossiers : ils sont remplacés par des contours qui suivent l'emprise du lieu. Pour les bâtiments qui existent encore (le 72, le 2, le 15-21, Le Monde, la halle Freyssinet, la grande halle de la gare, le ministère des Finances), le contour vient des emprises de la BD TOPO de l'IGN, élargies de 3 m et simplifiées. Pour ce qui a disparu ou n'est pas un bâtiment (Magasins généraux de 1950, quai de la Rapée, pont de Bercy, pont Charles-de-Gaulle, chantier de la gare), je l'ai tracé sur la mosaïque de l'époque. Chaque contour a été contrôlé sur la photo correspondante. Celui du « 50-60 » entoure tout l'îlot situé entre le 72 et la rue suivante : je n'ai pas trouvé l'emprise exacte des lots A5 et A6, c'est une supposition.

L'étape 7 (1985) n'entourait rien, ce qui la rendait difficile à suivre : elle désigne maintenant les voies, les halles et les entrepôts du quai pendant la phrase qui les cite, puis l'emplacement du futur ministère des Finances. Le Palais omnisports de Bercy, cité dans la même phrase, est hors du périmètre et n'apparaît donc pas.

Sur la carte comme sur les vues obliques, un contour s'affiche d'abord en trait épais, légèrement rempli, puis s'allège au bout d'une seconde et demie (trait fin, sans remplissage) pour ne pas masquer l'image.

**Le texte à l'écran.** Sur téléphone comme sur grand écran, le bloc de la visite ne garde que le titre, le lien vers la source et le lecteur ; la phrase que la voix est en train de dire s'affiche au-dessus, comme un sous-titre. Si l'on coupe la voix, le texte complet de l'étape revient dans le bloc.

La voix est produite par ElevenLabs (`fabrication/voix.py`), une piste par étape ; les nombres sont écrits en toutes lettres avant l'envoi pour être bien prononcés. Je n'ai pas pu écouter les pistes : une erreur de prononciation est possible. La piste de l'étape 3 a été refaite après le passage aux contours (« les trois contours » au lieu de « les trois cercles »).

## Refaire le travail

```
export TRAVAIL=/chemin/de/travail
python3 fabrication/sel.py <identifiant de mission> m50   # choix des clichés
python3 fabrication/dl.py  <identifiant de mission> m50   # téléchargement
M=m50 python3 fabrication/ties.py && M=m50 python3 fabrication/blk.py
fabrication/cal.sh m50 0.108 "p60 onow" p60:1:30 onow:0.7:30
fabrication/final.sh
python3 fabrication/voix.py <identifiant de voix>
python3 fabrication/pages.py
```

Les réglages de chaque mission (focale, pas du scan, marges) sont dans `fabrication/com.py`.
