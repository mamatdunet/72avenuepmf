// Visite commentée du quartier d'Austerlitz, autour du 2 et du 72 avenue Pierre-Mendès-France (Paris 13e).
// Une étape par bloc : t titre ; x, y centre de la vue (Lambert-93) ; z zoom (6 = 12,5 cm par pixel) ;
// a image montrée d'abord, b image montrée ensuite ('1934', '1950', '1960', '1973', '1985', '1992', '1997',
// puis les orthophotos de l'IGN servies en direct : '2003', '2008', '2014', '2018', '2021', 'auj', et 'plan') ;
// txt une phrase par ligne ; zone cercles [x, y, rayon en m, légende] ; lien [texte, adresse] ;
// img l'image montrée pendant chaque phrase, dans l'ordre de txt : elle doit correspondre à ce que dit la voix ;
// ill illustrations [fichier, légende, première phrase, dernière phrase, repères] affichées par-dessus la carte.
//     repères tracés sur le cliché : [étiquette, phrase, moment dans la phrase (0 à 1), contour en % de l'image, place de l'étiquette, dernière phrase (facultatif)]
// Les faits d'histoire viennent des documents listés dans SOURCES.md ; le reste se lit sur les images.
window.VISITE=[
{"t":"Un siècle vu du ciel","x":653700,"y":6860030,"z":2.6,"a":"1934","b":"auj","img":["auj","auj","1934","1950","auj"],"zone":[[653637,6860316,45,"72"],[653858,6859797,45,"2"]],"txt":[
 "Avenue Pierre-Mendès-France, à Paris, la Caisse des Dépôts occupe deux immeubles que tout le monde appelle par leur numéro : le 72, côté gare d'Austerlitz, et le 2, côté boulevard Vincent-Auriol.",
 "Entre les deux, six cent cinquante mètres d'une avenue qui n'existait pas il y a trente ans.",
 "Pour voir ce qu'il y avait avant, on a assemblé ici sept survols de l'IGN, de 1934 à 1997, en les limitant aux îlots situés à moins de cinq cents mètres des deux adresses.",
 "Chaque survol est devenu une carte que l'on peut superposer aux autres, au mètre près ou presque.",
 "Les orthophotos récentes de l'IGN prennent le relais à partir de 2003, jusqu'à la vue d'aujourd'hui."]},
{"t":"1923, avant la carte","x":653620,"y":6860480,"z":3.4,"a":"1934","b":"auj","img":["1934","1934","1934","1934","1934"],
 "ill":[["docs/oblique-1923-gares.jpg","26 juin 1923, vue oblique depuis la rive droite : la gare de Lyon au premier plan, le viaduc du métro, la gare d'Austerlitz et le Jardin des Plantes au fond. IGN, mission CAF B-107, cliché 20.",0,2,[["Gare de Lyon",2,0.02,[42,77,63,60,71,60,80,70,78,77,62,88,51,90],[60,56.5]],["Gare d'Austerlitz",2,0.2,[20.5,19,50,16.5,50.5,22,21,26],[35,13.5]],["Viaduc du métro",2,0.56,[49.5,25,53,25,63,36,61.5,38.5,51,30],[68,30]]]],["docs/oblique-1923-seine.jpg","26 juin 1923 : la Seine, les Magasins généraux le long du quai d'Austerlitz et les voies de la gare. IGN, mission CAF B-107, cliché 5.",3,4,[["Magasins généraux",3,0.25,[14,32,69,11,70.5,17,20,39],[47,31]],["Voies et halles de marchandises",4,0.1,[0,12,44,9,58,11.5,46,17,38,21.5,0,24],[24,6.5]]]]],
 "lien":["Les photographies aériennes anciennes de l'IGN (Remonter le temps)","https://remonterletemps.ign.fr/"],"txt":[
 "Les plus anciennes photographies du quartier conservées par l'IGN ne sont pas des cartes : ce sont des vues obliques, prises par la porte d'un avion de la Compagnie aérienne française.",
 "Celle-ci date du 26 juin 1923.",
 "Au premier plan, la gare de Lyon ; au-delà de la Seine, la grande halle de la gare d'Austerlitz, achevée en 1867, et le viaduc du métro, lancé d'une seule portée au-dessus du fleuve en 1904.",
 "Sur cette autre vue du même vol, les Magasins généraux, construits en 1907, s'alignent le long du quai d'Austerlitz.",
 "Derrière eux, là où passe aujourd'hui l'avenue, il n'y a que des voies, des wagons et des halles de marchandises."]},
{"t":"1934 : une gare et ses emprises","x":653640,"y":6860150,"z":3.6,"a":"1934","b":"auj","zone":[[653637,6860316,40,"72"],[653708,6860186,45,"50-60"],[653858,6859797,40,"2"]],"lien":["La gare de Paris-Austerlitz (Wikipédia)","https://fr.wikipedia.org/wiki/Gare_de_Paris-Austerlitz"],"img":["1934","1934","1934","auj","1934"],"txt":[
 "Voici la plus ancienne carte que l'on ait pu assembler : un survol de 1934, pris de haut, où un pixel représente un peu moins de cinquante centimètres.",
 "La gare d'Austerlitz est alors la tête de ligne du Paris-Orléans, électrifiée depuis 1926 ; le métro de la ligne 5 traverse sa halle depuis 1906.",
 "Ses voies occupent toute la largeur entre l'hôpital de la Salpêtrière et les entrepôts du quai.",
 "Les trois cercles marquent les emplacements du 72, du 2 et des 50 et 60 de la future avenue : tous tombent sur le faisceau ferroviaire ou sur ses abords.",
 "Autrement dit, les immeubles de la Caisse sont posés sur d'anciens terrains de chemin de fer."]},
{"t":"La halle des messageries","x":653950,"y":6859450,"z":4.2,"a":"1934","b":"auj","zone":[[653950,6859450,170,"Halle Freyssinet"]],"lien":["La halle Freyssinet (Wikipédia)","https://fr.wikipedia.org/wiki/Halle_Freyssinet"],"img":["1934","1934","1950","1985","auj"],"txt":[
 "Au sud du boulevard Vincent-Auriol, une longue toiture claire à trois nefs : la halle des messageries, construite par l'ingénieur Eugène Freyssinet de 1927 à 1929.",
 "Sur le survol de 1934, elle a cinq ans : 310 mètres de long, 72 de large, tout en voûtes de béton.",
 "En 1950, des rames de wagons stationnent le long de ses quais : c'est ici qu'arrivent, par le train, les colis à destination de Paris.",
 "En 1985, la halle travaille toujours ; le Sernam la quittera en 2006.",
 "Inscrite aux monuments historiques en 2012, elle abrite depuis 2017 Station F, un campus de jeunes entreprises."]},
{"t":"1950 : le port et les Magasins généraux","x":653800,"y":6860230,"z":4.3,"a":"1950","b":"auj","zone":[[653860,6860180,110,"Magasins généraux"]],
 "ill":[["docs/oblique-1951-austerlitz.jpg","20 juillet 1951 : la gare d'Austerlitz, le viaduc du métro et, le long de la Seine, les toits-terrasses des Magasins généraux. IGN, cliché oblique 14 de la mission du 20 juillet 1951.",3,4,[["Gare",3,0.56,[42,30,49,27,56,30,58,62,41,63],[49,24],3],["Viaduc",3,0.65,[0,60.5,17,59,30,58.5,60,54.5,68,54.5,85,49.5,100,41.5,100,45,86,53,68,58,60,58,30,61.5,24,62.5,0,68],[80,46],3],["Entrepôts",3,0.76,[22,10,26.5,10,30,58,23.5,59],[35,14]],["Port",3,0.9,[20,10,22,10,23.5,50,21,50],[14.5,24],3]]]],
 "lien":["La Cité de la mode et du design, anciens Magasins généraux (Wikipédia)","https://fr.wikipedia.org/wiki/Cit%C3%A9_de_la_mode_et_du_design"],"img":["1950","1950","1950","1950","auj"],"txt":[
 "Le 30 mai 1950, un avion de l'IGN survole le quartier à basse altitude : sur cette image, un pixel représente une dizaine de centimètres.",
 "Le long du fleuve, les Magasins généraux d'Austerlitz : un entrepôt en béton de 1907, dont le toit-terrasse, très clair, sert de quai haut.",
 "Les péniches accostent au pied, les marchandises montent par des grues et repartent en wagon ou en camion.",
 "Un an plus tard, une vue oblique montre le même paysage : la gare, le viaduc, les entrepôts et le port.",
 "Le bâtiment est toujours là : habillé d'une structure verte par les architectes Jakob et MacFarlane, il est devenu la Cité de la mode et du design, ouverte au public en 2012."]},
{"t":"Années 1960 : l'automobile et le train de banlieue","x":653800,"y":6860420,"z":3.8,"a":"1960","b":"1973","zone":[[653980,6860380,150,"Quai de la Rapée"]],"lien":["La voie Georges-Pompidou (Wikipédia)","https://fr.wikipedia.org/wiki/Voie_Georges-Pompidou"],"img":["1960","1960","1973","1973","1973"],"txt":[
 "Avril 1960 : le quartier n'a presque pas changé depuis la guerre.",
 "Sur la rive droite, en face, le quai de la Rapée est encore un port, avec ses tas de sable et ses entrepôts.",
 "Treize ans plus tard, le 2 avril 1973, la voie express rive droite, inaugurée fin 1967, file le long de l'eau.",
 "Côté gare, le changement est invisible : la gare souterraine de banlieue, ouverte en 1969, est sous les voies ; elle deviendra en 1979 une station du RER C.",
 "En surface, les parkings ont gagné les cours de la gare et les quais."]},
{"t":"1985, en couleur : la veille","x":653750,"y":6860100,"z":3.2,"a":"1985","b":"1973","lien":["La ZAC Paris Rive Gauche (Wikipédia)","https://fr.wikipedia.org/wiki/ZAC_Paris_Rive_Gauche"],"img":["1985","1985","1985","1985"],"txt":[
 "Le 17 juillet 1985, l'IGN photographie Paris en couleur.",
 "C'est le dernier portrait du quartier d'avant : les voies à ciel ouvert, les halles, les entrepôts du quai, tout est encore en place.",
 "Mais la rive d'en face a commencé à bouger : le Palais omnisports de Bercy a ouvert l'année précédente, et le ministère des Finances va s'installer au bord du pont de Bercy en 1989.",
 "Côté rive gauche, la décision tombe en 1991 : le Conseil de Paris approuve une vaste opération d'aménagement, qui prendra le nom de Paris Rive Gauche, de la gare d'Austerlitz jusqu'au périphérique."]},
{"t":"1992 : la rive droite d'abord","x":653950,"y":6860050,"z":3.5,"a":"1992","b":"1985","zone":[[654160,6860000,120,"Pont de Bercy"],[654180,6860200,130,"Ministère des Finances"]],"lien":["Le pont de Bercy (Wikipédia)","https://fr.wikipedia.org/wiki/Pont_de_Bercy"],"img":["1992","1992","1992","1992"],"txt":[
 "Le 1er décembre 1992, nouveau survol à basse altitude, par un jour d'hiver aux ombres très longues.",
 "Le ministère des Finances est en place sur la rive droite, un pied dans la Seine.",
 "Le pont de Bercy vient d'être doublé : on a ajouté à l'ouvrage de 1864 une moitié neuve, dessinée à l'identique, qui porte sa largeur de 19 à 35 mètres.",
 "Sur la rive gauche, en revanche, rien n'a encore bougé : les trains, les halles et les entrepôts du quai sont toujours là."]},
{"t":"1997 : un pont de plus","x":653790,"y":6860450,"z":4,"a":"1997","b":"1992","zone":[[653790,6860450,130,"Pont Charles-de-Gaulle"]],"lien":["Le pont Charles-de-Gaulle (Wikipédia)","https://fr.wikipedia.org/wiki/Pont_Charles-de-Gaulle"],"img":["1992","1997","1997","1997"],"txt":[
 "En 1992, entre le viaduc du métro et le pont de Bercy, il n'y a encore que le fleuve.",
 "En juillet 1997, un nouveau pont relie les deux gares : le pont Charles-de-Gaulle, construit de 1993 à 1996, long de 207 mètres.",
 "Il arrive, rive gauche, exactement au pied de la future adresse du 72.",
 "Plus au sud, la Bibliothèque nationale de France vient d'ouvrir, et la ligne 14 du métro suivra en 1998 : le nouveau quartier commence par ses deux extrémités."]},
{"t":"2003 : le 72, premier arrivé","x":653660,"y":6860290,"z":4.6,"a":"1997","b":"2003","zone":[[653637,6860316,60,"72 · Austerlitz 1"]],"lien":["L'immeuble du 72 avenue Pierre-Mendès-France (PSS-Archi)","https://www.pss-archi.eu/immeubles/FR-75056-11494.html"],"img":["1997","2003","2003","2003","2003"],"txt":[
 "En 1997, l'emplacement du 72 est un terrain dégagé, entre les voies et le quai, au débouché du nouveau pont.",
 "En 2003, l'immeuble est là : dessiné par l'architecte Christian Hauvette, il a ouvert le 1er août 2002.",
 "La Caisse des Dépôts l'appelle Austerlitz 1 : c'est le premier de ses immeubles dans le quartier, et l'un des tout premiers de l'avenue, baptisée Pierre-Mendès-France cette même année 2002.",
 "Sa longue façade vitrée, côté Seine, porte une œuvre lumineuse de l'artiste américain James Turrell, allumée pour la première fois lors de la Nuit blanche du 4 octobre 2003.",
 "L'année 2003 voit aussi la livraison de l'immeuble voisin, au 60 de l'avenue."]},
{"t":"2008 : le 2, à l'autre bout","x":653840,"y":6859830,"z":4.6,"a":"2003","b":"2008","zone":[[653858,6859797,60,"2 · Austerlitz 2"],[653790,6859877,45,"15-21 · Austerlitz 3"]],"lien":["L'immeuble Austerlitz 2 (PSS-Archi)","https://www.pss-archi.eu/immeubles/FR-75056-8583.html"],"img":["2003","2008","2008","2008","2008"],"txt":[
 "En 2003, l'avenue est un chantier qui descend vers le sud, en direction du boulevard Vincent-Auriol.",
 "En 2008, l'immeuble du 2 ferme l'avenue à l'angle du boulevard : livré en 2005, il est l'œuvre de l'architecte Olivier-Clément Cacoub.",
 "Deux corps de bâtiment reliés par une passerelle vitrée, sur une bande étroite entre l'avenue, en haut, et la rue Edmond-Flamand, en contrebas.",
 "La Caisse des Dépôts y a un établissement depuis 2010, sous le nom d'Austerlitz 2.",
 "Elle occupe aussi, juste en face, côté voies, l'immeuble des numéros 15 à 21 : Austerlitz 3."]},
{"t":"Une avenue sur les voies","x":653700,"y":6860080,"z":3.9,"a":"2008","b":"2018","zone":[[653617,6860265,50,"Le Monde"]],"lien":["L'avenue Pierre-Mendès-France (Wikipédia)","https://fr.wikipedia.org/wiki/Avenue_Pierre-Mend%C3%A8s-France_(Paris)"],"img":["2008","2014","2018","2021","2021"],"txt":[
 "En 2008, l'avenue n'est bâtie que d'un côté : celui du fleuve. De l'autre, elle longe encore les voies de la gare, à ciel ouvert.",
 "De 2009 à 2014, on coule une dalle par-dessus les voies.",
 "En 2017, deux immeubles de bureaux sont livrés sur cette dalle, côté impair.",
 "En 2020, le journal Le Monde s'installe au 67, dans un immeuble-pont de l'agence norvégienne Snøhetta, posé de part et d'autre des voies.",
 "L'avenue a désormais ses deux rives, et les trains passent dessous."]},
{"t":"La gare en chantier","x":653470,"y":6860370,"z":4,"a":"2014","b":"auj","zone":[[653480,6860400,190,"Gare d'Austerlitz"]],"lien":["Le projet de la gare d'Austerlitz (avis de l'Autorité environnementale, PDF)","https://www.igedd.developpement-durable.gouv.fr/IMG/pdf/191204_modernisation_gare_austerlitz_envoi_75_delibere_cle51112f.pdf"],"img":["2014","2018","auj","auj"],"txt":[
 "Reste la gare elle-même.",
 "De 2018 à 2023, la toiture et la verrière de la grande halle de 1867 sont refaites à neuf.",
 "À côté, entre la halle et le boulevard de l'Hôpital, un vaste chantier a remplacé les cours et les anciens bâtiments : bureaux, logements, hôtel et commerces, dont la livraison est annoncée pour 2027.",
 "Cent cinquante ans après sa reconstruction, la gare change à nouveau de visage."]},
{"t":"Du 2 et du 72 vers le 50 et le 60","x":653720,"y":6860120,"z":4.1,"a":"auj","b":"1934","zone":[[653637,6860316,40,"72"],[653708,6860186,60,"50-60 · A5 et A6"],[653858,6859797,40,"2"]],"lien":["Pascal Jahan, Caisse des Dépôts : « Le soleil d'Austerlitz » (Immoweek, 2024)","https://immoweek.fr/dossier/pascal-jahan-caisse-des-depots-le-soleil-dausterlitz/"],"img":["auj","auj","auj","1934","auj"],"txt":[
 "Et maintenant ? La Caisse des Dépôts a décidé de regrouper ses équipes parisiennes, aujourd'hui réparties dans une dizaine d'immeubles entre le septième et le treizième arrondissement.",
 "La destination n'est ni le 2 ni le 72, mais deux immeubles mitoyens situés entre les deux : le 50 et le 60 de l'avenue, que les marchés de travaux désignent par leurs numéros de lots, A5 et A6.",
 "L'emménagement est annoncé à l'horizon 2027 ; le siège historique, lui, reste au 56 de la rue de Lille.",
 "Du 2 au 72, il y a dix minutes à pied : en 1934, il aurait fallu les faire en traversant des voies ferrées.",
 "La carte est maintenant à vous : choisissez deux dates, déplacez le rideau, et cherchez ce qui a changé."]}
];
