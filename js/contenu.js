/* =====================================================
   ✏️  CONTENU DU SITE – c'est le seul fichier à modifier
   Textes (FR et EN), projets, CV et mentions légales.
   Les images se trouvent dans le dossier images/ :
   pour en changer une, remplacez le fichier ou modifiez son chemin ici.
   ===================================================== */
const SITE_FR = {
  prenom: "Thibault", nom: "Merle",
  titre: "Junior Associate Producer",
  accueilTitre: "Producer junior, déjà au cœur des productions",   // grand titre de la page d'accueil
  photo: "images/portrait.jpg",   // fichier dans le dossier images/. Vide = initiales.
  photoM: "images/portrait-m.jpg",   // la même en 600 px, pour les téléphones
  intro: [
    "Je m'appelle Thibault, Junior Associate Producer en dernière année à Game Sup. Sur plusieurs productions d'école, j'ai planifié et suivi des projets avec jusqu'à quatre équipes en même temps, du lancement à la livraison. J'adapte la méthode de production à chaque équipe après l'avoir écoutée, pour que chacun sache où en est le projet.",
    "Je recherche aujourd'hui **un stage de fin d'études ou un premier poste en production** à partir de janvier 2027, partout en France ou en télétravail."
  ],
  email: "merle.thibault@orange.fr", ville: "",
  linkedin: "https://www.linkedin.com/in/thibault-merle-946187311",
  legal: [
    "© 2026 Thibault Merle – Tous droits réservés.",
    "Site hébergé par GitHub Pages (GitHub, Inc.)."
  ]
};
const SITE_EN = {...SITE_FR,
  accueilTitre: "Junior producer, at the heart of production",
  intro: [
    "My name is Thibault, a Junior Associate Producer in my final year at Game Sup. Across several school productions, I have planned and tracked projects with up to four teams at once, from kick-off to delivery. I adapt the production method to each team after listening to its needs, so that everyone knows where the project stands.",
    "I am now looking for **a final-year internship or a first job in production** starting in January 2027, anywhere in France or remotely."
  ],
  legal: [
    "© 2026 Thibault Merle – All rights reserved.",
    "Hosted by GitHub Pages (GitHub, Inc.)."
  ]
};
let SITE = SITE_FR;

/* ---------- AIDE-MÉMOIRE : les blocs de contenu d'un projet ----------
   T("texte")                      paragraphe (séparez plusieurs paragraphes par une ligne vide)
   IMG("image", "légende")         image pleine largeur (légende facultative)
   CITATION("texte", "auteur")     citation
   LIEN("libellé", "https://...")  bouton-lien
   Les blocs s'affichent dans l'ordre où vous les écrivez.

   MISE EN FORME DU TEXTE (dans T, FICHE, etc.) :
   **mot**  → en gras          ==mot==  → en couleur (doré)          *titre*  → en italique

   VIGNETTE : carte:"texte court" s'affiche sous la vignette (sinon desc). La ligne d'infos reprend les 2 premières infos.

   PROJET EN BANDES (page large, comme l'Exercice 1) : ajoutez  large:true  au projet, puis
   BANDE("I", "Titre de la partie", [ LIGNE([blocs de texte], [blocs à droite]), ... ])
     – LIGNE(gauche, droite) : le texte à gauche, les images/tableaux à droite (une LIGNE par paragraphe illustré)
     – à droite : IMG("image","légende"), CHIFFRES([["valeur","libellé"],...]), FICHE("titre",["point",...]),
       TABLEAU("titre",["col1","col2","col3"],[ "Groupe", ["ligne","a","b"], ... ])
     – toute image (IMG) s'agrandit au clic.
     – EQUIPES(liste) : carrousel des équipes (une diapositive par groupe, voir EQUIPES_FDA).
     – une grande image (IMG) ou un CAROUSEL placé côté texte, dans une LIGNE sans partie droite,
       s'affiche sous le texte, centré sur la page : LIGNE([T("texte"), IMG("image","légende")])

   POUR AJOUTER UN PROJET : copiez un bloc P({ ... }) entier, collez-le dans la
   bonne liste (pro, perso ou exo) et changez les textes. C'est tout : la page
   de détails, le bouton et la navigation gauche/droite se créent tout seuls.
   L'ordre dans la liste = l'ordre sur le site.                              */
const T=text=>({k:"t",text}), IMG=(src,cap="",cls="")=>({k:"img",src,cap,cls}),
      CITATION=(text,by="")=>({k:"q",text,by}), LIEN=(label,url)=>({k:"a",label,url});
const BANDE=(num,titre,lignes)=>({k:"band",num,titre,lignes}), LIGNE=(t,m=[])=>({t,m}),
      CHIFFRES=items=>({k:"stats",items}), FICHE=(titre,items,lead="")=>({k:"fiche",titre,items,lead}),
      TABLEAU=(titre,cols,rows,plain=false)=>({k:"tbl",titre,cols,rows,plain}), SOURCES=items=>({k:"src",items});
const ETAPES=(titre,items)=>({k:"etapes",titre,items}), SCHEMA=(nom,cap="")=>({k:"schema",nom,cap});
const CAROUSEL=(items,cls="")=>({k:"car",items,cls});
/* Sous-page dépliable dans une BANDE : un bouton, puis des PARTIE(titre, [texte], [médias]) */
const DEPLIE=(voir,masquer,parties)=>({k:"deplie",voir,masquer,parties}), PARTIE=(titre,t,m=[])=>({titre,t,m});
const EQUIPES=groupes=>({k:"teams",groupes});
const KEYART=items=>({k:"keyart",items});
const VIDEOS=items=>({k:"videos",items});   // vidéos complètes dans un menu déroulant : [["fichier", "titre", "image d'attente"], ...]
const VIDEOS_ROGUE = [["videos/rogue-vampire.mp4","Vampire Hunter E-Cycle","videos/rogue-vampire-poster.jpg"],["videos/rogue-furyrogue.mp4","Mad Max Fury Rogue","videos/rogue-furyrogue-poster.jpg"]];
const VIDEOS_FDA = [["videos/fda-castor.mp4","Le Castor et l'Écureuil","videos/fda-castor-poster.jpg"],["videos/fda-glow.mp4","Project GLOW","videos/fda-glow-poster.jpg"],["videos/fda-insight.mp4","Insight","videos/fda-insight-poster.jpg"],["videos/fda-flowering.mp4","The Flowering Dead","videos/fda-flowering-poster.jpg"]];
const VIDEOS_FUSION = [["videos/fusion-hellstorm.mp4","HellStorm","videos/fusion-hellstorm-poster.jpg"],["videos/fusion-wakfu.mp4","Wakfu Riders","videos/fusion-wakfu-poster.jpg"]];
const P = o => o;

/* ---------- BULLES D'EXPLICATION ----------
   Dans un texte, écrivez [[mot affiché|clé]] : le mot s'affiche souligné en pointillés,
   et la bulle NOTES_FR[clé] (ou NOTES_EN[clé]) s'ouvre au survol ou au toucher. */
const NOTES_FR = {
  capacite: { titre:"D'où viennent les 20 %",
    texte:"Le Scrum Guide fixe une durée maximale à chaque événement pour un sprint d'un mois, et ces durées diminuent quand le sprint est plus court. Ramenées à deux semaines, elles représentent un peu plus de 12 % du temps. L'édition 2017 du guide ajoutait que l'affinage du backlog prend en général au plus 10 % de la capacité. Le total correspond aux hypothèses de SAFe pour la capacité de départ d'une équipe.",
    calcul:["Planning : 4 h (8 h max. sur un mois)","Dailies : 10 × 15 min, soit 2 h 30","Revue : 2 h · Rétrospective : 1 h 30","Événements : 10 h sur 80, un peu plus de 12 %","Affinage du backlog : jusqu'à 10 %","Total retiré : environ 20 %"],
    sources:[["Scrum.org · durées maximales des événements","https://www.scrum.org/resources/blog/which-scrum-events-are-time-boxed"],["Scrum.org · l'affinage à 10 % (Scrum Guide 2017)","https://www.scrum.org/resources/blog/optimizing-product-backlog-refinement"],["wibas · la capacité de départ dans SAFe","https://www.wibas.com/en/blog/articles-1/a-tricky-slide-about-story-points-and-capacity-in-safe-r-and-how-to-get-it-right-344"]] }
};
const NOTES_EN = {
  capacite: { titre:"Where the 20% comes from",
    texte:"The Scrum Guide sets a maximum duration for each event in a one-month sprint, and these durations are shorter for shorter sprints. Scaled to two weeks, they come to a little over 12% of the time. The 2017 edition of the guide added that backlog refinement usually takes no more than 10% of capacity. The total matches SAFe's assumptions for a team's starting capacity.",
    calcul:["Planning: 4 h (8 h max. over a month)","Dailies: 10 × 15 min, i.e. 2 h 30","Review: 2 h · Retrospective: 1 h 30","Events: 10 h out of 80, a little over 12%","Backlog refinement: up to 10%","Total deducted: about 20%"],
    sources:[["Scrum.org · maximum event durations","https://www.scrum.org/resources/blog/which-scrum-events-are-time-boxed"],["Scrum.org · refinement at 10% (2017 Scrum Guide)","https://www.scrum.org/resources/blog/optimizing-product-backlog-refinement"],["wibas · starting capacity in SAFe","https://www.wibas.com/en/blog/articles-1/a-tricky-slide-about-story-points-and-capacity-in-safe-r-and-how-to-get-it-right-344"]] }
};

const PRO1 = { thumb:"images/fin-annee-2026-thumb.jpg", macro:"images/fin-annee-2026-macro-annote.jpg", micro:"images/fin-annee-2026-micro-annote.jpg", kill:"images/fin-annee-2026-kill-annote.jpg" };
const NG = {thumb:"images/nigeria-thumb.jpg", okada:"images/nigeria-okada.jpg", jagun:"images/nigeria-jagun.jpg", chicken:"images/nigeria-chicken.jpg", iwaju:"images/nigeria-iwaju.jpg", aurion:"images/nigeria-aurion.jpg"};
const CT = {thumb:"images/castalie-thumb.jpg",pitch:"images/castalie-pitch.jpg",info:"images/castalie-info.jpg",one:"images/castalie-one.jpg",pillars:"images/castalie-pillars.jpg",notdo:"images/castalie-notdo.jpg",loop:"images/castalie-loop.jpg",realm:"images/castalie-realm.jpg",typhon:"images/castalie-typhon.jpg",sealed:"images/castalie-sealed.jpg",castalie:"images/castalie-castalie.jpg",moodboard:"images/castalie-moodboard.jpg",ld:"images/castalie-ld.jpg",mol:"images/castalie-mol.jpg",pacing:"images/castalie-pacing.jpg"};
const EX1 = { nav:"images/wyrdfall-nav.jpg", market:"images/wyrdfall-market.jpg", roiCons:"images/wyrdfall-roi-conservateur.jpg", roiOpti:"images/wyrdfall-roi-optimiste.jpg", budget:"images/wyrdfall-budget.jpg", epic:"images/wyrdfall-epic.jpg", sprint:"images/wyrdfall-sprint.jpg" };

/* Équipes des projets de fin d'année (mai-juin 2026) : une diapositive du carrousel par groupe.
   M("Prénom Nom", "lien LinkedIn", "rôle", "rôle en anglais si différent")  –  "Producer" est mis en avant, en tête de liste.
   L'ordre d'écriture n'a pas d'importance : chaque colonne est triée automatiquement par ordre alphabétique des noms de famille. */
const M=(nom,url,role,roleEn)=>({nom,url,role,roleEn});
const EQUIPES_FDA = [
  { nom:"Le Castor et l'Écureuil", genre:"jeu de plateforme narratif", genreEn:"narrative platformer",
    design:[
        M("Thibault Merle","https://www.linkedin.com/in/thibault-merle-946187311/","Producer"),
        M("Guillaume Soyez-Martin","https://www.linkedin.com/in/guillaume-soyez-martin-71a863253/","Creative Direction / System Design / Narrative Design"),
        M("Tao Rimet","https://www.linkedin.com/in/tao-rimet-256a21330/","Level Design"),
        M("Yaël Deschemaker","https://www.linkedin.com/in/ya%C3%ABl-deschemaker/","Level Design"),
        M("Nicolas Rigaudie","https://www.linkedin.com/in/nicolas-rigaudie-9bba28291/","Technical Design") ],
    art:[
        M("Manon Lebert","https://www.linkedin.com/in/manon-lebert-4a0602385/","Level Art"),
        M("Mylène Ha Poidevin","https://www.linkedin.com/in/myl%C3%A8ne-ha-poidevin/","Character Art"),
        M("Maëlys Monfort","https://www.linkedin.com/in/ma%C3%ABlysmonfort/","Concept Art"),
        M("Anaïs Lacoste","https://www.linkedin.com/in/ana%C3%AFs-lacoste-891315225/","VFX / Technical Art"),
        M("Thomas Meynaud","https://www.linkedin.com/in/thomas-meynaud-b1004730a/","Environment Art / Props Art"),
        M("Allan Goniak","https://www.linkedin.com/in/allan-goniak-267044307/","Environment Art / Props Art"),
        M("Tess Bornard","https://www.linkedin.com/in/tess-bornard-1251bb3b3/","Environment Art / Props Art"),
        M("Chloé Stagnitto","https://www.linkedin.com/in/chlo%C3%A9-stagnitto-0aa837345/","Environment Art / Props Art"),
        M("Clémentine Guillaume","https://www.linkedin.com/in/clementine-guillaume-545ab522a/","Concept Art / Character Art") ] },
  { nom:"Project GLOW", genre:"action-aventure, shoot et portails", genreEn:"action-adventure, shooting and portals",
    design:[
        M("Thibault Merle","https://www.linkedin.com/in/thibault-merle-946187311/","Producer"),
        M("Lylian Armant","https://www.linkedin.com/in/lylian-armant/","Creative Direction / Level Design / Technical Animation"),
        M("Kylian Chapon","https://www.linkedin.com/in/kylian-chapon-903924251/","Technical Design / Programming"),
        M("Nolan Pottier","https://www.linkedin.com/in/nolan-pottier-116756410/","Level Design / Sound Design"),
        M("Tom Rossignol","https://www.linkedin.com/in/tom-rossignol-63148a3b8/","System Design / Narrative Design") ],
    art:[
        M("Alexandre Berger","https://www.linkedin.com/in/alexandre-berger-662355358/","Concept Art / Character Art"),
        M("Hugo Ballet","https://www.linkedin.com/in/hugo-ballet-038899370/","Concept Art / UI Art"),
        M("Camille Chautard","https://www.linkedin.com/in/camille-chautard-81225a268/","Character Art / Rigging"),
        M("Méline Billot-Biota","https://www.linkedin.com/in/m%C3%A9line-billot-biota-85a3b02b6/","Technical Art / VFX"),
        M("Bartholomé Girelli","https://www.linkedin.com/in/bartholome-girelli-071076333/","Technical Art / VFX"),
        M("Clotilde Maugy","https://www.linkedin.com/in/clotilde-maugy-5351a6333/","Environment Art / Props Art"),
        M("Lou Azzi","https://www.linkedin.com/in/lou-azzi-6a3076333/","Environment Art / Level Art"),
        M("Enzo Rouminieras","https://www.linkedin.com/in/enzo-rouminieras-b2a167333/","Environment Art / Props Art"),
        M("Essoham Talle","https://www.linkedin.com/in/essoham-talle-290128360/","Level Art / Technical Art") ] },
  { nom:"Insight", genre:"énigmes et horreur lovecraftienne", genreEn:"Lovecraftian puzzle horror",
    design:[
        M("Thibault Merle","https://www.linkedin.com/in/thibault-merle-946187311/","Producer"),
        M("Thibault Chanut","https://www.linkedin.com/in/thibault-chanut-77035238a/","Creative Direction / Technical Design"),
        M("Pierre Royer","https://www.linkedin.com/in/pierre-royer-0b0727357/","System Design"),
        M("Baptiste Feron","https://www.linkedin.com/in/baptiste-feron-51232b264/","Narrative Design"),
        M("Pablo Griffiths","https://www.linkedin.com/in/pablo-griffiths/","System Design / Level Design"),
        M("Matthias Gimenez","https://www.linkedin.com/in/matthias-gimenez-583615375/","Level Design") ],
    art:[
        M("Léa Millier","https://www.linkedin.com/in/l%C3%A9a-millier-713388283/","Référent Game Art · Lighting Art / Level Art","Game Art Lead · Lighting Art / Level Art"),
        M("Pedro Garcia dos Santos","https://www.linkedin.com/in/pedro-garcia-dos-santos-776582268/","Concept Art"),
        M("Alexis Tassan-Toffola","https://www.linkedin.com/in/alexis-tassan-toffola-861035366/","Environment Art / Props Art"),
        M("Thomas Vauché","https://www.linkedin.com/in/thomas-vauch%C3%A9-8181a3333/","Level Art"),
        M("Nicolas Abram","https://www.linkedin.com/in/nicolas-abram-38b1433a9/","Technical Art"),
        M("Milo Carrara","https://www.linkedin.com/in/milo-carrara-03782541a/","Environment Art / Props Art"),
        M("Valentin Brun","https://www.linkedin.com/in/valentin-brun-495426393/","Concept Art"),
        M("Naëlle Bigouraux","https://www.linkedin.com/in/na%C3%ABlle-bigouraux-4237363a3/","Character Art"),
        M("Oscar Lokteff","https://www.linkedin.com/in/oscar-lokteff-bbb623333/","Character Art") ] },
  { nom:"The Flowering Dead", genre:"boss rush post-apocalyptique", genreEn:"post-apocalyptic boss rush",
    design:[
        M("Thibault Merle","https://www.linkedin.com/in/thibault-merle-946187311/","Producer"),
        M("Malo Fougères","https://www.linkedin.com/in/malo-foug%C3%A8res-65476938b/","Creative Direction / Technical Design"),
        M("Nicola Vischi","https://www.linkedin.com/in/nicola-vischi-27b385314/","Level Design"),
        M("Victor Cardineau","https://www.linkedin.com/in/victor-cardineau-234735437/","System Design"),
        M("Flavie Hugonnard-Cotton","https://www.linkedin.com/in/flavie-hugonnard-cotton-b57bb6430/","Narrative Design"),
        M("Romain Nicoghossian","https://www.linkedin.com/in/romain-nicoghossian-a39151290/","QA Design / Level Design") ],
    art:[
        M("Sarah Ounali","https://www.linkedin.com/in/sarah-ounali-6a1a47271/","Référent Game Art · Concept Art","Game Art Lead · Concept Art"),
        M("Vincent Sanchez","https://www.linkedin.com/in/vincent-sanchez-50844b375/","Environment Art / Level Art"),
        M("Lenny Beauquis","https://www.linkedin.com/in/lenny-beauquis-05340a3aa/","Level Art / Technical Art"),
        M("Erwan Rezkallah","https://www.linkedin.com/in/erwan-rezkallah-8a17073a1/","Props Art / Environment Art"),
        M("Léa Libert","https://www.linkedin.com/in/l%C3%A9a-libert/","Concept Art"),
        M("Fanny Bernhard","https://www.linkedin.com/in/fanny-bernhard-4a81a6333/","Character Art"),
        M("Lisa Canovas","https://www.linkedin.com/in/lisa-canovas-21915522b/","Technical Art"),
        M("Théo David","https://www.linkedin.com/in/th%C3%A9o-david-94080a3b6/","Technical Art"),
        M("Samuel Augeul Meunier","https://www.linkedin.com/in/samuel-augeul-meunier-0b41a2333/","Character Art") ] }
];

/* Équipes du Workshop Rogue-lite (février 2026) : rôles tirés des fichiers de production, liens repris des équipes de fin d'année.
   Un lien vide = pas de LinkedIn (le nom s'affiche sans lien). num = numéro du groupe à l'école. */
const EQUIPES_ROGUE = [
  { num:3, nom:"Vampire Hunter E-Cycle", genre:"rogue-lite gothique", genreEn:"gothic rogue-lite",
    design:[
        M("Thibault Merle","https://www.linkedin.com/in/thibault-merle-946187311/","Producer"),
        M("Guillaume Soyez-Martin","https://www.linkedin.com/in/guillaume-soyez-martin-71a863253/","Référent Game Design · Narrative Design","Game Design Lead · Narrative Design"),
        M("Tom Rossignol","https://www.linkedin.com/in/tom-rossignol-63148a3b8/","System Design"),
        M("Kylian Chapon","https://www.linkedin.com/in/kylian-chapon-903924251/","Technical Design"),
        M("Lylian Armant","https://www.linkedin.com/in/lylian-armant/","Level Design"),
        M("Baptiste Feron","https://www.linkedin.com/in/baptiste-feron-51232b264/","Narrative Design") ],
    art:[
        M("Tess Bornard","https://www.linkedin.com/in/tess-bornard-1251bb3b3/","Référent Game Art · Environment Art","Game Art Lead · Environment Art"),
        M("Allan Goniak","https://www.linkedin.com/in/allan-goniak-267044307/","Environment Art"),
        M("Essoham Talle","https://www.linkedin.com/in/essoham-talle-290128360/","Environment Art"),
        M("Manon Lebert","https://www.linkedin.com/in/manon-lebert-4a0602385/","Level Art"),
        M("Bartholomé Girelli","https://www.linkedin.com/in/bartholome-girelli-071076333/","Technical Art"),
        M("Naëlle Bigouraux","https://www.linkedin.com/in/na%C3%ABlle-bigouraux-4237363a3/","Character Art"),
        M("Sarah Ounali","https://www.linkedin.com/in/sarah-ounali-6a1a47271/","Concept Art"),
        M("Hugo Ballet","https://www.linkedin.com/in/hugo-ballet-038899370/","Concept Art"),
        M("Samuel Augeul Meunier","https://www.linkedin.com/in/samuel-augeul-meunier-0b41a2333/","Character Art") ] },
  { num:4, nom:"Mad Max Fury Rogue", genre:"rogue-lite post-apocalyptique", genreEn:"post-apocalyptic rogue-lite",
    design:[
        M("Thibault Merle","https://www.linkedin.com/in/thibault-merle-946187311/","Producer"),
        M("Malo Fougères","https://www.linkedin.com/in/malo-foug%C3%A8res-65476938b/","Référent Game Design · System Design","Game Design Lead · System Design"),
        M("Dylan Dessalines","","Technical Design"),
        M("Tao Rimet","https://www.linkedin.com/in/tao-rimet-256a21330/","Level Design"),
        M("Matthias Gimenez","https://www.linkedin.com/in/matthias-gimenez-583615375/","Level Design"),
        M("Flavie Hugonnard-Cotton","https://www.linkedin.com/in/flavie-hugonnard-cotton-b57bb6430/","Narrative Design") ],
    art:[
        M("Anaïs Lacoste","https://www.linkedin.com/in/ana%C3%AFs-lacoste-891315225/","Référent Game Art · Technical Art","Game Art Lead · Technical Art"),
        M("Chloé Stagnitto","https://www.linkedin.com/in/chlo%C3%A9-stagnitto-0aa837345/","Environment Art"),
        M("Vincent Sanchez","https://www.linkedin.com/in/vincent-sanchez-50844b375/","Environment Art"),
        M("Lou Azzi","https://www.linkedin.com/in/lou-azzi-6a3076333/","Environment Art"),
        M("Thomas Vauché","https://www.linkedin.com/in/thomas-vauch%C3%A9-8181a3333/","Level Art"),
        M("Camille Chautard","https://www.linkedin.com/in/camille-chautard-81225a268/","Character Art"),
        M("Théo David","https://www.linkedin.com/in/th%C3%A9o-david-94080a3b6/","Character Art"),
        M("Pedro Garcia dos Santos","https://www.linkedin.com/in/pedro-garcia-dos-santos-776582268/","Concept Art"),
        M("Valentin Brun","https://www.linkedin.com/in/valentin-brun-495426393/","Concept Art") ] }
];

/* Équipes du Workshop Fusion (novembre 2025) : rôles tirés des onglets TEAM_MEMBERS des fichiers de production. */
const EQUIPES_FUSION = [
  { num:3, nom:"HellStorm", genre:"course tout-terrain · Doom", genreEn:"off-road racing · Doom",
    design:[
        M("Thibault Merle","https://www.linkedin.com/in/thibault-merle-946187311/","Producer"),
        M("Tao Rimet","https://www.linkedin.com/in/tao-rimet-256a21330/","Référent Game Design · Level Design","Game Design Lead · Level Design"),
        M("Victor Cardineau","https://www.linkedin.com/in/victor-cardineau-234735437/","System Design"),
        M("Dylan Dessalines","","Technical Design"),
        M("Romain Nicoghossian","https://www.linkedin.com/in/romain-nicoghossian-a39151290/","Level Design"),
        M("Baptiste Feron","https://www.linkedin.com/in/baptiste-feron-51232b264/","Narrative Design") ],
    art:[
        M("Thomas Vauché","https://www.linkedin.com/in/thomas-vauch%C3%A9-8181a3333/","Référent Game Art · Level Art","Game Art Lead · Level Art"),
        M("Alexis Tassan-Toffola","https://www.linkedin.com/in/alexis-tassan-toffola-861035366/","Environment Art"),
        M("Erwan Rezkallah","https://www.linkedin.com/in/erwan-rezkallah-8a17073a1/","Environment Art"),
        M("Lou Azzi","https://www.linkedin.com/in/lou-azzi-6a3076333/","Environment Art"),
        M("Méline Billot-Biota","https://www.linkedin.com/in/m%C3%A9line-billot-biota-85a3b02b6/","Technical Art · VFX"),
        M("Naëlle Bigouraux","https://www.linkedin.com/in/na%C3%ABlle-bigouraux-4237363a3/","Character Art"),
        M("Théo David","https://www.linkedin.com/in/th%C3%A9o-david-94080a3b6/","Character Art"),
        M("Clémentine Guillaume","https://www.linkedin.com/in/clementine-guillaume-545ab522a/","Concept Art"),
        M("Léa Libert","https://www.linkedin.com/in/l%C3%A9a-libert/","Concept Art") ] },
  { num:4, nom:"Wakfu Riders", genre:"course arcade · Wakfu", genreEn:"arcade racing · Wakfu",
    design:[
        M("Thibault Merle","https://www.linkedin.com/in/thibault-merle-946187311/","Producer"),
        M("Guillaume Soyez-Martin","https://www.linkedin.com/in/guillaume-soyez-martin-71a863253/","Référent Game Design · Narrative Design","Game Design Lead · Narrative Design"),
        M("Pierre Royer","https://www.linkedin.com/in/pierre-royer-0b0727357/","System Design"),
        M("Malo Fougères","https://www.linkedin.com/in/malo-foug%C3%A8res-65476938b/","Technical Design"),
        M("Matthias Gimenez","https://www.linkedin.com/in/matthias-gimenez-583615375/","Level Design"),
        M("Yaël Deschemaker","https://www.linkedin.com/in/ya%C3%ABl-deschemaker/","Level Design"),
        M("Tom Rossignol","https://www.linkedin.com/in/tom-rossignol-63148a3b8/","Généraliste","Generalist") ],
    art:[
        M("Maëlys Monfort","https://www.linkedin.com/in/ma%C3%ABlysmonfort/","Référent Game Art · Concept Art","Game Art Lead · Concept Art"),
        M("Léa Millier","https://www.linkedin.com/in/l%C3%A9a-millier-713388283/","Level Art"),
        M("Enzo Rouminieras","https://www.linkedin.com/in/enzo-rouminieras-b2a167333/","Environment Art"),
        M("Allan Goniak","https://www.linkedin.com/in/allan-goniak-267044307/","Environment Art"),
        M("Milo Carrara","https://www.linkedin.com/in/milo-carrara-03782541a/","Environment Art"),
        M("Nicolas Abram","https://www.linkedin.com/in/nicolas-abram-38b1433a9/","Technical Art · VFX"),
        M("Lisa Canovas","https://www.linkedin.com/in/lisa-canovas-21915522b/","Character Art"),
        M("Fanny Bernhard","https://www.linkedin.com/in/fanny-bernhard-4a81a6333/","Character Art"),
        M("Sarah Ounali","https://www.linkedin.com/in/sarah-ounali-6a1a47271/","Concept Art") ] }
];


/* ---------- ACCUEIL : montage des jeux et frise des productions ----------
   VITRINE : le montage muet de l'accueil ; chaque jeu y occupe « seg » secondes, dans l'ordre de « jeux ».
   La légende suit le jeu à l'écran et mène à sa page. FRISE : un jalon par production ;
   go vide = projet pas encore publié (jalon grisé, sans lien). */
const VITRINE = { video:"videos/accueil-montage.mp4", videoM:"videos/accueil-montage-m.mp4", poster:"videos/accueil-montage-poster.jpg", seg:4, jeux:[   // [jeu, page, production FR, production EN]
  ["HellStorm","#/pro/workshop-fusion-novembre-2025","Workshop Fusion","Fusion Workshop"],
  ["Wakfu Riders","#/pro/workshop-fusion-novembre-2025","Workshop Fusion","Fusion Workshop"],
  ["Vampire Hunter E-Cycle","#/pro/workshop-rogue-lite-fevrier-2026","Workshop Rogue-lite","Rogue-lite Workshop"],
  ["Mad Max Fury Rogue","#/pro/workshop-rogue-lite-fevrier-2026","Workshop Rogue-lite","Rogue-lite Workshop"],
  ["Le Castor et l'Écureuil","#/pro/projets-de-fin-d-annee-quatre-jeux-en-parallele-mai-juin-2026","Fin d'année 2026","End of year 2026"],
  ["Project GLOW","#/pro/projets-de-fin-d-annee-quatre-jeux-en-parallele-mai-juin-2026","Fin d'année 2026","End of year 2026"],
  ["Insight","#/pro/projets-de-fin-d-annee-quatre-jeux-en-parallele-mai-juin-2026","Fin d'année 2026","End of year 2026"],
  ["The Flowering Dead","#/pro/projets-de-fin-d-annee-quatre-jeux-en-parallele-mai-juin-2026","Fin d'année 2026","End of year 2026"]
] };
/* « Ma façon de produire » (accueil, sous le montage des jeux) : [principe, texte, page qui le prouve, libellé du lien] */
const PRINCIPES = {
  fr:{ titre:"Ma façon de produire", items:[
    ["Déléguer le suivi aux référents","Dès mon premier workshop, j'ai confié les dailies aux référents de chaque équipe : elles avançaient sans dépendre de ma présence. Je l'ai reconduit sur tous les projets suivants.","#/pro/workshop-fusion-novembre-2025","Workshop Fusion"],
    ["Décider des cuts avant d'en avoir besoin","42 tâches sacrifiables listées dès le départ : quand le temps a manqué, on savait quoi laisser de côté.","#/pro/workshop-rogue-lite-fevrier-2026","Workshop Rogue-lite"],
    ["Négocier le scope pour éviter le crunch","La génération procédurale simulée, validée par le jury, a écarté le risque de crunch.","#/pro/workshop-rogue-lite-fevrier-2026","Workshop Rogue-lite"],
    ["Tester tôt et changer le jeu selon les retours","Le playtest a montré que le castor manquait de gameplay : nous avons repensé le level design pour lui donner plus de place.","#/pro/projets-de-fin-d-annee-quatre-jeux-en-parallele-mai-juin-2026","Fin d'année 2026"] ] },
  en:{ titre:"How I produce", items:[
    ["Delegate tracking to the leads","From my first workshop, I handed the dailies to each team's leads: the teams moved forward without depending on my presence. I have done so on every project since.","#/pro/workshop-fusion-novembre-2025","Fusion Workshop"],
    ["Decide on cuts before they are needed","42 expendable tasks listed from the start: when time ran short, we knew what to set aside.","#/pro/workshop-rogue-lite-fevrier-2026","Rogue-lite Workshop"],
    ["Negotiate scope to avoid crunch","The simulated procedural generation, approved by the jury, removed the risk of crunch.","#/pro/workshop-rogue-lite-fevrier-2026","Rogue-lite Workshop"],
    ["Test early and change the game based on feedback","The playtest showed the beaver lacked gameplay: we reworked the level design to give it more room.","#/pro/projets-de-fin-d-annee-quatre-jeux-en-parallele-mai-juin-2026","End of year 2026"] ] }
};
const FRISE = [   // jalons de l'accueil, dans l'ordre chronologique ; perso:1 = projet personnel (en bleu) ; go vide = page pas encore publiée (jalon grisé)
  { quand:"Janvier 2025", when:"January 2025", fr:"Marché africain", en:"African market", metaFr:"analyse de marché", metaEn:"market analysis", go:"#/perso/le-marche-africain-du-jeu-video-le-cas-du-nigeria", perso:1 },
  { quand:"Avril 2025", when:"April 2025", fr:"Castalie's Tears", en:"Castalie's Tears", metaFr:"Game Design · GDD", metaEn:"Game Design · GDD", go:"#/perso/castalie-s-tears", perso:1 },
  { quand:"Juin 2025", when:"June 2025", fr:"Fin d'année", en:"End of year", metaFr:"2 jeux · 2 équipes", metaEn:"2 games · 2 teams", go:"" },
  { quand:"Novembre 2025", when:"November 2025", fr:"Workshop Fusion", en:"Fusion Workshop", metaFr:"2 jeux · 29 personnes", metaEn:"2 games · 29 people", go:"#/pro/workshop-fusion-novembre-2025" },
  { quand:"Février 2026", when:"February 2026", fr:"Workshop Rogue‑lite", en:"Rogue‑lite Workshop", metaFr:"2 jeux · 28 personnes", metaEn:"2 games · 28 people", go:"#/pro/workshop-rogue-lite-fevrier-2026" },
  { quand:"Mars 2026", when:"March 2026", fr:"Wyrdfall", en:"Wyrdfall", metaFr:"budget, 48 mois", metaEn:"budget, 48 months", go:"#/perso/wyrdfall", perso:1 },
  { quand:"Mai – juin 2026", when:"May – June 2026", fr:"Fin d'année", en:"End of year", metaFr:"4 jeux · 54 personnes", metaEn:"4 games · 54 people", go:"#/pro/projets-de-fin-d-annee-quatre-jeux-en-parallele-mai-juin-2026" },
  { quand:"Octobre 2026", when:"October 2026", fr:"Studio Jira", en:"Jira studio", metaFr:"Jira · Scrum", metaEn:"Jira · Scrum", go:"#/perso/projet-jira-et-agile-un-studio-en-mise-en-situation-octobre-2026", perso:1 },
  { quand:"Novembre 2026", when:"November 2026", fr:"Wrath of the Highborns", en:"Wrath of the Highborns", metaFr:"budget, Jira", metaEn:"budget, Jira", go:"#/perso/wrath-of-the-highborns", perso:1 }
];
const PROJECTS_FR = {
  pro: [
    P({ id:"projets-de-fin-d-annee-quatre-jeux-en-parallele-mai-juin-2026", cat:"Projets de fin d'année · Mai-juin 2026", title:"Quatre jeux en parallèle", bandeau:[["images/fda-castor.jpg","Le Castor et l'Écureuil"],["images/fda-glow.jpg","Project GLOW"],["images/fda-insight.jpg","Insight"],["images/fda-flowering.jpg","The Flowering Dead"]], video:{src:"videos/fda-montage.mp4", srcM:"videos/fda-montage-m.mp4",poster:"videos/fda-montage-poster.jpg"}, large:true, nocover:true,   // nocover:true = pas de grande image en tête de la page de détails
        desc:"La production d'une promotion entière par un seul producer, du lancement à la livraison au jury, avec une crise de direction artistique à mi-parcours.", carte:"Quatre jeux pour une promotion entière, et une crise de direction artistique surmontée par une pause et deux playtests communs.",
        img:PRO1.thumb,
        infos:{ "Rôle":"Producer", "Équipe":"4 équipes de 13 à 14 personnes (54 au total)", "Durée":"27 mai – 24 juin 2026", "Outils":"Excel · PowerPoint (OneDrive) · Discord" },
        survol:{ moteur:"Unreal Engine", logo:"images/unreal-engine.png", items:["Producer","4 équipes de 13 à 14","Genres variés","4 semaines"] },
        cle:["Quatre vertical slices en quatre semaines, pour toute une promotion de 54 personnes","Seul producer des quatre jeux, avec deux référents par groupe pour le suivi au quotidien","Face à une crise de direction artistique commune aux quatre groupes, suspendre la production avec les référents pour recentrer la vision, puis organiser deux playtests communs","Quatre jeux livrés au jury à la date prévue, 93 % des 1 387 tâches terminées"],
        apercu:"J'étais le seul producer des quatre jeux de la promotion, soit 54 personnes et quatre vertical slices à livrer en quatre semaines. En deuxième semaine, la même crise de direction artistique a touché les quatre équipes. J'ai suspendu la production une journée et demie avec les référents pour recentrer la vision, puis j'ai organisé deux playtests communs et revu les priorités de chaque groupe. Les quatre jeux sont arrivés au jury à la date prévue, avec **93 % des 1 387 tâches terminées**.",
        contenu:[
          BANDE("I","Le cadre du projet",[
            LIGNE([
              T("Le projet de fin d'année réunit les Game Designers et Game Artists de deuxième année autour de jeux entre le III et le AAA. Deux jurys de sélection ont retenu quatre projets."),
              T("Chaque équipe devait livrer une **vertical slice jouable sur PC**, sous Unreal ou Unity, avec sa documentation, une vidéo de gameplay et une présentation au jury.")
            ],[ FICHE("Les contraintes",["Quatre jeux en quatre semaines, du 27 mai au 24 juin, pour un seul producer et plus de cinquante personnes","Cinq milestones : Intentions, Proof of Concept, Alpha, Bêta et Gold","5 à 15 minutes de jeu, avec un niveau habillé, les menus et les effets, sans bug bloquant","Le conseil de l'école : mieux vaut moins, mais de qualité et fini"]) ]),
            LIGNE([ KEYART([
                      ["images/fda-castor.jpg","Le Castor et l'Écureuil","Un puzzle platformer où des animaux tentent de sauver leur environnement menacé en neutralisant les infrastructures humaines qui détruisent la nature de l'Anjou."],
                      ["images/fda-glow.jpg","Project GLOW","Un jeu d'action-aventure à la troisième personne, dans l'esprit d'Infamous Second Son, où un adolescent rebelle doté de pouvoirs de portail doit renverser la corporation qui corrompt les gangs et pollue la ville.",1],
                      ["images/fda-insight.jpg","Insight","Un couple marié résout des énigmes et relève des épreuves grâce aux pouvoirs que leur confèrent les yeux qu'ils découvrent, pour atteindre chacun son objectif dans un manoir des années 1930 au nord du Massachusetts."],
                      ["images/fda-flowering.jpg","The Flowering Dead","Un boss rush où des survivants luttent pour leur vie dans un monde post-apocalyptique envahi de plantes et d'animaux mutants."]
                    ]) ])
          ]),
          BANDE("II","Organiser quatre équipes en parallèle",[
            LIGNE([
              T("Avec plus de cinquante personnes, je ne pouvais pas être dans chaque salle. Nous avons donc **lancé les productions en promotion entière**, pour que tous partent des mêmes consignes, outils et méthode."),
              T("Avec les intervenants, j'ai désigné deux référents par groupe, un en Game Design et un en Game Art. Leurs dailies assuraient le suivi quand j'étais ailleurs, et je restais le lien avec les intervenants.")
            ],[ SCHEMA("orga") ])
          ]),
          BANDE("III","Planifier et suivre la production",[
            LIGNE([
              T("L'école fixait les milestones en Waterfall, et les équipes travaillaient en **Agile**, par sprints. Je devais relier les deux, avec un suivi assez homogène pour comparer les quatre groupes."),
              T("J'ai construit ce suivi sur Excel, un outil que toute l'équipe connaissait : un macro-planning par groupe pour les sprints et les milestones, un micro-planning pour les 1 387 tâches (sprint, priorité, difficulté, statut).")
            ],[ IMG(PRO1.macro,"Le macro-planning Excel de chaque groupe : ① les phases, ② les milestones de l'école, ③ les sprints, ④ les week-ends","pano") ]),
            LIGNE([
              T("Tenus à jour en continu, ces statuts rendaient les retards visibles sprint par sprint.")
            ],[ IMG(PRO1.micro,"Extrait du micro-planning d'un des groupes : ① les compteurs, dont 21 cuts et 7 tâches en retard, ② le sprint de chaque tâche, ③ sa priorité et son statut","pano") ])
          ]),
          BANDE("IV","Gérer la crise de direction artistique",[
            LIGNE([
              T("En deuxième semaine, le même problème est apparu dans les quatre groupes : **la direction artistique était confuse**. Les retards ont vite atteint deux à trois jours."),
              T("J'ai organisé des réunions d'urgence avec chaque groupe. Les références étaient trop vastes, et la recherche du démarrage trop courte. J'ai décidé avec les référents de suspendre la production le temps de recentrer la vision : environ une journée et demie, un peu plus ou un peu moins selon les groupes. Continuer à produire sur une direction floue n'aurait fait qu'accroître le retard."),
              T("Je devais faire repartir chaque groupe motivé, avec une direction claire.")
            ],[ SCHEMA("planning","Calendrier de la production : sprints, milestones, crise de mi-parcours et playtests") ]),
            LIGNE([
              T("Pour Project GLOW, j'ai décidé avec les référents de passer en cuts plusieurs assets hors cadre. Pour Le Castor et l'Écureuil, j'ai arbitré le rendu attendu et revu la planification du Level Art et du shader atmosphérique. J'ai demandé une scène de référence pour fixer la qualité visée.")
            ],[ IMG(PRO1.kill,"Les cuts dans le suivi de Project GLOW : ① 10 tâches passées en cuts, ② leur statut Killed, ③ presque toutes au sprint 2","pano") ]),
            LIGNE([
              
            ],[ IMG("images/fda-castor-ld.webp","Le Castor et l'Écureuil : du blockout au Level Art et au shader atmosphérique revus après la crise") ])
          ]),
          BANDE("V","Organiser les playtests et redéfinir les priorités",[
            LIGNE([
              T("Il restait deux semaines. J'ai organisé **deux sessions de playtest communes aux quatre groupes**, ouvertes aux joueurs des autres promotions."),
              T("Les retours, nombreux et souvent critiques, sont arrivés sur un moral déjà bas. J'ai gardé l'essentiel avec chaque équipe et redéfini les priorités. Voir des inconnus apprécier les jeux a aussi relancé l'énergie.\n\nChez Le Castor et l'Écureuil, le playtest a montré que le castor était moins agréable à jouer que l'écureuil, faute de gameplay : nous avons repensé le level design de certaines scènes pour lui donner plus de place. Chez Insight, les retours ont montré qu'il fallait recadrer et clarifier les énigmes.")
            ],[ CAROUSEL([["images/fda-playtest-form.jpg","Le formulaire de retour du playtest du Castor et l'Écureuil : 22 réponses"],["images/fda-playtest-perso.jpg","Une section du questionnaire : l'appréciation des personnages"],["images/fda-playtest-coherence.jpg","Une section du questionnaire : la cohérence du design, notée de 1 à 7"]]) ])
          ]),
          BANDE("VI","Les quatre jeux livrés",[
            LIGNE([
              T("Les milestones de l'école n'ont pas bougé : avec la pause, les cuts et les nouvelles priorités, les quatre jeux ont été livrés à la date prévue, le 24 juin. Le jury a souligné leur qualité et le travail des équipes.")
            ],[ CAROUSEL([["images/fda-castor-jeu.webp","Le Castor et l'Écureuil : le menu principal et la forêt en jeu"],["images/fda-insight-1.jpg","Insight : la bibliothèque du manoir"],["images/fda-insight-2.jpg","Insight : la grande salle et ses lustres"],["images/fda-insight-3.jpg","Insight : la lunette astronomique de la mezzanine"],["images/fda-flowering-1.jpg","The Flowering Dead : la ville envahie par les plantes"],["images/fda-flowering-2.jpg","The Flowering Dead : un passage sous les arcades"],["images/fda-flowering-3.jpg","The Flowering Dead : le beffroi et la tour"],["images/fda-glow-jeu.jpg","Project GLOW en jeu : une rue barrée par une grille"]]) ]),
            LIGNE([
              T("Pour Project GLOW, on voit la ville passer du plan au blockout, puis au Level Art et à la lumière.")
            ],[ CAROUSEL([["images/fda-glow-plan.webp","Project GLOW : du plan du niveau à la ville finale, vue du dessus"],["images/fda-glow-editeur.jpg","Project GLOW : la ville dans l'éditeur"]]) ])
          ]),
          BANDE("VII","Ce que j'en retiens",[
            LIGNE([
              T("Appliqué depuis les workshops : des référents pour déléguer le suivi, et des playtests ouverts aux joueurs extérieurs avant la fin.\n\nC'était ma première production pour une promotion entière. La crise m'a appris à **écouter les besoins de chaque équipe** avant d'appliquer ce que je croyais savoir, et à déléguer."),
              T("Sur ce projet, la scène de référence est venue après la crise. Sur un projet de cette taille, je la ferais créer dès le départ dans le moteur, avec un prop à la qualité visée, pour montrer la direction artistique dès la première semaine."),
              T("Je donnerais aussi aux référents un format de daily plus court, centré sur l'objectif du sprint et les blocages.")
            ])
          ]),
          BANDE("VIII","Les jeux en vidéo",[
            LIGNE([
              T("Les vidéos de gameplay livrées par chaque équipe avec sa vertical slice."),
              VIDEOS(VIDEOS_FDA)
            ])
          ]),
          BANDE("IX","Les équipes",[
            LIGNE([
              T("Ces quatre jeux sont avant tout le travail de leurs équipes."),
              EQUIPES(EQUIPES_FDA)
            ])
          ])
        ] }),
    P({ title:"Workshop Rogue-lite – Février 2026", bandeau:[["images/rogue-vh-keyart.jpg","Vampire Hunter E-Cycle"],["images/rogue-mm-keyart.jpg","Mad Max Fury Rogue"]], video:{src:"videos/rogue-montage.mp4", srcM:"videos/rogue-montage-m.mp4",poster:"videos/rogue-montage-poster.jpg"}, large:true, nocover:true,
        desc:"Quinze jours pour livrer deux rogue-lites jouables sous Unity, chacun d'après une licence de film.",
        carte:"Deux rogue-lites livrés en quinze jours, avec des cuts préparés à l'avance et une génération procédurale simulée pour tenir la date.",
        survol:{ moteur:"Unity", logo:"images/unity.svg", items:["Producer","2 équipes de 14","Rogue-lite","15 jours"] }, img:"images/rogue-thumb.jpg",
        infos:{ "Rôle":"Producer", "Équipe":"2 équipes de 14 personnes", "Durée":"2 – 20 février 2026 (15 jours ouvrés)", "Outils":"Excel · PowerPoint · Miro · Discord" },
        cle:["Deux rogue-lites jouables en 15 jours, avec une génération procédurale imposée","Seul producer des deux équipes (28 personnes), en lien avec les intervenants dans le rôle d'éditeurs","Simuler la génération procédurale de Mad Max Fury Rogue par des checkpoints, un compromis négocié avec les intervenants et validé par le jury","Deux jeux jouables de bout en bout, 94 % et 92 % des tâches terminées, sans crunch"],
        apercu:"J'ai suivi les deux équipes de ce workshop de quinze jours, 28 personnes, chacune sur un rogue-lite en 2,5D sous Unity tiré d'une licence de film. Dès le premier sprint, la génération procédurale de Mad Max Fury Rogue a pris du retard. J'ai négocié avec les intervenants de la simuler par des checkpoints, un compromis ensuite validé par le jury. Avec les cuts préparés à l'avance, les deux jeux sont arrivés **jouables de bout en bout**, sans crunch.",
        contenu:[
          BANDE("I","Le cadre du projet",[
            LIGNE([
              T("Le cahier des charges était dense pour quinze jours : une boucle « run, mort, amélioration », un HUB, cinq salles de combat et trois salles iconiques assemblées procéduralement, une économie de monnaies, un boss, un combat complet, les menus et toute la documentation.")
            ],[ FICHE("Les contraintes",["Deux jeux à produire en même temps","Cinq milestones en quinze jours : Intentions, Proof of Concept, Alpha, Bêta, Gold","Une licence de film imposée à chaque équipe : Vampire Hunter D: Bloodlust et Mad Max: Fury Road","Le conseil de l'école : ne pas voir trop grand"]) ]),
            LIGNE([ KEYART([
                      ["images/rogue-vh-keyart.jpg","Vampire Hunter E-Cycle","Le Groupe 3 a reçu Vampire Hunter D: Bloodlust et en a fait un rogue-lite gothique, dans les salles d'un château."],
                      ["images/rogue-mm-keyart.jpg","Mad Max Fury Rogue","Le Groupe 4 a reçu Mad Max: Fury Road et en a fait un rogue-lite post-apocalyptique, entre désert et cavernes."]
                    ]) ])
          ]),
          BANDE("II","Planifier à deux niveaux",[
            LIGNE([
              T("Les deux équipes suivaient **trois sprints d'une semaine**, calés sur les milestones de l'école : blocking et assets essentiels, puis rendu final et système d'attaque, puis équilibrage et polish.")
            ],[ CHIFFRES([["573","tâches suivies"],["94 % et 92 %","tâches terminées (Vampire Hunter, Mad Max)"],["3","sprints d'une semaine"],["5","milestones en quinze jours"]]) ]),
            LIGNE([
              IMG("images/rogue-planning-annote.png","Le planning de production : ① les milestones de l'école, ② les sprints d'une semaine, ③ les week-ends","pano")
            ]),
            LIGNE([
              T("Chaque équipe avait son backlog Excel (336 tâches pour Vampire Hunter E-Cycle, 237 pour Mad Max Fury Rogue), avec pour chaque tâche une personne, un sprint, une difficulté, une priorité et un statut."),
              T("La charge s'est concentrée au démarrage, et l'environnement était le poste le plus lourd des deux productions.")
            ]),
            LIGNE([
              IMG("images/rogue-mm-backlog-annote.png","Extrait du backlog de Mad Max Fury Rogue : ① les 237 tâches, ② le statut de chacune, ③ la répartition des statuts")
            ])
          ]),
          BANDE("III","Préparer les cuts",[
            LIGNE([
              T("Avec les référents, j'ai dressé une **liste de tâches sacrifiables** : tout ce qui sortait du critical path, donc les premiers cuts si le temps manquait. 28 tâches pour Vampire Hunter E-Cycle, 14 pour Mad Max Fury Rogue ; la plupart ne sont jamais entrées en sprint."),
              T("En production, nous avons fait sept cuts par équipe sans toucher au cœur du jeu, comme le gestionnaire de musique de Vampire Hunter E-Cycle ou le second ennemi de Mad Max Fury Rogue.")
            ],[ FICHE("Mis de côté chez Vampire Hunter E-Cycle",["Un double saut et un système de dialogue","Une salle maudite et un inventaire","Des VFX de décor : feu de cheminée, braises, flaques d'eau","42 tâches sacrifiables pour les deux jeux"]) ]),
            LIGNE([
              T("Le marché représentait cinq des quatorze tâches de Mad Max Fury Rogue, et il a été écarté d'un bloc.")
            ],[ TABLEAU("La liste sacrifiable de Mad Max Fury Rogue : 14 tâches",["Élément","Tâches (département)"],[
                ["Lance-flammes","FX (Tech Artist), modélisation (Enviro Artist), concept de l'ennemi (Concept Artist)"],
                ["Tuyaux","Trim et tuyaux modulaires (Enviro Artist)"],
                ["Marché","Concept et UI (Concept Artist), décor modulaire (Enviro Artist), système (System Design), intégration (Tech)"],
                ["Écran de chargement","Concept Artist"],
                ["Grenade","Tech"],
                ["Variation d'arme au corps à corps","Enviro Artist"],
                ["Ramasser un bâton au sol","Tech"]
              ], true) ])
          ]),
          BANDE("IV","Suivre deux équipes en même temps",[
            LIGNE([
              T("Dans chaque équipe, deux référents animaient les **dailies**. Je changeais de groupe un jour sur deux, et ils me faisaient un compte rendu."),
              T("Entre-temps, je passais dans les salles lever les blocages, et je faisais le point avec chaque équipe en revue de sprint."),
              T("Le shader d'outlines de Vampire Hunter E-Cycle, essentiel à la direction artistique, a pris du retard dès le premier sprint : j'ai revu le planning, et nous avons sacrifié des VFX de la liste pour le terminer."),
              T("Je participais aux réunions des System Designers pour recadrer le scope, trancher si besoin et vérifier que chaque solution tenait dans le temps prévu.")
            ],[ IMG("images/rogue-vh-ld-la.webp","Une salle de Vampire Hunter E-Cycle, du blocking au level art") ])
          ]),
          BANDE("V","Simuler la génération procédurale",[
            LIGNE([
              T("Chez Mad Max Fury Rogue, la génération procédurale, cœur imposé du rogue-lite, s'est révélée bien plus complexe que prévu et accusait déjà du retard à la fin du premier sprint."),
              T("Avec le référent Game Design, j'ai cherché un compromis avec les intervenants, dans le rôle d'éditeurs. Nous avons choisi de **simuler le procédural** par des checkpoints préparés dans le level design, qui donnaient l'illusion d'une génération aléatoire. Le jury l'a validé en amont, et le projet a été bien reçu."),
              T("Cet accord a écarté le risque de crunch et recentré l'équipe sur l'essentiel du jeu.")
            ],[ CAROUSEL([["images/rogue-mm-ld-1.webp","Le blocking du niveau de Mad Max Fury Rogue"],["images/rogue-mm-ld-2.webp","Le niveau de Mad Max Fury Rogue en blocking, avec ses ennemis"]]) ])
          ]),
          BANDE("VI","Tester et livrer",[
            LIGNE([
              T("Chez Vampire Hunter E-Cycle, la QA est restée interne (questionnaire, God Mode, playtests UX), faute de temps pour inviter des joueurs extérieurs. Chez Mad Max Fury Rogue, la conduite des véhicules et les collisions avec le décor posaient problème. J'ai décidé de repousser les playtests externes et de concentrer l'équipe sur des tests internes, pour repérer et corriger d'abord les bugs les plus urgents."),
              T("Le jour du jury, les deux jeux étaient jouables de bout en bout. Les cuts, comme trois salles de combat sans level art final, n'ont pas compromis l'expérience.")
            ],[ CAROUSEL([["images/rogue-vh-autel.jpg","Vampire Hunter E-Cycle en jeu"],["images/rogue-vh-ruines.jpg","Vampire Hunter E-Cycle : une salle en ruines"],["images/rogue-vh-galerie.jpg","Vampire Hunter E-Cycle : une galerie du château"],["images/rogue-vh-salle-rouge.jpg","Vampire Hunter E-Cycle : une salle du château"],["images/rogue-mm-jeu.jpg","Mad Max Fury Rogue en jeu, avec son interface"]]) ])
          ]),
          BANDE("VII","Ce que j'en retiens",[
            LIGNE([
              T("Ce workshop m'a appris à **décider des cuts avant d'en avoir besoin** : avec une liste prête, on sait quoi laisser de côté quand le temps manque."),
              T("Avec le recul, j'aurais dû adapter en cours de route les objectifs de sprint communs aux deux équipes, au vu des difficultés de chacune."),
              T("J'ai aussi appris qu'un playtest externe n'a de sens que sur un jeu assez stable : quand ce n'est pas le cas, des tests internes ciblés sont plus utiles.")
            ])
          ]),
          BANDE("VIII","Les jeux en vidéo",[
            LIGNE([
              T("Une partie complète de chaque jeu, de l'écran de départ jusqu'à la fin du run."),
              VIDEOS(VIDEOS_ROGUE)
            ])
          ]),
          BANDE("IX","Les équipes",[
            LIGNE([
              T("Ces deux jeux sont avant tout le travail de leurs équipes."),
              EQUIPES(EQUIPES_ROGUE)
            ])
          ])
        ] }),
    P({ title:"Workshop Fusion – Novembre 2025", bandeau:[["images/fusion-hs-keyart.jpg","HellStorm"],["images/fusion-wk-keyart.jpg","Wakfu Riders"]], video:{src:"videos/fusion-montage.mp4", srcM:"videos/fusion-montage-m.mp4",poster:"videos/fusion-montage-poster.jpg"}, large:true, nocover:true,
        desc:"Quinze jours de travail pour livrer deux vertical slices de course sous Unreal Engine 5, chacune née de la fusion d'un jeu rétro et d'une licence.",
        carte:"Deux jeux de course nés de la fusion d'un gameplay et d'une licence, avec mes premiers dailies et des assets classés par priorité.",
        survol:{ moteur:"Unreal Engine", logo:"images/unreal-engine.png", items:["Producer","2 équipes de 14 et 15","Racing · Fusion","15 jours"] }, img:"images/fusion-thumb.jpg",
        infos:{ "Rôle":"Producer", "Équipe":"2 équipes de 14 et 15 personnes", "Durée":"3 – 28 novembre 2025 (15 jours de travail)", "Outils":"Excel · Discord · Miro · PowerPoint" },
        cle:["Deux jeux de course en 15 jours, nés de la fusion d'un gameplay de référence et d'une licence imposée","Seul producer des deux équipes (29 personnes), premier workshop avec des dailies confiés aux référents","Garder le gameplay lisible : deux compétences et une ultime chez Wakfu Riders, matchmaking cut chez HellStorm","Deux vertical slices livrées, 97 % et 98 % des tâches terminées"],
        apercu:"J'ai suivi les deux équipes de ce workshop : 29 personnes et quinze jours pour livrer une vertical slice de jeu de course sous Unreal Engine 5. Chaque jeu fusionnait le gameplay d'une référence avec une licence imposée : HellStorm mêlait *Motorstorm* à *Doom*, Wakfu Riders *Street Racer* à *Wakfu*. Pour garder le gameplay lisible, nous avons limité Wakfu Riders à deux compétences et une ultime, et coupé le matchmaking de HellStorm. C'était aussi mon premier workshop avec des dailies confiés aux référents. Au jury, **97 % et 98 % des tâches** étaient terminées.",
        contenu:[
          BANDE("I","Le cadre du projet",[
            LIGNE([
              T("La consigne demandait quelques minutes de jeu compréhensibles sans explication, et une vraie fusion qui garde l'essence du jeu d'origine.\n\nToute la difficulté était là : obtenir deux jeux à l'identité marquée, qui ne se perdent pas entre gameplay de référence et licence. J'ai mis en place des réunions pour choisir la direction artistique et fixer les éléments de gameplay iconiques, puis, si nécessaire, des réunions en petits comités.\n\nChez Wakfu Riders, le débat portait sur les classes et le nombre de compétences par personnage. J'ai poussé pour n'en garder que deux, simples, et une ultime : le jeu devait rester compréhensible en quelques minutes, sans explication."),
              T("J'avais pour tâche de tenir le document de gestion de production : planning macro et micro, burndown chart hebdomadaire, dashboard général et par personne.")
            ],[ FICHE("Les contraintes",["Deux jeux en même temps, pour un seul producer et 29 personnes","Quinze jours de travail, du 3 au 28 novembre 2025","Un jeu de type III visant le AAA, en modèle premium","Trois revues de l'équipe pédagogique avant le jury"]) ]),
            LIGNE([ KEYART([
                      ["images/fusion-hs-keyart.jpg","HellStorm","Le Groupe 3 a reçu le gameplay de Motorstorm et la licence Doom, et en a fait une course tout-terrain en enfer."],
                      ["images/fusion-wk-keyart.jpg","Wakfu Riders","Le Groupe 4 a reçu le gameplay de Street Racer et la licence Wakfu, et en a fait une course arcade à coups de sorts, dans un village de vignerons."]
                    ]) ])
          ]),
          BANDE("II","Planifier en quatre sprints",[
            LIGNE([
              T("Les deux équipes suivaient **quatre sprints** calés sur les revues de l'école : conception, prototype jusqu'aux playtests des 3C et du blocking, build jouable de bout en bout, puis polish et retours de QA.")
            ],[ CHIFFRES([["568","tâches suivies"],["97 % et 98 %","tâches terminées (HellStorm, Wakfu Riders)"],["4","sprints"],["3","revues avant le jury"]]) ]),
            LIGNE([ CAROUSEL([["images/fusion-hs-macro-annote.png","Le macroplanning de HellStorm : ① les phases, ② les sprints et leur objectif, ③ les jours non travaillés"],["images/fusion-wk-macro-annote.png","Le macroplanning de Wakfu Riders, calé sur le même calendrier : ① les phases, ② les sprints et leur objectif, ③ les jours non travaillés"]],"pano") ]),
            LIGNE([
              T("Chaque équipe avait son backlog Excel, rangé par epic et par story (220 tâches pour HellStorm, 348 pour Wakfu Riders), avec un onglet par sprint et un par membre."),
              T("L'environnement était le poste le plus lourd : 72 tâches chez HellStorm, 131 chez Wakfu Riders.")
            ],[ CAROUSEL([["images/fusion-wk-carte.jpg","La carte de Wakfu Riders en construction dans Unreal Engine"],["images/fusion-wk-village.jpg","Wakfu Riders : le village et ses vignes dans l'éditeur"]]) ]),
            LIGNE([ CAROUSEL([["images/fusion-hs-backlog-annote.png","Extrait du backlog de HellStorm : ① les tâches rangées par epic et par story, ② leur statut, ③ leur priorité"],["images/fusion-wk-backlog-annote.png","Extrait du backlog de Wakfu Riders : ① les tâches rangées par epic et par story, ② leur statut, ③ leur priorité"],["images/fusion-hs-dashboard.png","Le dashboard de HellStorm : avancement global et accès aux sprints"],["images/fusion-wk-dashboard.png","Le dashboard de Wakfu Riders : 341 tâches terminées sur 348"]],"pano") ])
          ]),
          BANDE("III","Suivre deux équipes",[
            LIGNE([
              T("C'était mon premier workshop avec des **dailies**. Je les ai confiés aux référents de chaque équipe : avec deux groupes, je ne pouvais pas être à chacun, et les équipes avançaient sans dépendre de ma présence. Je faisais le point avec elles aux revues hebdomadaires."),
              T("Avec les référents, j'ai réparti les tâches entre Game Artists et Game Designers, en équilibrant la charge de chacun."),
              T("Chez HellStorm, quatre documents, dont les personas et la concept map, ont pris du retard au sprint 3 ; je les ai reportés au sprint 4, où ils ont été terminés.")
            ],[ CAROUSEL([["images/fusion-hs-monocycle-concept.jpg","HellStorm : le concept du monocycle"],["images/fusion-hs-monocycle-3d-1.jpg","Le monocycle modélisé en 3D"],["images/fusion-hs-monocycle-3d-2.jpg","Le monocycle, vu de l'autre côté"],["images/fusion-hs-voiture-concept.jpg","HellStorm : le concept de la voiture"],["images/fusion-hs-voiture-3d.jpg","La voiture modélisée en 3D"],["images/fusion-hs-ui.jpg","L'écran de sélection de la carte, en cours d'intégration"]]) ])
          ]),
          BANDE("IV","Classer les assets par priorité",[
            LIGNE([
              T("Les listes d'assets étaient **classées par priorité** dès le départ. Chez HellStorm, les 15 props prioritaires ont tous été réalisés ; les 13 laissés de côté étaient surtout des variantes de bâtiments et de rochers."),
              T("Chez Wakfu Riders, 40 assets de décor sur 47 ont été réalisés, les sept restants étant de priorité basse. Les sons, notés de 1 à 10 avec parfois un son de remplacement, ont été produits à 23 sur 33."),
              T("En production, il n'y a eu que deux cuts chez HellStorm, et cinq chez Wakfu Riders. J'ai décidé avec le System Designer et le référent Game Design de cut le matchmaking de HellStorm : il n'était pas nécessaire au prototype, et les difficultés rencontrées rendaient sa réalisation trop risquée.")
            ],[ FICHE("Laissés de côté chez Wakfu Riders",["L'église et la mairie modulaires","Les bonus de poids, de puissance et de maniabilité","La zone de respawn","Les signes et feedbacks du drift"]) ]),
            LIGNE([ CAROUSEL([["images/fusion-wk-recherches.webp","Wakfu Riders : les recherches de véhicules, dont le tonneau"],["images/fusion-wk-dinde.webp","Wakfu Riders : la dinde, modélisée dans Maya d'après ses références"]]) ])
          ]),
          BANDE("V","Tester",[
            LIGNE([
              T("Wakfu Riders a lancé la **QA** dès le premier sprint en testant des jeux de référence comme F-Zero 99, puis le blocking (deux fois au sprint 2) et la vertical slice (sprints 3 et 4)."),
              T("Chez HellStorm, des retards en technique et en programmation ont repoussé les tests : le questionnaire de QA, prêt au sprint 3, n'a servi qu'au sprint 4.")
            ],[ CAROUSEL([["images/fusion-wk-ld-sketch.webp","Wakfu Riders : le sketch de level design du parcours"],["images/fusion-wk-blocking.webp","Le parcours en blocking dans Unreal Engine"],["images/fusion-wk-jeu.jpg","Wakfu Riders en jeu, au pied de l'arbre géant"]]) ])
          ]),
          BANDE("VI","Ce que j'en retiens",[
            LIGNE([
              T("Des listes classées par priorité dès le départ rendent les cuts faciles : ce qui manque à la fin est déjà ce qui compte le moins.\n\nC'est sur ce workshop que j'ai appris à déléguer les dailies : je l'ai reconduit sur tous les projets suivants."),
              T("Avec le recul, j'aurais lancé les playtests de HellStorm plus tôt, comme Wakfu Riders l'a fait dès le premier sprint.")
            ])
          ]),
          BANDE("VII","Les jeux en vidéo",[
            LIGNE([
              T("Les deux parties complètes, du menu à la ligne d'arrivée."),
              VIDEOS(VIDEOS_FUSION)
            ])
          ]),
          BANDE("VIII","Les équipes",[
            LIGNE([
              T("Ces deux jeux sont avant tout le travail de leurs équipes."),
              EQUIPES(EQUIPES_FUSION)
            ])
          ])
        ] }),
    P({ title:"Projets de fin d'année : mes deux premières productions – Juin 2025", wip:true,   // wip:true = en cours (bandeau WIP, bouton Détails inactif). Supprimez ce mot pour activer le projet.
        desc:"Ma première gestion de deux projets en parallèle, suivis sur Excel et Miro.", carte:"Deux équipes suivies en parallèle sur Excel et Miro, avec des revues de sprint pour chacune.",
        survol:{ moteur:"Unreal / Unity", logos:["images/unreal-engine.png","images/unity.svg"], items:["Producer","2 équipes de 12 à 13","Genres variés","4 semaines"] }, img:"images/fin-annee-2025-thumb.jpg",
        infos:{ "Rôle":"Producer", "Équipe":"2 équipes de 12 à 13 personnes", "Durée":"4 semaines", "Outils":"Excel · Miro" },
        resume:{ contexte:"Projet de fin d'année à Game Sup : deux équipes de 12 à 13 personnes, quatre semaines de développement.",
                 role:"Producer des deux projets, menés en parallèle.",
                 resultat:"" },
        decisions:[ "Deux projets menés en parallèle pour la première fois, suivis sur Excel et Miro.",
                    "Des revues de sprint organisées pour chaque équipe.",
                    "Des listes de tâches construites avec les référents Art et Design." ],
        contenu:[
          IMG("", "Tableau Miro")
        ] })
  ],
  perso: [
    P({ date:"Novembre 2026", survol:{ items:["Producer","Extension RTS · 36 personnes","12 mois de production","Excel · Jira"] }, cat:"Gestion de production", title:"Wrath of the Highborns", large:true, nocover:true,
        desc:"Le plan de production d'une extension fictive de Warcraft III: Reforged : scope, équipe, budget, backlog Jira, risques et break-even.",
        carte:"Douze mois, 36 personnes et 3,92 M€ pour une extension fictive de Warcraft III, planifiée dans Excel et Jira.",
        img:"images/woth-vignette.jpg", etiq:"exo",
        infos:{ "Rôle":"Producer", "Cadre":"Gestion de production · Game Sup, 3e année", "Date":"Novembre 2026", "Projet":"Custom DLC Warcraft III", "Outils":"Excel · Jira · Unity · Claude", "Deliverables":"Planning · Équipe · Budget · Backlog Jira · Risk Register · Estimation des ventes · Prototype Unity" },
        cle:["Planifier et chiffrer en 90 heures environ les douze mois de production d'une extension de Warcraft III: Reforged, avec deux factions jouables et deux campagnes","Producer d'un studio fictif de 36 personnes, seul auteur du planning, du budget et du backlog","Réutiliser le moteur, les mécaniques et une partie des assets de Reforged, pour mettre l'équipe et le budget sur le contenu inédit","Un budget de 3,92 M€ dont 10 % de contingency, 130 Stories dans Jira et un break-even à 269 000 ventes"],
        apercu:"J'ai construit seul, en 90 heures environ, le plan de production de Wrath of the Highborns, une extension fictive de Warcraft III: Reforged : deux factions, deux campagnes, douze mois de production et 36 personnes. J'ai choisi de réutiliser le moteur, les mécaniques et une partie des assets de Reforged, pour concentrer l'équipe et le budget sur le contenu inédit. Le plan aboutit à **un budget de 3,92 M€**, dont 10 % de contingency, avec 130 Stories dans Jira et un break-even à 269 000 ventes.",
        contenu:[
          BANDE("I","Le cadre et le scope",[
            LIGNE([
              T("Wrath of the Highborns est une extension fictive de Warcraft III: Reforged. Pour cet exercice de troisième année à Game Sup, je devais en tirer un plan de production présentable à un éditeur."),
              T("**Le temps était la première contrainte** : environ 90 heures de travail, du 9 au 27 novembre 2026, pour produire seul le plan, le classeur Excel, le backlog Jira et un prototype jouable."),
              T("**Ma première décision a porté sur le scope** : garder le moteur, les mécaniques et une partie des assets de Reforged. L'équipe et le budget vont ainsi au contenu inédit et à son intégration."),
              T("J'ai aussi limité les cinématiques CGI à deux séquences de 90 secondes, confiées à un vendor, et l'enregistrement des voix à l'anglais. Les textes sont traduits en dix langues.")
            ],[ FICHE("Les contraintes",["Environ 90 heures de travail, du 9 au 27 novembre 2026","Tous les deliverables produits seul dans ce temps : présentation éditeur, équipe, planning, budget, estimation des ventes et prototype jouable","Un plan prévisionnel : aucun sprint n'a été joué","Un projet étudiant, sans lien avec Blizzard Entertainment"]), CHIFFRES([["2","Factions jouables : Hauts-Elfes et Nagas"],["12","Missions de campagne, six par faction"],["2","Cinématiques CGI de 90 secondes"],["2 250","Répliques enregistrées en anglais"]]) ]),
            LIGNE([
              CAROUSEL([["images/woth-accueil.jpg","La page d'accueil du classeur : navigation par catégorie et accès à Jira"],["images/woth-perimetre.jpg","Le scope présenté à l'éditeur : contenu inédit d'un côté, réutilisation de l'autre"],["images/woth-prototype.jpg","Le prototype Unity de la première mission des Hauts-Elfes"]])
            ])
          ]),
          BANDE("II","Planifier douze mois et dimensionner l'équipe",[
            LIGNE([
              T("Le planning va du 4 janvier au 14 décembre 2027, en quatre phases : préproduction, production, finalisation et lancement. Cinq milestones de livraison rythment l'année : Vertical Slice, Alpha, Content Complete, Beta et Gold Master."),
              T("Dans Excel, le Gantt relie chaque ligne à son coût mensuel, ce qui montre les mois où les dépenses se cumulent. Il porte aussi les dépendances : **les textes sont verrouillés le 2 juillet, avant la traduction et l'enregistrement des voix**, qui courent de juillet à novembre.")
            ],[ IMG("images/woth-planning.jpg","Le Gantt du classeur et, dessous, les coûts mensuels, le headcount et les deux contrôles d'écart") ]),
            LIGNE([
              T("L'équipe compte 36 profils dans neuf spécialités. Chacun a un niveau de séniorité, un mois d'arrivée et une durée d'affectation, si bien que le headcount suit les phases : 19 personnes en janvier, 32 à 33 de mars à septembre, 20 en décembre."),
              T("Pour chiffrer une unité jouable, je l'ai suivie d'un métier à l'autre : design, modèle, animation, effets visuels, programmation, son, puis QA. Ce calcul a montré que **l'animation limitait la cadence plus que la modélisation**. J'ai donc prévu deux Gameplay Animators, un par faction.")
            ],[ CHIFFRES([["36","Profils dans l'équipe"],["9","Spécialités"],["33","Personnes au plus fort de la production"],["2","Gameplay Animators, un par faction"]]) ])
          ]),
          BANDE("III","Le budget et son pilotage dans Excel",[
            LIGNE([
              T("Le classeur réunit une trentaine d'onglets : salaires, logiciels, équipements, localisation, outsourcing et marketing. Chaque paramètre est saisi une seule fois. **Changer la séniorité d'un poste dans la liste des employés, puis actualiser les données, recalcule le budget salarial**, le Gantt et le dashboard."),
              T("Un Hub de navigation et des fenêtres d'explication permettent de lire la synthèse ou de remonter à l'hypothèse d'un calcul.")
            ],[ IMG("images/woth-budget-demo.webp","Démonstration : un Chara Artist passe de Mid à Senior, et le budget salarial augmente de 18 933 €") ]),
            LIGNE([
              T("Le budget atteint 3,92 M€. Le développement en représente 2,74 M€, dont 1,83 M€ de salaires comptés en coût employeur, soit le brut plus 42 % de charges. J'ai fixé le marketing à 30 % du développement, et la contingency à 10 % de l'ensemble."),
              T("L'outsourcing couvre les cinématiques, la musique, dix props 3D et un renfort de six testeurs d'août à novembre, en appui des deux personnes de la QA interne."),
              T("Deux contrôles comparent les coûts du Gantt aux budgets détaillés. Dans la dernière version, l'écart est nul sur le total comme sur la masse salariale.")
            ],[ IMG("images/woth-dashboard.jpg","Le Financial Dashboard : développement, marketing et contingency"), CHIFFRES([["3,92 M€","Budget total"],["2,74 M€","Développement"],["30 %","Marketing, en part du développement"],["10 %","Contingency"]]) ])
          ]),
          BANDE("IV","Du planning aux sprints dans Jira",[
            LIGNE([
              T("Dans Jira, j'ai traduit le Gantt en travail assignable. Les milestones deviennent des versions, chacune avec ses critères de sortie. Treize Epics portent les grands deliverables et 130 Stories décrivent les features."),
              T("Quatre squads se partagent le backlog : High Elves, Naga, Campaign et Transverse. Elles suivent la même cadence de sprints de deux semaines.")
            ],[ CAROUSEL([["images/woth-jira-epics.png","Les treize Epics placées sur l'année, sous la ligne des versions"],["images/woth-jira-versions.png","Les versions et leurs critères de sortie (image d'une version antérieure)"]]) ]),
            LIGNE([
              T("Pour montrer le détail, j'ai préparé le sprint S08, du 12 au 23 avril 2027. Celui de la squad Naga a un objectif vérifiable en démo : la faction est jouable en escarmouche jusqu'au tier 2, avec sa première unité inédite."),
              T("**Les estimations suivent le choix de réutilisation** : importer une unité ou un bâtiment de la campagne vaut 1 ou 2 points, un héros inédit et ses quatre sorts en valent 8. Ces points mesurent la charge d'une Story par rapport aux autres."),
              T("Chaque Story précise son contexte, ses critères d'acceptation et ce qui reste hors scope. Ses sous-tâches suivent l'ordre des métiers, ce qui rend les dépendances visibles avant le début du sprint.")
            ],[ CAROUSEL([["images/woth-jira-sprint.png","Le sprint S08 des squads Naga et High Elves : 21 et 23 points"],["images/woth-jira-story.png","Une Story de la squad Naga et ses sept sous-tâches, du design à la QA"]]) ])
          ]),
          BANDE("V","Les risques et la contingency",[
            LIGNE([
              T("Le registre compte quinze risques, notés en probabilité et en impact. Chacun a un responsable, une action de mitigation, un plan de repli, un milestone cible et son ticket Jira."),
              T("Trois sont critiques : l'équilibrage des factions, le scope creep et des ventes inférieures aux prévisions. Sept autres sont élevés, comme le retard des cinématiques : le storyboard et l'animatique sont validés en amont, et le repli consiste à simplifier la CGI ou à passer par des scènes dans le moteur.")
            ],[ CAROUSEL([["images/woth-risques.jpg","Le Risk Register : score, plans, responsable, milestone et référence Jira"],["images/woth-jira-risque.png","Le même risque dans Jira, avec son propre type de ticket"],["images/woth-jira-auto.png","La règle Jira qui calcule le score à partir de la probabilité et de l'impact"]]) ]),
            LIGNE([
              T("Pour les douze risques que j'ai pu chiffrer, j'ai calculé l'Expected Monetary Value (EMV), le coût possible multiplié par la probabilité. Le total atteint 200 000 €, soit 56 % de la contingency de 356 000 €."),
              T("Le risque le mieux noté, des ventes trop faibles, n'a pas de coût chiffré : il reste hors de ce calcul, donc hors de la contingency.")
            ],[ CHIFFRES([["15","Risques suivis"],["3 et 7","Risques critiques et élevés"],["415 000 €","Coût possible des risques chiffrés"],["200 000 €","Exposition estimée (EMV)"]]) ])
          ]),
          BANDE("VI","Les ventes et le break-even",[
            LIGNE([
              T("À 29,99 €, une vente rapporte environ 14,50 € après les remboursements, la part de Steam et les taxes. Le budget est couvert à **269 302 ventes**."),
              T("J'ai estimé les ventes de deux façons. La première part des avis Steam de dix DLC de RTS concurrents. La seconde applique un taux d'attache à une base supposée de quatre millions de propriétaires du jeu."),
              T("Les deux méthodes se contredisent : moins de 25 000 ventes pour la première, 560 000 dans le scénario central de la seconde. **Le projet n'est rentable que si la base de propriétaires et le taux d'attache se confirment.** Les valider est l'action inscrite au registre pour ce risque.")
            ],[ TABLEAU("Ventes et ROI selon la méthode · Prix : 29,99 €",["Scénario","Ventes estimées","Bénéfice net (ROI)"],["Avis Steam des DLC concurrents : 294 avis en moyenne", ["Haut", "23 512", "− 3 567 993 € (− 91,1 %)"], ["Moyen", "14 695", "− 3 703 289 € (− 94,5 %)"], ["Bas", "8 817", "− 3 791 429 € (− 96,8 %)"], "Taux d'attache sur 4 millions de propriétaires", ["Optimiste : 20 %", "800 000", "+ 7 959 010 € (+ 203,2 %)"], ["Central : 14 %", "560 000", "+ 4 228 254 € (+ 107,9 %)"], ["Pessimiste : 6 %", "240 000", "− 498 170 € (− 12,7 %)"]]), CAROUSEL([["images/woth-ventes.jpg","Le modèle par taux d'attache dans le classeur : hypothèses, ventes, revenus et ROI"],["images/woth-budget-ventes.jpg","La synthèse budget et ventes présentée à l'éditeur"]]) ])
          ]),
          BANDE("VII","Le prototypage Unity",[
            LIGNE([
              T("Pour voir le scope tourner en jeu, j'ai rendu jouable la première mission de la campagne des Hauts-Elfes, « A Foothold of Hope », dans Unity 6. Ce prototype tient lieu de Vertical Slice."),
              T("**J'ai assuré la conception de la mission** : game design, narration et level design. J'ai écrit l'histoire et les dialogues, puis conçu le niveau et son parcours."),
              T("**J'ai dirigé le développement, avec Claude comme outil de production.** J'ai d'abord réalisé un guide pas à pas de conception d'un RTS, qui a servi de plan au prototype. Claude m'a ensuite servi d'outil d'implémentation, de prototypage, de test et de vérification. J'ai défini l'ordre des étapes et les références à suivre, et j'ai validé chaque étape dans l'éditeur.")
            ],[ IMG("images/woth-proto-base.webp","La base des Hauts-Elfes en six étapes, du blockout à l'interface finale"), FICHE("Répartition des rôles",["**Conception** : game design, narration et level design (Thibault Merle)","**Direction** : références, intégration dans Unity, tests et validation (Thibault Merle)","**Outil** : Claude, pour l'implémentation, le prototypage, les tests et la vérification"]) ]),
            DEPLIE("Voir ma démarche de prototypage","Masquer la démarche de prototypage",[
              PARTIE("1. Un guide de conception RTS",[
                T("J'ai commencé par réaliser, avec Claude, un guide pas à pas pour construire un RTS façon Warcraft III dans Unity 6. Il compte douze étapes et 37 scripts C# : caméra, sélection des unités, économie, bâtiments, interface, combat, brouillard de guerre, puis une IA à trois niveaux de difficulté."),
                T("**Chaque étape se termine par un test à faire dans l'éditeur.** J'ai mis le prototype en place dans Unity en suivant ces étapes, et je savais qu'une brique fonctionnait avant de construire la suivante."),
                T("Trois documents ont complété ce guide : un récapitulatif de l'interface, un gabarit de mission et un second guide pour reconstruire le prototype à partir de ce gabarit.")
              ],[ CHIFFRES([["12","Étapes dans le guide, chacune close par un test"],["37","Scripts C# décrits"],["3","Niveaux de difficulté pour l'IA"],["3","Documents complémentaires"]]) ]),
              PARTIE("2. Des outils de vérification",[
                T("J'ai demandé des contrôles que je lance moi-même depuis l'éditeur. Un autotest vérifie les systèmes du prototype. Un test de bout en bout joue la mission comme un joueur : il passe par les menus, construit la base, va chercher l'orbe, rase le camp naga et contrôle les écrans de victoire et de défaite."),
                T("**Au dernier passage, les 28 contrôles sont réussis, sans erreur dans la console.**"),
                T("Un rapport de projet liste les fichiers que plus rien n'utilise. Il a relevé 13 images d'interface sur 45 et des restes du modèle de projet Unity, qu'un menu de nettoyage permet ensuite de retirer. J'ai aussi fait auditer le code : code mort, cohérence entre les scripts et performances avec environ 300 unités en jeu.")
              ],[ FICHE("Les contrôles",["Un autotest des systèmes","Un test de bout en bout de la mission : 28 sur 28","Un rapport de projet et un menu de nettoyage","Un audit du code, testé avec environ 300 unités en jeu"]) ]),
              PARTIE("3. Le prototypage, passe après passe",[
                T("**Le level design du niveau est le mien.** J'ai fait avancer la carte en cinq passes : blockout, prototype de gameplay, assets 3D, habillage de l'environnement, puis level design de la mission. Je validais chaque passe avant de lancer la suivante, et la construction de la carte se relance depuis des menus de l'éditeur."),
                T("J'ai fait refaire l'interface jusqu'à la troisième version : l'UI brute de Unity, un premier habillage, puis la version Quel'Dorei, proche des références de Warcraft III que j'avais fournies."),
                T("**J'ai gardé la main sur les choix.** Quand Claude a proposé de tout piloter depuis un menu généré, j'ai refusé : le prototype devait tenir dans une seule scène. Les portraits, les icônes, les sons et les stats se règlent dans des fichiers de données, sans toucher au code."),
                T("Le prototype s'appuie sur un package existant, TRavljen Unit System, pour les ressources, la production et la population. Le code du projet ajoute le combat, les héros, l'IA, la mission et l'interface. Les modèles viennent de Hive Workshop, et un fichier de crédits liste les sources.")
              ],[ IMG("images/woth-proto-interface.webp","Les trois versions de l'interface : UI brute de Unity, premier habillage, version Quel'Dorei") ]),
              PARTIE("",[
                CAROUSEL([["images/woth-proto-temple.webp","Le temple de la mission, du blockout à l'interface finale"],["images/woth-proto-gameplay.jpg","Passe 2, prototype de gameplay : la base en volumes simples"],["images/woth-proto-fontaine.jpg","Passe 4, habillage de l'environnement : la fontaine"],["images/woth-proto-camp-naga.jpg","Passe 5, level design : le camp naga à raser"],["images/woth-proto-ui-final.jpg","L'interface finale, avec l'héroïne Lyraelle sélectionnée"],["images/woth-proto-unity-heros.jpg","Lyraelle dans Unity : ses stats se règlent dans l'inspecteur"],["images/woth-proto-unity-batiment.jpg","L'hôtel de ville et ses composants : santé, sélection, production"],["images/woth-proto-unity-script.jpg","La scène du prototype et le script des héros"]])
              ])
            ]),
            DEPLIE("Voir les crédits du prototype","Masquer les crédits du prototype",[
              PARTIE("",[
                TABLEAU("Crédits du prototype",["Élément","Source","Auteurs"],[
                  "Conception",
                  ["Game design, level design, narration, production et direction","Wrath of the Highborns","Thibault Merle"],
                  "Base technique",
                  ["Systèmes RTS : unités et production","Unit System, Unity Asset Store","TRavljen (Tomaž Ravljen)"],
                  "Modèles 3D de la communauté Hive Workshop",
                  ["Héroïne Lyraelle","High Elf Mage et High Elf Sorceress","Ardenaso, Dagren, VictorZ"],
                  ["Héroïne Nerhyssa","Mermaid Sylvanas","vindorei, Missing Shadowsong"],
                  ["Bâtiments des Hauts-Elfes","High Elf Buildings","bakr, Manastorm"],
                  ["Unités des Hauts-Elfes","High Elves V3.0","Wa666r et les auteurs crédités par la carte"],
                  ["Unités naga","Naga Whaler, Hero Seawitch Deepsea, Direfury's Murlocs","Direfury, Hive Workshop"],
                  ["Bâtiments naga","CaptainHec's Building Pack","CaptainHec"],
                  ["Mines d'or","Gold Mine and Derivatives","Ujimasa Hojo"],
                  "Images, interface et son",
                  ["Portraits naga et icône du Sun Orb","Warcraft III: Reforged","Blizzard Entertainment"],
                  ["Icônes, interface de race, curseur et thème Quel'Dorei","Age of Warcraft","Age of Warcraft Team"],
                  ["Interface Highborn","Créée pour le projet","Wrath of the Highborns"],
                  ["Police Cinzel","SIL Open Font License","Natanael Gama"],
                  ["Carte de l'écran de chargement","Carte de Quel'Thalas, Warcraft III","Blizzard Entertainment"],
                  ["Musique Ashenvale","Warcraft III","Blizzard Entertainment"],
                  ["Musique The Fall of Gondolin","The Fall of Gondolin","Valar Veil"],
                  ["Sons d'interface et de combat","Effets provisoires créés pour le projet","Wrath of the Highborns"],
                  "Assistance IA",
                  ["Outils d'implémentation, vérification du code et du projet","Claude","Anthropic"]
                ], true),
                T("Warcraft est une marque de Blizzard Entertainment. Wrath of the Highborns est un projet étudiant non commercial.")
              ])
            ])
          ]),
          BANDE("VIII","Ce que j'en retiens",[
            LIGNE([
              T("Ce travail m'a appris à **relier une décision de design à son coût**. Une unité inédite mobilise sept métiers, alors qu'une unité reprise de la campagne se limite à l'import, au réglage de ses stats et au test. C'est ce lien que je veux travailler en studio, comme Associate Producer.")
            ])
          ])
        ] }),
    P({ date:"Octobre 2026", survol:{ items:["Producer","Action-RPG AA · 15 personnes","Mise en situation","Jira · JQL"] }, cat:"Gestion de production", id:"projet-jira-et-agile-un-studio-en-mise-en-situation-octobre-2026", title:"Projet Jira et Agile : un studio en mise en situation", large:true, nocover:true,
        desc:"La production d'un action-RPG AA fictif, structurée seul dans Jira, des boards au Risk Register.",
        carte:"Un studio fictif organisé dans Jira en Scrum : sprints, bugs, risques et automatisations.",
        img:"images/jira-vignette.jpg", etiq:"auto",
        infos:{ "Rôle":"Producer (mise en situation, mené seul)", "Projet":"Action-RPG AA fictif · 15 personnes + 4 vendors", "Outils":"Jira · JQL", "Période":"Octobre 2026", "Temps de travail":"20 h environ", "Formation":"Agile with Atlassian Jira · Atlassian, via Coursera" },
        cle:["Organiser dans Jira la production d'un action-RPG AA de 15 personnes et quatre vendors, avec une offre gratuite limitée à 10 utilisateurs","Producer d'un studio fictif, seul à jouer tous les rôles, en parallèle de la certification Agile with Atlassian Jira","Engager les squads prudemment (21 et 13 points) après avoir repéré deux bottlenecks, et ouvrir sur ces constats un Risk Register","Un sprint simulé par squad : onze bugs résolus, sept risques suivis et un contrôle des données à zéro"],
        apercu:"Pour apprendre Jira sur un cas réaliste, en parallèle de la certification Agile with Atlassian Jira, j'ai organisé seul la production fictive d'un **action-RPG AA** de 15 personnes et quatre vendors, sur le modèle de Kena: Bridge of Spirits. J'y ai repéré deux bottlenecks, j'ai engagé les squads prudemment (21 et 13 points) et j'ai ouvert un Risk Register sur ces constats. Un sprint simulé par squad a ensuite servi de test : onze bugs résolus et sept risques suivis.",
        contenu:[
          BANDE("I","Le cadre du projet",[
            LIGNE([
              T("Mon jeu fictif reprend ce qu'Ember Lab a rendu public sur Kena : trois ans de production, 15 personnes, et des vendors pour la QA, une partie de l'art et la musique."),
              T("J'ai mené ce projet en parallèle de la formation Agile with Atlassian Jira (Coursera), dont j'ai obtenu le certificat le 14 octobre 2026."),
              LIEN("Vérifier le certificat","https://coursera.org/verify/EQE4DN5JX2XG")
            ],[ FICHE("Les contraintes",["Une équipe de 15 personnes, pour une offre gratuite limitée à 10 utilisateurs","Jira ne permet pas d'antidater un ticket : la simulation se fait en temps réel","Un travail mené seul, en jouant tous les rôles"]) ])
          ]),
          BANDE("II","Organiser le studio et ses vendors",[
            LIGNE([
              T("J'ai réparti l'équipe en deux squads de six personnes, Gameplay et World, plus un groupe Transverse. Les vendors ont leur squad, External, et un référent interne qui valide leurs livraisons.")
            ],[ SCHEMA("squads","L'équipe : deux squads de six personnes, un groupe transverse et quatre vendors") ]),
            LIGNE([
              T("J'ai **rangé chaque ticket selon quatre axes** : le composant, la squad, la version et le label. Chaque vue du projet devient ainsi une simple requête.")
            ],[ IMG("images/jira-ticket.png","Une Story de la Vertical Slice, rangée selon les quatre axes") ]),
            LIGNE([
              T("Dans Jira, un board n'est qu'une vue sur un filtre. J'en ai fait **un par public** : un Scrum par squad, un Kanban pour la QA, un pour les vendors et un board Production pour tout le projet. Une bibliothèque de filtres répond aux questions du lundi matin : où en est le sprint, qu'est-ce qui bloque, le scope a-t-il bougé.")
            ],[ CAROUSEL([["images/jira-board-production.png","Production : la vue d'ensemble, sans sprint"],["images/jira-board-gameplay.png","Gameplay : le sprint de la squad, groupé par Epic"],["images/jira-board-world.png","World : le sprint de la squad, groupé par Epic"],["images/jira-board-vendors.png","Vendors : les livraisons attendues de chaque vendor"],["images/jira-filtres.png","Le filtre du scope de la Vertical Slice et les filtres enregistrés"]]) ]),
            LIGNE([
              T("Chaque retour en arrière d'une Story est une transition nommée, que je peux compter.")
            ],[ IMG("images/jira-workflow-dev.png","Le workflow des Stories et des Tasks") ])
          ]),
          BANDE("III","Préparer la Vertical Slice",[
            LIGNE([
              T("Le découpage de la Vertical Slice a révélé deux bottlenecks, l'animateur gameplay et le sound designer, et un critical path passant par les vendors. J'ai donc engagé les squads prudemment (21 points pour Gameplay, 13 pour World), et ces constats ont ouvert le Risk Register."),
              T("Chaque sprint part d'un objectif vérifiable en démo. J'ai écrit une Definition of Ready pour y entrer et une Definition of Done pour en sortir.")
            ],[ CHIFFRES([["23","Stories dans la Vertical Slice"],["126","Points estimés"],["13 et 15","Stories pour l'animateur et le sound designer"],["3","Livraisons externes qui bloquent des Stories"]]) ])
          ]),
          BANDE("IV","Le circuit des bugs",[
            LIGNE([
              T("J'ai retravaillé le ticket de bug pour ses deux lecteurs, la QA et le producer, en m'appuyant sur *The Pocket Mentor for Video Game Testing* de Harún H. Ali."),
              T("La sévérité dit à quel point le jeu est cassé, la priorité dans quel ordre on corrige. Un bug grave mais rare reste un arbitrage du producer.")
            ],[ IMG("images/jira-ticket-bug.png","Un bug bloquant reproduit 8 fois sur 10, corrigé et fermé") ]),
            LIGNE([
              T("J'ai automatisé le calcul de la fréquence à partir du taux de reproduction, pour qu'elle ne dépende plus du testeur.")
            ],[ IMG("images/jira-auto-repro.png","La règle qui calcule la fréquence") ]),
            LIGNE([
              T("Sur le board QA, j'ai fixé une limite de travail en cours par colonne. Quand elle déborde, l'équipe finit des bugs avant d'en ouvrir d'autres.")
            ],[ CAROUSEL([["images/jira-board-qa.png","Le board QA-Bugs, bloquants en haut"],["images/jira-colonnes-qa.png","Les colonnes et leurs limites de travail en cours"]]) ]),
            LIGNE([
              T("**Un bug ne se ferme jamais sans résolution**, ce qui permet aussi de compter les réouvertures.")
            ],[ SCHEMA("bugflow","Le parcours d'un bug, ses retours en arrière et ses résolutions") ])
          ]),
          BANDE("V","Automatiser les gestes répétitifs",[
            LIGNE([
              T("Chaque automatisation suit la même logique : un événement, une condition, une action. Sans condition, la règle qui démarre une Story la relancerait à chaque sous-tâche.")
            ],[ SCHEMA("autoflow","Cinq règles du space, lues selon la même logique") ])
          ]),
          BANDE("VI","Anticiper avec un Risk Register",[
            LIGNE([
              T("J'ai ajouté un **type de ticket Risk**, avec une probabilité, un impact, un signal d'alerte, une mitigation et un plan de repli."),
              T("Le risque R4, le scope creep, obtient un score de 12. Tout ajout doit être compensé par un retrait, et le scope gèle deux sprints avant le milestone."),
            ],[ CAROUSEL([["images/jira-risque-r4.png","Le risque R4, scope creep"],["images/jira-risques-liste.png","Les sept risques et leur statut : cinq en mitigation, deux en suivi"],["images/jira-risques-matrice.png","La matrice probabilité × impact"]]) ]),
            LIGNE([
              T("Une automatisation calcule le score, et la résolution dit ce qui s'est passé : atténué, survenu ou obsolète.")
            ],[ SCHEMA("riskflow","Le parcours d'un risque, ses résolutions et le calcul de son score") ])
          ]),
          BANDE("VII","Éprouver l'outil avec un sprint simulé",[
            LIGNE([
              T("Pour éprouver l'outil, j'ai simulé un premier sprint par squad, compressé à une semaine, avec onze bugs dont un bloquant, un doublon et une réouverture. Le **dashboard du producer** suit le sprint, la qualité du build et les risques ; un filtre de contrôle liste les tickets incomplets, pour que les chiffres restent fiables.")
            ],[ CAROUSEL([["images/jira-dashboard.png","Le dashboard pendant le sprint"],["images/jira-dashboard-fin.png","Le dashboard après le premier sprint : contrôle à zéro, onze bugs résolus"]]) ])
          ]),
          BANDE("VIII","Ce que j'en retiens",[
            LIGNE([
              T("J'ai appris à **penser Jira comme une base de données** : une fois les tickets bien rangés, une équipe ou un milestone n'est plus qu'une requête."),
              T("Sur un vrai projet, j'ouvrirais le Risk Register dès le lancement, et je simulerais deux semaines complètes en temps réel.")
            ])
          ])
        ] }),
        P({ date:"Mars 2026", survol:{ items:["Producer","Jeu AA · 42 personnes","48 mois de production","Excel · Coda · ClickUp"] }, cat:"Gestion de production", title:"Wyrdfall", nocover:true, desc:"Dossier de production d'un jeu AA de 48 mois : équipe, budget, planning, estimation des ventes et break-even.", carte:"L'équipe, le budget et le break-even d'un jeu AA fictif sur 48 mois.", large:true,   // large:true = page en bandes
        img:"images/wyrdfall-vignette.jpg", etiq:"exo",
        infos:{ "Rôle":"Producer", "Cadre":"Gestion de production · Game Sup", "Date":"Mars 2026", "Projet":"AA · 42 personnes au pic", "Outils":"Excel · Coda · ClickUp", "Temps de travail":"20 h sur 90 h (épreuve entière)", "Deliverables":"Équipe · Planning · Budget · Market Analysis" },
        apercu:"Pour cet exercice, j'étais le producer de Wyrdfall, un jeu AA fictif, de la composition de l'équipe jusqu'au break-even. Tout tient dans un fichier Excel qui se met à jour en un clic : **un budget de 9 M€ sur 48 mois**, un break-even vers 451 000 ventes et deux scénarios de ROI.",
        contenu:[
          BANDE("I","Le sujet et mon rôle",[
            LIGNE([
              T("Je devais rendre un document de gestion de production en quatre volets : l'équipe à constituer, le planning macro et micro sur Coda et ClickUp, le budget sur Excel et une estimation des ventes."),
              T("J'ai choisi un projet AA comparable à GreedFall, porté par 42 personnes au pic de la production.")
            ],[ FICHE("Gestion de production · présentée ici · 20 h",["Équipe à constituer","Macro-planning et micro-planning (Coda, ClickUp)","Budget de développement (Excel)","Estimation des ventes (Market Analysis)"]), FICHE("Autres deliverables · 70 h",["High Concept document","Prototype"]) ])
          ]),
          BANDE("II","Un fichier de production clair et modulable",[
            LIGNE([
              T("Je voulais un fichier Excel lisible et adaptable. **Le budget se recalcule en un clic** quand un membre rejoint le studio, change d'ancienneté ou reçoit de nouveaux logiciels.")
            ],[ CAROUSEL([[EX1.nav,"Page d'accueil du fichier de production : boutons et navigation par onglets colorés"],[EX1.budget,"Vue d'ensemble du budget : équipe, durée et budget par département"]]) ]),
            LIGNE([
              T("Wyrdfall compte 36 mois de production et 12 de live service, avec 42 personnes, dont 25 sur le live. Le budget atteint 9 033 682 €, dont 78 % de salaires."),
              T("J'ai composé l'équipe par pôle de production, en m'inspirant de Sandfall Interactive sur Clair Obscur: Expedition 33. Après la sortie, le headcount passe à 25 pour simuler d'autres projets au studio et une petite équipe dédiée à l'extension.")
            ],[ CHIFFRES([["9 033 682 €","Budget total"],["42","Personnes dans l'équipe"],["48 mois","36 production · 12 live"],["78 %","Part des salaires"]]) ])
          ]),
          BANDE("III","Le Market Analysis et le break-even",[
            LIGNE([
              T("Pour estimer les ventes sur Steam, j'ai d'abord **analysé les jeux concurrents** sortis entre 2014 et 2025, pour en tirer des moyennes exploitables. Je ramènerais aujourd'hui cette période à cinq ans.")
            ],[ IMG(EX1.market,"Analyse des concurrents : ventes, revenus estimés et moyennes") ]),
            LIGNE([
              T("J'en ai tiré deux scénarios, un optimiste et un conservateur, chacun décliné en trois niveaux de risque.")
            ],[ CAROUSEL([[EX1.roiCons,"Estimation du ROI, scénario conservateur : 250 000 followers, selon les cas haut, moyen et bas"],[EX1.roiOpti,"Estimation du ROI, scénario optimiste : moyenne des ventes du Market Analysis, selon les cas haut, moyen et bas"]]) ]),
            LIGNE([
              T("Sur un prix de 49,99 €, j'ai d'abord retiré les remboursements (11 % dans le cas moyen). J'ai ensuite retiré d'un bloc 55 % pour la part de Steam, les taxes et la redevance d'Unreal Engine, un taux volontairement prudent. Une vente rapporte donc environ 20 € : le budget est couvert vers **451 000 ventes**."),
              T("Dans le scénario conservateur moyen, j'estime 482 000 ventes, juste au-dessus du break-even, soit un ROI d'environ + 6,8 %. Tout dépend du taux de conversion des wishlists en ventes. Pour 250 000 followers, j'ai estimé 2,41 millions de wishlists, puis appliqué des taux moyens : 20 % dans le cas moyen, 26 % au mieux, 4,8 % au pire. L'estimation exclut les autres plateformes et le DLC."),
            ],[ TABLEAU("Bénéfice net et ROI selon les scénarios · Budget total : 9 033 682 €",["Scénario","Ventes estimées","Bénéfice net (ROI)"],["Conservateur : 250 000 followers", ["Haut", "626 600", "+ 4 639 128 € (+ 51,4 %)"], ["Moyen", "482 000", "+ 616 438 € (+ 6,8 %)"], ["Bas", "115 680", "− 6 873 790 € (− 76,1 %)"], "Optimiste : moyenne des ventes du Market Analysis", ["Haut", "959 400", "+ 11 901 031 € (+ 131,7 %)"], ["Moyen", "738 000", "+ 5 741 809 € (+ 63,6 %)"], ["Bas", "177 120", "− 5 726 628 € (− 63,4 %)"]]) ])
          ]),
          BANDE("IV","Planifier quatre ans de projet",[
            LIGNE([
              T("Je devais enfin planifier **quatre ans de projet**, jusqu'à la sortie du DLC, alors que nos workshops durent trois semaines."),
              T("J'ai placé les Epics et les Stories sur toute la production, en tenant compte des features, des niveaux et de la QA.")
            ],[ IMG(EX1.epic,"Macro-planning : les Epics de la production") ]),
            LIGNE([
              T("J'ai complété ce travail par un sprint de préproduction détaillé, destiné à préparer la Vertical Slice."),
              T("J'ai dû quitter la logique de nos sprints très contraints pour raisonner sur les besoins qui font passer d'un sprint à l'autre.")
            ],[ IMG(EX1.sprint,"Sprint de préproduction : tâches, priorités et story points") ])
          ]),
          BANDE("V","Ce que j'en retiens",[
            LIGNE([
              T("Le projet est rentable dans quatre cas sur six, mais sa marge est mince : dans le scénario conservateur moyen, elle tient à environ 31 000 ventes, et les deux cas bas font perdre entre 63 % et 76 % du budget. Avant de lancer la production complète, je vérifierais donc la conversion des wishlists sur une démo jouable, puis j'ajusterais la taille de l'équipe au résultat."),
              T("Avec le recul, **j'ai sous-estimé la charge de l'équipe QA**, et l'équipe Sound Design est elle aussi sous-dimensionnée."),
              T("J'étudierais aussi les financements accessibles à un studio de cette taille : aides publiques, prêts bancaires ou financement participatif.")
            ])
          ])
        ] }),
    P({ date:"Avril 2025", survol:{ items:["Auteur du GDD","RPG au tour par tour","90 heures","67 pages"] }, cat:"Game Design et Narrative Design", title:"Castalie's Tears", large:true, nocover:true,
        desc:"Le Game Design Document d'un RPG au tour par tour d'inspiration mythologique, de la boucle de jeu jusqu'à un niveau de Narrative Design.", carte:"Le Game Design Document d'un RPG mythologique au tour par tour : boucle de jeu, systèmes et leur incarnation dans le récit.",
        img:CT.thumb, etiq:"exo",
        infos:{ "Rôle":"Auteur du GDD", "Cadre":"Game Design · Game Sup", "Date":"Avril 2025", "Temps de travail":"90 h", "Deliverable":"Game Design Document · 67 pages" },
        apercu:"Pour cet exercice de Game Design, je devais concevoir un jeu autour d'une créature mythique d'un pays imposé, la Grèce. J'ai écrit le GDD de Castalie's Tears, un RPG au tour par tour, du concept jusqu'à un niveau complet, en veillant à ce que **chaque mécanique ait un sens dans le récit**.",
        contenu:[
          BANDE("I","L'idée et le concept",[
            LIGNE([
              T("J'ai choisi les naïades, divinités des eaux. Le joueur incarne Castalie, gardienne de la fontaine de Delphes, qui parcourt la Grèce pour sauver des divinités et combattre les armées de Typhon, rejointe par ceux qu'elle rencontre."),
              T("C'est un RPG solo pour PC et Switch, en modèle premium : **Dragon Quest XI rencontre Dragon Age : Inquisition**, dans un univers proche d'Immortals Fenyx Rising. Un jeu posé, qui récompense la réflexion plus que les réflexes.")
            ],[ CAROUSEL([[CT.pitch,"L'énoncé central : Castalie face à Typhon"],[CT.one,"Le one-liner et ses trois références"],[CT.info,"La fiche d'information du projet"]]) ])
          ]),
          BANDE("II","Intentions, piliers et boucle de gameplay",[
            LIGNE([
              T("Je suis parti de valeurs comme le courage et la coopération, et de thèmes comme la culpabilité du survivant. Ces intentions se traduisent en trois piliers de gameplay : combattre les marées de Typhon, explorer un monde désolé et faire grandir sa Source."),
              T("J'ai aussi listé ce que le jeu ne contiendra pas, pour garder le scope sous contrôle : multijoueur, combat sur grille, arbre de compétences, mini-jeux.")
            ],[ CAROUSEL([[CT.pillars,"Les trois piliers de gameplay"],[CT.notdo,"Ce que le jeu n'est pas"]]) ]),
            LIGNE([
              T("Le joueur gère sa base, explore, combat, récolte, puis fabrique ou échange. J'ai qualifié chaque étape selon son rôle dans l'économie du jeu, pour vérifier que la boucle se nourrit autant qu'elle consomme."),
              T("Le jeu vise un public adulte qui joue par sessions courtes, d'abord Achiever puis Explorer selon la typologie de Bartle, et qui cherche de la profondeur et des choix.")
            ],[ IMG(CT.loop,"La boucle de gameplay de Castalie's Tears") ])
          ]),
          BANDE("III","De la mécanique au récit",[
            LIGNE([
              T("Typhon a vaincu les dieux et dispersé leurs pouvoirs, les Grâces divines. Gérer sa base, c'est protéger une fontaine sacrée, et chaque nouvelle compétence est le pouvoir hérité d'un dieu déchu."),
              T("Le butin a aussi un sens. Les bêtes de Typhon dévorent les fragments de Grâce, si bien que ce que le joueur ramasse est aussi ce que l'ennemi convoite.")
            ],[ CAROUSEL([[CT.realm,"Le Royaume de Lumière avant la Chute"],[CT.typhon,"Typhon"],[CT.sealed,"Un Temple scellé"]]) ]),
            LIGNE([
              TABLEAU("Une mécanique, une incarnation",["Mécanique","Incarnation narrative"],[["La Source (gestion de la base)","La fontaine sacrée de Delphes, qui accueille les réfugiés"],["La Grâce divine (compétences, craft)","Les pouvoirs des dieux déchus, dispersés par Typhon"],["Les compagnons (recrutement)","Divinités mineures, héros et réfugiés à sauver"],["Les Temples scellés (donjons, boss)","Les ruines où sont retenus les grands dieux"],["La progression","Castalie qui reprend confiance, de naïade fragile à cheffe"]],true)
            ])
          ]),
          BANDE("IV","Castalie et le niveau du Temple d'Apollon",[
            LIGNE([
              T("Castalie manque de confiance et se méfie de ses pouvoirs. Au fil de l'aventure, elle devient une combattante et une cheffe."),
              T("Le premier niveau, les ruines du Temple d'Apollon, son mentor, est pensé comme **un chemin dans la mémoire**. Des mosaïques racontent le passé, et l'intensité monte par paliers jusqu'au boss, là où Castalie conversait avec Apollon.")
            ],[ IMG(CT.castalie,"Castalie, la naïade de la fontaine de Delphes","sm") ]),
            LIGNE([
              CAROUSEL([[CT.moodboard,"Moodboard du niveau"],[CT.ld,"Plan du niveau (layout)"],[CT.mol,"Diagramme moléculaire : les salles et leurs liens"],[CT.pacing,"Courbe d'intensité du niveau"]])
            ])
          ]),
          BANDE("V","Ce que j'en retiens",[
            LIGNE([
              T("Un GDD doit relier les intentions aux mécaniques, et les mécaniques à ce que le joueur ressent. J'ai cherché à rendre ce lien lisible, du pilier jusqu'au niveau."),
              T("Comme producer, ce travail m'aide à comprendre ce que l'on demande aux équipes de design, à en estimer la portée et à repérer le cœur d'un projet quand il faut arbitrer.")
            ])
          ])
        ] }),
    P({ date:"Janvier 2025", survol:{ items:["Auteur de l'étude","Analyse de marché","Recoupement des sources","30 diapositives"] }, cat:"Analyse de marché", title:"Le marché africain du jeu vidéo : le cas du Nigéria", large:true, nocover:true,
        desc:"Une étude du marché africain du jeu vidéo à travers le Nigéria, où le mobile et le public local dessinent un modèle à part, encore freiné par les infrastructures.", carte:"Un marché porté par le mobile et le public local, encore freiné par les infrastructures.",
        img:NG.thumb, etiq:"exo",
        infos:{ "Rôle":"Auteur de l'étude", "Cadre":"Culture vidéoludique · Game Sup", "Date":"Janvier 2025 · sources vérifiées en octobre 2026", "Deliverable":"Présentation PowerPoint · 30 diapositives" },
        apercu:"Pour cet exercice de culture vidéoludique, j'ai étudié un marché que je ne connaissais pas, le jeu vidéo africain, à travers le Nigéria et en recoupant mes sources. J'y ai trouvé un modèle surtout mobile et local, freiné par les infrastructures. J'en ai conclu que, sur ce marché, budget, calendrier, plateforme et mode de paiement **se décident ensemble**.",
        contenu:[
          BANDE("I","Problématique et angle d'étude",[
            LIGNE([
              T("Le marché reste dominé par l'Occident, le Japon et la Chine. Ma problématique : **peut-on parler d'un modèle africain**, et en quoi s'affranchit-il du modèle occidental ? En tant que producer, je l'ai lu à travers ses contraintes : réseau, électricité, pouvoir d'achat, accès au paiement.")
            ],[ CITATION("« L'essor de l'industrie du jeu vidéo en Afrique attire l'attention des investisseurs avec une croissance annuelle significative. »","Nathan Bonnet, Afrikactus, 15 mai 2024") ])
          ]),
          BANDE("II","Un marché jeune, mobile et porté par la démographie",[
            LIGNE([
              T("Selon Mordor Intelligence, le marché africain passerait de 2,14 Md$ en 2024 à 3,72 Md$ en 2029, soit 11,6 % par an contre 9,3 % dans le monde. Newzoo l'estime à 1,8 Md$ sur un autre périmètre : je ne mélange pas les deux séries.")
            ],[ SCHEMA("marche","Le marché africain du jeu vidéo, 2024-2029 (Mordor Intelligence), comparé au marché mondial") ]),
            LIGNE([
              T("Ce marché repose sur **le mobile**, qui représentait environ 90 % des revenus en 2022. Le nombre de joueurs varie de 349 à plus de 600 millions selon les sources, qui ne mesurent pas la même chose.")
            ],[ CHIFFRES([["200 M","joueurs sur mobile (2022)"],["90 %","des revenus via smartphone"],["> 60 %","de moins de 25 ans"],["2,5 Md","d'habitants prévus en 2050"]]) ])
          ]),
          BANDE("III","Le Nigéria : des studios mobiles et locaux",[
            LIGNE([
              T("Au Nigéria, l'industrie tourne autour de quelques studios mobiles créés vers 2012, dont Maliyo Games et ChopUp, qui sortait en 2016 un nouveau jeu toutes les six semaines avec quatre employés.")
            ]),
            LIGNE([
              T("Plus de la moitié des adultes nigérians n'ont pas de compte bancaire. ChopUp contourne l'obstacle avec les opérateurs mobiles : un petit abonnement hebdomadaire prélevé sur la facture de téléphone. Résultat : 100 000 téléchargements en quelques mois.")
            ],[ IMG(NG.jagun,"Jagun : Clash of Kingdoms, ChopUp, 2015"), IMG(NG.chicken,"Chicken Escape, ChopUp, 2015") ]),
            LIGNE([
              T("Ces studios visent le public local : les embouteillages de Lagos dans Okada Ride (Maliyo, 2012), l'histoire et les mythes dans Iwaju : Rising Chef (Maliyo, 2024). Faute de cursus adaptés, ils assurent aussi la formation, comme Maliyo avec un cursus gratuit en ligne.")
            ],[ IMG(NG.okada,"Okada Ride, Maliyo Games, 2012"), IMG(NG.iwaju,"Iwaju : Rising Chef, Maliyo Games, 2024"), IMG(NG.aurion,"Aurion : L'héritage des Kori-Odan, Kiro'o Games, 2016") ])
          ]),
          BANDE("IV","L'e-sport et les freins au développement",[
            LIGNE([
              T("La jeunesse porte aussi l'e-sport. Les chiffres de PwC pour le Nigéria varient d'une édition à l'autre, et le premier (111 M$ en 2022, 472 M$ en 2027) contredit le taux annoncé dans le même article. J'en retiens une tendance : une croissance à deux chiffres portée par le smartphone.")
            ],[ TABLEAU("Jeux vidéo et e-sport au Nigéria : les chiffres de PwC, édition par édition",["Source","Période","Revenus"],[["Agence Ecofin, nov. 2023","2022 → 2027","111 → 472 M$ (publicité)"],["Nairametrics, fév. 2025","2023 → 2024","192 → 217 M$"],["Nairametrics, fév. 2025","2023 → 2028","192 → 322 M$ (+ 10,9 % par an)"]],true) ]),
            LIGNE([
              T("J'ai relevé cinq freins, du plus matériel au plus structurel."),
              TABLEAU("Les freins au développement du secteur",["Frein","Constat"],[["Internet","Réseau fragile, dépendant de quelques câbles sous-marins (BBC News)."],["Électricité","12 effondrements du réseau national en 2024 ; 82 % des développeurs africains jugent critique une alimentation sans coupure (Maliyo Games)."],["Pouvoir d'achat","Peu d'appareils puissants : des jeux gratuits, pour des joueurs occasionnels."],["Formation","Peu ou pas de formations longues au jeu vidéo."],["Financement","Des revenus souvent liés à des bailleurs de fonds étrangers, qui orienteraient certains jeux vers des messages jugés « bien-pensants » selon des observateurs cités par Courrier International. Un avis que je n'ai pas pu recouper."]],true)
            ])
          ]),
          BANDE("V","Ce que j'en retiens",[
            LIGNE([
              T("Côté production, j'en retiens qu'**un marché se lit d'abord par ses contraintes** : ChopUp a choisi plateforme, paiement et rythme en fonction d'elles. J'ai aussi appris à distinguer un chiffre établi d'une projection avant de bâtir un plan dessus.")
            ])
          ]),
          BANDE("VI","Sources",[ LIGNE([ SOURCES([["Agence Ecofin · Nigéria en 2027, les jeux vidéo généreront plus de revenus publicitaires que le streaming (PwC)", "https://www.agenceecofin.com/communication/1311-113619-nigeria-en-2027-les-jeux-video-genereront-plus-de-revenus-publicitaires-que-le-streaming-l-affichage-exterieur-et-la-presse-ecrite-pwc"], ["Afrik.com · Le gaming en Afrique, une révolution silencieuse", "https://www.afrik.com/le-gaming-en-afrique-une-revolution-silencieuse"], ["Jeune Afrique · L'Afrique, nouvel eldorado des jeux vidéo", "https://www.jeuneafrique.com/1526043/culture/lafrique-nouvel-eldorado-des-jeux-video/"], ["Sigma · Gaming in Nigeria is on the rise", "https://sigma.world/fr/news/gaming-in-nigeria-is-on-the-rise/"], ["Agence Ecofin · Le marché africain des jeux vidéo devrait croître de 11,62 % par an d'ici 2029", "https://www.agenceecofin.com/innovation/0810-122265-le-marche-africain-des-jeux-video-devrait-croitre-de-11-62-par-an-d-ici-2029-rapport"], ["Jeune Afrique · Le Nigeria part à la conquête du marché africain des jeux vidéo", "https://www.jeuneafrique.com/depeches/20777/politique/le-nigeria-part-a-la-conquete-du-marche-africain-des-jeux-video/"], ["Jeune Afrique · Les recettes du succès de ChopUp", "https://www.jeuneafrique.com/315910/economie-entreprises/reussite-les-recettes-du-succes-de-chopup-le-studio-de-jeux-videos-100-nigerian/"], ["Toonmed (blog) · Reportage : les recettes du succès de ChopUp", "https://toonmed.blogspot.com/2016/04/reportage-les-recettes-du-succes-de.html"], ["Agence Ecofin · Le Nigeria et l'Égypte, pays où la moitié des adultes sont non bancarisés", "https://www.agenceecofin.com/finance/0407-99376-le-nigeria-et-l-egypte-font-partie-des-7-pays-au-monde-dans-lesquels-la-moitie-des-adultes-sont-non-bancarises-rapport"], ["Banque de France · Afrique subsaharienne, la fracture financière entre hommes et femmes", "https://www.banque-france.fr/fr/publications-et-statistiques/publications/afrique-subsaharienne-la-fracture-financiere-entre-hommes-et-femmes"], ["Sport News Africa · Vers la naissance de la Confédération africaine du sport en ligne", "https://sportnewsafrica.com/articles/e-sport-vers-la-naissance-de-la-confederation-africaine-du-sport-en-ligne"], ["Mordor Intelligence · Marché mondial du jeu vidéo", "https://www.mordorintelligence.com/fr/industry-reports/global-gaming-market"], ["Courrier International · Comment le jeu vidéo se développe en Afrique", "https://www.courrierinternational.com/article/tendance-comment-le-jeu-video-se-developpe-en-afrique"], ["Africavox · L'Afrique, nouveau berceau de l'e-sport", "https://africavox.easybroadcast.fr/articles/l-afrique-nouveau-berceau-du-e-sports"], ["Afrikactus · L'essor du gaming africain sur la scène mondiale", "https://afrikactus.com/essor-du-gaming-africain-sur-la-scene-mondiale/"], ["ADF Magazine · Des start-ups nigérianes pénètrent le marché des jeux vidéo", "https://adf-magazine.com/fr/2014/10/des-start-ups-nigerianes-penetrent-le-marche-des-jeux-video/"], ["Smart Africa · Page d'accueil de l'alliance", "https://smartafrica.org/fr/page-daccueil/"], ["AfriGamers · À propos", "https://web.archive.org/web/20250908002758/https://afrigamers.com/a-propos-afrigamers/"], ["Tribune Online · 12 times national grid collapsed in 2024", "https://tribuneonlineng.com/updated-12-times-national-grid-collapsed-in-2024/"], ["Nairametrics · PwC lists 10 fastest-growing entertainment and media sectors in Nigeria 2024-2028", "https://nairametrics.com/2025/02/09/pwc-lists-10-fastest-growing-entertainment-and-media-sectors-in-nigeria-2024-2028/"],["World Economic Forum · How will Africa's youth population drive global growth?", "https://www.weforum.org/stories/youth/africa-youth-global-growth-digital-economy/"],["ONU · Youth population trends (fact sheet)", "https://www.un.org/esa/socdev/documents/youth/fact-sheets/YouthPOP.pdf"],["Afrik.com · L'Afrique, avenir du gaming mondial ?", "https://www.afrik.com/l-afrique-avenir-du-gaming-mondial"],["Le360 · À Kigali, l'Afrique se cherche un modèle économique pour l'e-sport", "https://afrique.le360.ma/sports/des-millions-de-gamers-a-la-manette-a-kigali-lafrique-se-cherche-un-modele-economique-pour-le-sport_OLMQPD7RONHW3MNIOV3TPTZBWI/"],["AFJV · Abena Tournaments", "https://afjv.com/news/11374_abena-tournaments-tournoi-feminin-afrocaribeen-tekken8.htm"],["Linda Ikeji · Mobo Game Jam (Edu360 et Kucheza Gaming)", "https://www.lindaikejisblog.com/2020/12/mobo-game-jam-edu360-kucheza-drive-social-impact-through-gaming.html"],["Maliyo Games · Programmes de formation", "https://web.archive.org/web/20241107164937/https://www.maliyo.com/programme/"],["Stuff South Africa · GameOn with HP, hackathon", "https://stuff.co.za/2024/10/11/get-your-gameon-with-hps-new-hackathon/"],["HP Gaming Garage", "https://web.archive.org/web/20260814124601/https://hpgaminggarage.com/"],["Game Camp Cities · La CASE signe avec HP", "https://www.gamecampcities.pro/post/la-conf%C3%A9d%C3%A9ration-esport-africaine-signe-son-premier-partenaire-strat%C3%A9gique-continental-le-groupe-h?lang=fr"],["Pulse Nigeria · TCN restores power in Kaduna, Kano, Bauchi and Gombe", "https://www.pulse.ng/articles/news/local/tcn-restores-power-in-kaduna-kano-bauchi-and-gombe-after-prolonged-blackout-2024111910462282759"],["Carry1st · Africa's gaming market reaches $1.8bn in 2024 (avec Newzoo)", "https://carry1st.com/press/africas-gaming-market-reaches-1-8bn-sixfold-growth-vs-row-driven-by-32mn-new-gamers-in-2024"],["Peoples Gazette · 210 millions d'abonnés mobiles actifs (NCC, 2022)", "https://gazettengr.com/nigerias-mobile-subscribers-hit-210-million-in-august-ncc/"],["Techpoint · Jagun: Clash of Kingdoms (2015)", "https://techpoint.africa/general/jagun-clash-of-kingdoms-chopup/"],["TechCabal · Pledge 51, la société derrière ChopUp", "https://techcabal.com/2014/08/29/tayo-oviosu-and-others-invest-in-chopup/"],["Games Industry Africa · Olivier Madiba et Kiro'o Games", "https://gamesindustryafrica.com/2019/09/16/profile-olivier-madiba"],["GameDev Reports · rapport de Maliyo Games sur l'industrie africaine", "https://gamedevreports.substack.com/p/maliyo-games-the-state-of-the-african"]]) ]) ])
        ] })
  ]
};
const PROJECTS_EN = {
  pro: [
    P({ cat:"End-of-year projects · May–June 2026", title:"Four Games in Parallel", 
        desc:"Producing for a whole class as the only producer, from kick-off to jury delivery, with an art direction crisis halfway through.", carte:"Four games for a whole class, and an art direction crisis overcome with a pause and two shared playtests.",
        infos:{ "Role":"Producer", "Team":"4 teams of 13 to 14 people (54 in total)", "Duration":"27 May – 24 June 2026", "Tools":"Excel · PowerPoint (OneDrive) · Discord" },
        survol:{ moteur:"Unreal Engine", logo:"images/unreal-engine.png", items:["Producer","4 teams of 13 to 14","Varied genres","4 weeks"] },
        cle:["Four vertical slices in four weeks, for a whole class of 54 people","Sole producer of the four games, with two leads per group for day-to-day tracking","Facing an art direction crisis shared by all four groups, pausing production with the leads to refocus the vision, then organising two joint playtests","Four games delivered to the jury on schedule, 93% of the 1,387 tasks completed"],
        apercu:"I was the only producer for the class's four games: 54 people and four vertical slices to deliver in four weeks. In the second week, the same art direction crisis hit all four teams. I paused production for a day and a half with the leads to refocus the vision, then set up two shared playtests and reset each group's priorities. All four games reached the jury on schedule, with **93% of the 1,387 tasks completed**.",
        contenu:[
          BANDE("I","The project framework",[
            LIGNE([
              T("The end-of-year project brings second-year Game Designers and Game Artists together on games between III and AAA. Two selection juries chose four projects."),
              T("Each team had to deliver a **vertical slice playable on PC**, in Unreal or Unity, with its documentation, a gameplay video and a jury presentation.")
            ],[ FICHE("The constraints",["Four games in four weeks, from 27 May to 24 June, for a single producer and more than fifty people","Five milestones: Intentions, Proof of Concept, Alpha, Beta and Gold","5 to 15 minutes of play, with a finished level, menus and effects, and no blocking bugs","The school's advice: do less, but make it polished and finished"]) ]),
            LIGNE([ KEYART([
                      ["images/fda-castor.jpg","Le Castor et l'Écureuil","A puzzle platformer where animals try to save their endangered environment by neutralising the human infrastructure destroying Anjou's nature."],
                      ["images/fda-glow.jpg","Project GLOW","A third-person action-adventure game in the vein of Infamous Second Son, where a rebel teenager with portal powers must overthrow the corporation that corrupts the gangs and pollutes the city.",1],
                      ["images/fda-insight.jpg","Insight","A married couple solves puzzles and completes trials using new powers granted by the eyes they find, to reach their respective goals in a 1930s manor in northern Massachusetts."],
                      ["images/fda-flowering.jpg","The Flowering Dead","A boss rush where survivors fight for their lives in a post-apocalyptic world overrun by mutant plants and animals."]
                    ]) ])
          ]),
          BANDE("II","Organising four teams in parallel",[
            LIGNE([
              T("With more than fifty people, I could not be in every room. So we **launched production with the whole class**, so that everyone started from the same guidelines, tools and method."),
              T("With the instructors, I appointed two leads per group, one in Game Design and one in Game Art. Their dailies kept tracking going when I was elsewhere, and I remained the link with the instructors.")
            ],[ SCHEMA("orga") ])
          ]),
          BANDE("III","Planning and tracking production",[
            LIGNE([
              T("The school set Waterfall milestones, and the teams worked in **Agile** sprints. I had to connect the two, with tracking consistent enough to compare the four groups."),
              T("I built this tracking in Excel, a tool the whole team knew: a macro plan per group for sprints and milestones, and a micro plan for the 1,387 tasks (sprint, priority, difficulty, status).")
            ],[ IMG(PRO1.macro,"Each group's Excel macro plan: ① the phases, ② the school milestones, ③ the sprints, ④ the weekends","pano") ]),
            LIGNE([
              T("Kept up to date continuously, these statuses made delays visible sprint by sprint.")
            ],[ IMG(PRO1.micro,"Excerpt from one group's micro plan: ① the counters, including 21 cut tasks and 7 delayed, ② each task's sprint, ③ its priority and status","pano") ])
          ]),
          BANDE("IV","Handling the art direction crisis",[
            LIGNE([
              T("In the second week, the same problem appeared in all four groups: **the art direction was unclear**. Delays quickly reached two to three days."),
              T("I organised emergency meetings with each group. The references were too broad, and the research at the start too short. With the leads, I decided to pause production while we refocused the vision: about a day and a half, a little more or less depending on the group. Producing more on a blurry direction would only have added to the delay."),
              T("I had to send each group back motivated, with a clear direction.")
            ],[ SCHEMA("planning","Production calendar: sprints, milestones, mid-course crisis and playtests") ]),
            LIGNE([
              T("For Project GLOW, I decided with the leads to cut several off-brief assets. For Le Castor et l'Écureuil, I settled the expected look and replanned the Level Art and the atmospheric shader. I asked for a reference scene to set the target quality.")
            ],[ IMG(PRO1.kill,"Cut tasks in Project GLOW's tracking: ① 10 cut tasks, ② their Killed status, ③ almost all in sprint 2","pano") ]),
            LIGNE([
            ],[ IMG("images/fda-castor-ld.webp","Le Castor et l'Écureuil: from blockout to the Level Art and atmospheric shader reworked after the crisis") ])
          ]),
          BANDE("V","Running playtests and reprioritising",[
            LIGNE([
              T("Two weeks remained. I organised **two playtest sessions for all four groups**, open to players from the other classes."),
              T("The feedback, plentiful and often critical, came when morale was already low. I kept what mattered with each team and reset the priorities. Watching strangers enjoy the games also restored the teams' energy.\n\nOn Le Castor et l'Écureuil, the playtest showed that the beaver was less enjoyable to play than the squirrel, for lack of gameplay: we reworked the level design of some scenes to give it more room. On Insight, the feedback showed that the puzzles needed to be refocused and clarified.")
            ],[ CAROUSEL([["images/fda-playtest-form.jpg","The playtest feedback form for Le Castor et l'Écureuil: 22 responses"],["images/fda-playtest-perso.jpg","A section of the questionnaire: how players rated the characters"],["images/fda-playtest-coherence.jpg","A section of the questionnaire: design consistency, rated from 1 to 7"]]) ])
          ]),
          BANDE("VI","The four games delivered",[
            LIGNE([
              T("The school's milestones did not move: with the pause, the cuts and the new priorities, all four games were delivered on schedule, on 24 June. The jury praised their quality and the work of the teams.")
            ],[ CAROUSEL([["images/fda-castor-jeu.webp","Le Castor et l'Écureuil: the main menu and the forest in game"],["images/fda-insight-1.jpg","Insight: the mansion's library"],["images/fda-insight-2.jpg","Insight: the great hall and its chandeliers"],["images/fda-insight-3.jpg","Insight: the telescope on the mezzanine"],["images/fda-flowering-1.jpg","The Flowering Dead: the city overrun by plants"],["images/fda-flowering-2.jpg","The Flowering Dead: a passage under the arcades"],["images/fda-flowering-3.jpg","The Flowering Dead: the belfry and the tower"],["images/fda-glow-jeu.jpg","Project GLOW in game: a street blocked by a gate"]]) ]),
            LIGNE([
              T("For Project GLOW, you can see the city move from the layout to the blockout, then to Level Art and lighting.")
            ],[ CAROUSEL([["images/fda-glow-plan.webp","Project GLOW: from the level layout to the final city, top view"],["images/fda-glow-editeur.jpg","Project GLOW: the city in the editor"]]) ])
          ]),
          BANDE("VII","What I take away",[
            LIGNE([
              T("Carried over from the workshops: leads to delegate tracking, and playtests open to outside players before the end.\n\nIt was my first production for an entire class. The crisis taught me to **listen to each team's needs** before applying what I thought I knew, and to delegate."),
              T("On this project, the reference scene came after the crisis. On a project of this size, I would have it built in the engine from the start, with a prop at the target quality, to show the art direction from the first week."),
              T("I would also give the leads a shorter daily format, focused on the sprint goal and blockers.")
            ])
          ]),
          BANDE("VIII","The games on video",[
            LIGNE([
              T("The gameplay videos each team delivered with its vertical slice."),
              VIDEOS(VIDEOS_FDA)
            ])
          ]),
          BANDE("IX","The teams",[
            LIGNE([
              T("These four games are first and foremost the work of their teams."),
              EQUIPES(EQUIPES_FDA)
            ])
          ])
        ] }),
    P({ title:"Rogue-lite Workshop – February 2026", 
        desc:"Fifteen days to deliver two playable rogue-lites in Unity, each based on a film licence.",
        carte:"Two rogue-lites shipped in fifteen days, with cuts prepared in advance and procedural generation faked to hold the deadline.",
        survol:{ moteur:"Unity", logo:"images/unity.svg", items:["Producer","2 teams of 14","Rogue-lite","15 days"] }, 
        infos:{ "Role":"Producer", "Team":"2 teams of 14 people", "Duration":"2 – 20 February 2026 (15 working days)", "Tools":"Excel · PowerPoint · Miro · Discord" },
        cle:["Two playable rogue-lites in 15 days, with mandatory procedural generation","Sole producer of both teams (28 people), working with the instructors acting as publishers","Simulating Mad Max Fury Rogue's procedural generation with checkpoints, a compromise negotiated with the instructors and approved by the jury","Both games playable from start to finish, 94% and 92% of tasks completed, with no crunch"],
        apercu:"I looked after both teams in this fifteen-day workshop, 28 people, each making a 2.5D rogue-lite in Unity based on a film licence. From the first sprint, Mad Max Fury Rogue's procedural generation fell behind. I negotiated with the instructors to simulate it with checkpoints, a compromise the jury then approved. With cuts prepared in advance, both games ended up **playable from start to finish**, with no crunch.",
        contenu:[
          BANDE("I","The project framework",[
            LIGNE([
              T("The brief was dense for fifteen days: a \"run, death, upgrade\" loop, a HUB, five combat rooms and three iconic rooms assembled procedurally, a currency economy, a boss, full combat, the menus and all the documentation.")
            ],[ FICHE("Constraints",["Two games to produce at the same time","Five milestones in fifteen days: Intentions, Proof of Concept, Alpha, Beta, Gold","A film licence assigned to each team: Vampire Hunter D: Bloodlust and Mad Max: Fury Road","The school's advice: don't think too big"]) ]),
            LIGNE([ KEYART([
                      ["images/rogue-vh-keyart.jpg","Vampire Hunter E-Cycle","Group 3 was given Vampire Hunter D: Bloodlust and turned it into a gothic rogue-lite set in the rooms of a castle."],
                      ["images/rogue-mm-keyart.jpg","Mad Max Fury Rogue","Group 4 was given Mad Max: Fury Road and turned it into a post-apocalyptic rogue-lite, between desert and caves."]
                    ]) ])
          ]),
          BANDE("II","Planning on two levels",[
            LIGNE([
              T("Both teams followed **three one-week sprints**, aligned with the school's milestones: blocking and essential assets, then final look and attack system, then balancing and polish.")
            ],[ CHIFFRES([["573","tasks tracked"],["94% and 92%","tasks completed (Vampire Hunter, Mad Max)"],["3","one-week sprints"],["5","milestones in fifteen days"]]) ]),
            LIGNE([
              IMG("images/rogue-planning-annote.png","The production schedule: ① the school milestones, ② the one-week sprints, ③ the weekends","pano")
            ]),
            LIGNE([
              T("Each team had its Excel backlog (336 tasks for Vampire Hunter E-Cycle, 237 for Mad Max Fury Rogue), each task with an owner, a sprint, a difficulty, a priority and a status."),
              T("The workload was front-loaded, and environment art was the heaviest area in both productions.")
            ]),
            LIGNE([
              IMG("images/rogue-mm-backlog-annote.png","Excerpt from the Mad Max Fury Rogue backlog: ① the 237 tasks, ② each one's status, ③ the status breakdown")
            ])
          ]),
          BANDE("III","Preparing the cuts",[
            LIGNE([
              T("With the leads, I drew up a **list of expendable tasks**: everything outside the critical path, to be cut first if time ran short. 28 tasks for Vampire Hunter E-Cycle, 14 for Mad Max Fury Rogue; most never entered a sprint."),
              T("During production, we cut seven tasks per team without touching the core of the game, such as Vampire Hunter E-Cycle's music manager or Mad Max Fury Rogue's second enemy.")
            ],[ FICHE("Set aside on Vampire Hunter E-Cycle",["A double jump and a dialogue system","A cursed room and an inventory","Set-dressing VFX: fireplace, embers, puddles","42 expendable tasks across both games"]) ]),
            LIGNE([
              T("The market made up five of Mad Max Fury Rogue's fourteen tasks, and it was set aside as a whole.")
            ],[ TABLEAU("The Mad Max Fury Rogue expendable list: 14 tasks",["Element","Tasks (department)"],[
                ["Flamethrower","FX (Tech Artist), model (Enviro Artist), enemy concept (Concept Artist)"],
                ["Pipes","Trim and modular pipes (Enviro Artist)"],
                ["Market","Concept and UI (Concept Artist), modular set (Enviro Artist), system (System Design), implementation (Tech)"],
                ["Loading screen","Concept Artist"],
                ["Grenade","Tech"],
                ["Melee weapon variation","Enviro Artist"],
                ["Picking up a stick from the ground","Tech"]
              ], true) ])
          ]),
          BANDE("IV","Tracking two teams at once",[
            LIGNE([
              T("In each team, two leads ran the **dailies**. I switched groups every other day, and they reported back to me."),
              T("In between, I went round the rooms to clear blockers, and took stock with each team at sprint reviews."),
              T("Vampire Hunter E-Cycle's outline shader, essential to the art direction, fell behind from the first sprint: I reworked the schedule, and we sacrificed VFX from the list to finish it."),
              T("I took part in the System Designers' meetings to keep the scope in check, settle decisions when needed and make sure each solution fit the planned time.")
            ],[ IMG("images/rogue-vh-ld-la.webp","A Vampire Hunter E-Cycle room, from blocking to level art") ])
          ]),
          BANDE("V","Faking procedural generation",[
            LIGNE([
              T("On Mad Max Fury Rogue, procedural generation, the required core of the rogue-lite, turned out far more complex than planned and was already late at the end of the first sprint."),
              T("With the Game Design lead, I looked for a compromise with the instructors, acting as publishers. We chose to **simulate the procedural generation** with checkpoints prepared in the level design, giving the illusion of random generation. The jury approved it in advance, and the project was well received."),
              T("This agreement removed the risk of crunch and refocused the team on the core of the game.")
            ],[ CAROUSEL([["images/rogue-mm-ld-1.webp","The Mad Max Fury Rogue level in blocking"],["images/rogue-mm-ld-2.webp","The Mad Max Fury Rogue level in blocking, with its enemies"]]) ])
          ]),
          BANDE("VI","Testing and delivering",[
            LIGNE([
              T("On Vampire Hunter E-Cycle, QA stayed internal (questionnaire, God Mode, UX playtests), as there was no time to invite outside players. On Mad Max Fury Rogue, vehicle handling and collisions with the level were causing problems. I decided to postpone external playtests and focus the team on internal testing, to find and fix the most urgent bugs first."),
              T("On the day of the jury, both games were playable from start to finish. The cuts, such as three combat rooms without final level art, did not compromise the experience.")
            ],[ CAROUSEL([["images/rogue-vh-autel.jpg","Vampire Hunter E-Cycle in game"],["images/rogue-vh-ruines.jpg","Vampire Hunter E-Cycle: a ruined room"],["images/rogue-vh-galerie.jpg","Vampire Hunter E-Cycle: a castle gallery"],["images/rogue-vh-salle-rouge.jpg","Vampire Hunter E-Cycle: a castle room"],["images/rogue-mm-jeu.jpg","Mad Max Fury Rogue in game, with its interface"]]) ])
          ]),
          BANDE("VII","What I take away",[
            LIGNE([
              T("This workshop taught me to **decide on cuts before I need them**: with a list ready, you know what to leave aside when time runs short."),
              T("Looking back, I should have adapted the sprint goals shared by both teams along the way, given each team's difficulties."),
              T("I also learned that an external playtest only makes sense on a stable enough game: when it is not, targeted internal tests are more useful.")
            ])
          ]),
          BANDE("VIII","The games on video",[
            LIGNE([
              T("A full run of each game, from the start screen to the end."),
              VIDEOS(VIDEOS_ROGUE)
            ])
          ]),
          BANDE("IX","The teams",[
            LIGNE([
              T("These two games are first and foremost the work of their teams."),
              EQUIPES(EQUIPES_ROGUE)
            ])
          ])
        ] }),
    P({ title:"Fusion Workshop – November 2025", 
        desc:"Fifteen working days to deliver two racing vertical slices in Unreal Engine 5, each born from the fusion of a retro game and a licence.",
        carte:"Two racing games born from fusing a reference game's gameplay with a licence, with my first dailies and assets ranked by priority.",
        survol:{ moteur:"Unreal Engine", logo:"images/unreal-engine.png", items:["Producer","2 teams of 14 and 15","Racing · Fusion","15 days"] }, 
        infos:{ "Role":"Producer", "Team":"2 teams of 14 and 15 people", "Duration":"3 – 28 November 2025 (15 working days)", "Tools":"Excel · Discord · Miro · PowerPoint" },
        cle:["Two racing games in 15 days, born from fusing a reference gameplay with an assigned licence","Sole producer of both teams (29 people), my first workshop with dailies handed to the leads","Keeping the gameplay readable: two skills and an ultimate on Wakfu Riders, matchmaking cut on HellStorm","Two vertical slices delivered, 97% and 98% of tasks completed"],
        apercu:"I looked after both teams in this workshop: 29 people and fifteen days to deliver a vertical slice of a racing game in Unreal Engine 5. Each game fused a reference game's gameplay with an assigned licence: HellStorm mixed *Motorstorm* with *Doom*, Wakfu Riders *Street Racer* with *Wakfu*. To keep the gameplay readable, we limited Wakfu Riders to two skills and an ultimate, and cut HellStorm's matchmaking. It was also my first workshop with dailies handed to the leads. At the jury, **97% and 98% of tasks** were complete.",
        contenu:[
          BANDE("I","The project framework",[
            LIGNE([
              T("The brief asked for a few minutes of play, understandable without explanation, and a real fusion that kept the essence of the original game.\n\nThat was the whole difficulty: getting two games with a strong identity, not lost between the reference gameplay and the licence. I set up meetings to choose the art direction and set the iconic gameplay elements, then small-group meetings when needed.\n\nOn Wakfu Riders, the debate was about the classes and the number of skills per character. I pushed to keep only two simple skills and one ultimate: the game had to stay understandable in a few minutes, without explanation."),
              T("My task was to keep the production management document: macro and micro plan, a weekly burndown chart, and a dashboard, overall and per person.")
            ],[ FICHE("Constraints",["Two games at once, for a single producer and 29 people","Fifteen working days, from 3 to 28 November 2025","A III game aiming for AAA quality, sold as a premium title","Three reviews by the teaching staff before the jury"]) ]),
            LIGNE([ KEYART([
                      ["images/fusion-hs-keyart.jpg","HellStorm","Group 3 was given the gameplay of Motorstorm and the Doom licence, and turned them into an off-road race through hell."],
                      ["images/fusion-wk-keyart.jpg","Wakfu Riders","Group 4 was given the gameplay of Street Racer and the Wakfu licence, and turned them into a spell-slinging arcade race through a winegrowers' village."]
                    ]) ])
          ]),
          BANDE("II","Planning in four sprints",[
            LIGNE([
              T("Both teams followed **four sprints** aligned with the school's reviews: design, a prototype up to the 3Cs and blocking playtests, a build playable from start to finish, then polish and QA feedback.")
            ],[ CHIFFRES([["568","tasks tracked"],["97% and 98%","tasks completed (HellStorm, Wakfu Riders)"],["4","sprints"],["3","reviews before the jury"]]) ]),
            LIGNE([ CAROUSEL([["images/fusion-hs-macro-annote.png","The HellStorm macro plan: ① the phases, ② the sprints and their goals, ③ the days off"],["images/fusion-wk-macro-annote.png","The Wakfu Riders macro plan, on the same calendar: ① the phases, ② the sprints and their goals, ③ the days off"]],"pano") ]),
            LIGNE([
              T("Each team had its Excel backlog, sorted by epic and story (220 tasks for HellStorm, 348 for Wakfu Riders), with one tab per sprint and one per member."),
              T("Environment art was the heaviest area: 72 tasks for HellStorm, 131 for Wakfu Riders.")
            ],[ CAROUSEL([["images/fusion-wk-carte.jpg","The Wakfu Riders map under construction in Unreal Engine"],["images/fusion-wk-village.jpg","Wakfu Riders: the village and its vineyards in the editor"]]) ]),
            LIGNE([ CAROUSEL([["images/fusion-hs-backlog-annote.png","Excerpt from the HellStorm backlog: ① tasks sorted by epic and story, ② their status, ③ their priority"],["images/fusion-wk-backlog-annote.png","Excerpt from the Wakfu Riders backlog: ① tasks sorted by epic and story, ② their status, ③ their priority"],["images/fusion-hs-dashboard.png","The HellStorm dashboard: overall progress and links to the sprints"],["images/fusion-wk-dashboard.png","The Wakfu Riders dashboard: 341 of 348 tasks done"]],"pano") ])
          ]),
          BANDE("III","Following two teams",[
            LIGNE([
              T("It was my first workshop with **dailies**. I handed them to each team's leads: with two groups, I could not attend every one, and the teams moved forward without depending on my presence. I took stock with them at the weekly reviews."),
              T("With the leads, I split the tasks between Game Artists and Game Designers, balancing everyone's workload."),
              T("On HellStorm, four documents, including the personas and the concept map, fell behind in sprint 3; I moved them to sprint 4, where they were finished.")
            ],[ CAROUSEL([["images/fusion-hs-monocycle-concept.jpg","HellStorm: the monocycle concept"],["images/fusion-hs-monocycle-3d-1.jpg","The monocycle modelled in 3D"],["images/fusion-hs-monocycle-3d-2.jpg","The monocycle, seen from the other side"],["images/fusion-hs-voiture-concept.jpg","HellStorm: the car concept"],["images/fusion-hs-voiture-3d.jpg","The car modelled in 3D"],["images/fusion-hs-ui.jpg","The map selection screen, being integrated"]]) ])
          ]),
          BANDE("IV","Ranking assets by priority",[
            LIGNE([
              T("The asset lists were **ranked by priority** from the start. On HellStorm, all 15 high-priority props were made; the 13 left aside were mostly variants of buildings and rocks."),
              T("On Wakfu Riders, 40 of 47 set assets were made, the remaining seven being low priority. Sounds, scored from 1 to 10 and sometimes with a fallback, reached 23 of 33."),
              T("During production, only two tasks were cut on HellStorm, and five on Wakfu Riders. With the System Designer and the Game Design lead, I decided to cut HellStorm's matchmaking: it was not needed for the prototype, and the difficulties we had met made it too risky.")
            ],[ FICHE("Left aside on Wakfu Riders",["The modular church and town hall","The weight, power and handling pickups","The respawn zone","The drift signs and feedback"]) ]),
            LIGNE([ CAROUSEL([["images/fusion-wk-recherches.webp","Wakfu Riders: vehicle research, including the barrel"],["images/fusion-wk-dinde.webp","Wakfu Riders: the turkey, modelled in Maya from its references"]]) ])
          ]),
          BANDE("V","Testing",[
            LIGNE([
              T("Wakfu Riders started **QA** in the first sprint by testing reference games such as F-Zero 99, then the blocking (twice in sprint 2) and the vertical slice (sprints 3 and 4)."),
              T("On HellStorm, delays in tech and programming pushed testing back: the QA questionnaire, ready in sprint 3, was only used in sprint 4.")
            ],[ CAROUSEL([["images/fusion-wk-ld-sketch.webp","Wakfu Riders: the level design sketch of the track"],["images/fusion-wk-blocking.webp","The track in blocking in Unreal Engine"],["images/fusion-wk-jeu.jpg","Wakfu Riders in game, at the foot of the giant tree"]]) ])
          ]),
          BANDE("VI","What I take away",[
            LIGNE([
              T("Asset lists ranked by priority from the start make cuts easy: what is missing at the end is already what matters least.\n\nThis workshop is where I learned to delegate the dailies: I have kept doing it on every project since."),
              T("Looking back, I would have started HellStorm's playtests earlier, as Wakfu Riders did from the first sprint.")
            ])
          ]),
          BANDE("VII","The games on video",[
            LIGNE([
              T("Both full runs, from the menu to the finish line."),
              VIDEOS(VIDEOS_FUSION)
            ])
          ]),
          BANDE("VIII","The teams",[
            LIGNE([
              T("These two games are first and foremost the work of their teams."),
              EQUIPES(EQUIPES_FUSION)
            ])
          ])
        ] }),
    P({ title:"End-of-Year Projects: My First Two Productions – June 2025", 
        desc:"My first time managing two projects in parallel, tracked in Excel and Miro.", carte:"Two teams tracked in parallel in Excel and Miro, with sprint reviews for each.",
        survol:{ moteur:"Unreal / Unity", logos:["images/unreal-engine.png","images/unity.svg"], items:["Producer","2 teams of 12 to 13","Varied genres","4 weeks"] }, 
        infos:{ "Role":"Producer", "Team":"2 teams of 12 to 13 people", "Duration":"4 weeks", "Tools":"Excel · Miro" },
        resume:{ contexte:"Game Sup end-of-year project: two teams of 12 to 13 people, four weeks of development.",
                 role:"Producer for both projects, run in parallel.",
                 resultat:"" },
        decisions:[ "Two projects run in parallel for the first time, tracked in Excel and Miro.",
                    "Sprint reviews held for each team.",
                    "Task lists built together with the Art and Design leads." ],
        contenu:[
          IMG("", "Miro board")
        ] })
  ],
  perso: [
    P({ date:"November 2026", survol:{ items:["Producer","RTS expansion · 36 people","12-month production","Excel · Jira"] }, cat:"Production management", title:"Wrath of the Highborns",
        desc:"The production plan for a fictional Warcraft III: Reforged expansion: scope, team, budget, Jira backlog, risks and break-even point.",
        carte:"Twelve months, 36 people and €3.92M for a fictional Warcraft III expansion, planned in Excel and Jira.",
        infos:{ "Role":"Producer", "Context":"Production management · Game Sup, 3rd year", "Date":"November 2026", "Project":"Warcraft III Custom DLC", "Tools":"Excel · Jira · Unity · Claude", "Deliverables":"Schedule · Team · Budget · Jira backlog · Risk register · Sales estimate · Unity prototype" },
        cle:["Planning and costing, in about 90 hours, the twelve months of production of a Warcraft III: Reforged expansion with two playable factions and two campaigns","Producer of a fictional 36-person studio, sole author of the schedule, the budget and the backlog","Reusing the engine, the mechanics and part of the Reforged assets, to put the team and the budget on new content","A €3.92M budget including a 10% contingency, 130 Stories in Jira and break-even at 269,000 sales"],
        apercu:"I built the production plan for Wrath of the Highborns on my own, in about 90 hours. It is a fictional Warcraft III: Reforged expansion: two factions, two campaigns, twelve months of production and 36 people. I chose to reuse the engine, the mechanics and part of the Reforged assets, so the team and the budget could go to new content. The plan comes to **a €3.92M budget**, including a 10% contingency, with 130 Stories in Jira and break-even at 269,000 sales.",
        contenu:[
          BANDE("I","The brief and the scope",[
            LIGNE([
              T("Wrath of the Highborns is a fictional expansion for Warcraft III: Reforged. For this third-year exercise at Game Sup, I had to turn it into a production plan I could present to a publisher."),
              T("**Time was the first constraint**: about 90 hours of work, from 9 to 27 November 2026, to produce on my own the plan, the Excel workbook, the Jira backlog and a playable prototype."),
              T("**My first decision was about scope**: keep the engine, the mechanics and part of the Reforged assets. The team and the budget then go to new content and its integration."),
              T("I also limited the CGI cinematics to two 90-second sequences, handed to a vendor, and voice recording to English. The text is translated into ten languages.")
            ],[ FICHE("Constraints",["About 90 hours of work, from 9 to 27 November 2026","Every deliverable produced alone in that time: publisher presentation, team, schedule, budget, sales estimate and playable prototype","A forecast plan: no sprint was actually run","A student project, not affiliated with Blizzard Entertainment"]), CHIFFRES([["2","Playable factions: High Elves and Naga"],["12","Campaign missions, six per faction"],["2","90-second CGI cinematics"],["2,250","Lines recorded in English"]]) ]),
            LIGNE([
              CAROUSEL([["images/woth-accueil.jpg","The workbook's home page: navigation by category and access to Jira"],["images/woth-perimetre.jpg","The scope presented to the publisher: new content on one side, reuse on the other"],["images/woth-prototype.jpg","The Unity prototype of the first High Elf mission"]])
            ])
          ]),
          BANDE("II","Planning twelve months and sizing the team",[
            LIGNE([
              T("The schedule runs from 4 January to 14 December 2027, in four phases: pre-production, production, polish and launch. Five delivery milestones pace the year: Vertical Slice, Alpha, Content Complete, Beta and Gold Master."),
              T("In Excel, the Gantt ties each line to its monthly cost, which shows the months where spending piles up. It also carries the dependencies: **the text is locked on 2 July, before translation and voice recording**, which run from July to November.")
            ],[ IMG("images/woth-planning.jpg","The workbook's Gantt and, below it, monthly costs, headcount and the two gap checks") ]),
            LIGNE([
              T("The team has 36 profiles across nine specialities. Each one has a seniority level, an arrival month and a length of assignment, so headcount follows the phases: 19 people in January, 32 to 33 from March to September, 20 in December."),
              T("To cost a playable unit, I followed it from one discipline to the next: design, model, animation, visual effects, programming, sound, then QA. That calculation showed that **animation limited the pace more than modelling did**. So I planned two Gameplay Animators, one per faction.")
            ],[ CHIFFRES([["36","Profiles on the team"],["9","Specialities"],["33","People at peak production"],["2","Gameplay Animators, one per faction"]]) ])
          ]),
          BANDE("III","The budget and how I steer it in Excel",[
            LIGNE([
              T("The workbook holds about thirty tabs: salaries, software, equipment, localisation, outsourcing and marketing. Each parameter is entered once. **Changing a role's seniority in the employee list, then refreshing the data, recalculates the salary budget**, the Gantt and the dashboard."),
              T("A navigation Hub and explanation panels let a reader stay on the summary or trace a calculation back to its assumption.")
            ],[ IMG("images/woth-budget-demo.webp","Demonstration: a Chara Artist moves from Mid to Senior, and the salary budget rises by €18,933") ]),
            LIGNE([
              T("The budget comes to €3.92M. Development accounts for €2.74M, including €1.83M of salaries counted at employer cost, meaning gross pay plus 42% in charges. I set marketing at 30% of development, and the contingency at 10% of the whole."),
              T("Outsourcing covers the cinematics, the music, ten 3D props and six extra testers from August to November, backing up the two people in internal QA."),
              T("Two checks compare the Gantt's costs with the detailed budgets. In the latest version, the gap is zero on the total and on payroll.")
            ],[ IMG("images/woth-dashboard.jpg","The Financial Dashboard: development, marketing and contingency"), CHIFFRES([["€3.92M","Total budget"],["€2.74M","Development"],["30%","Marketing, as a share of development"],["10%","Contingency"]]) ])
          ]),
          BANDE("IV","From the schedule to sprints in Jira",[
            LIGNE([
              T("In Jira, I turned the Gantt into work that can be assigned. The milestones become versions, each with its exit criteria. Thirteen Epics carry the main deliverables and 130 Stories describe the features."),
              T("Four squads share the backlog: High Elves, Naga, Campaign and Transverse. They follow the same two-week sprint cadence.")
            ],[ CAROUSEL([["images/woth-jira-epics.png","The thirteen Epics laid out over the year, under the line of versions"],["images/woth-jira-versions.png","The versions and their exit criteria (image from an earlier version)"]]) ]),
            LIGNE([
              T("To show the detail, I prepared sprint S08, from 12 to 23 April 2027. The Naga squad's sprint has a goal that can be checked in a demo: the faction is playable in skirmish up to tier 2, with its first new unit."),
              T("**The estimates follow the reuse decision**: importing a unit or a building from the campaign is worth 1 or 2 points, while a new hero and its four spells are worth 8. These points measure one Story's load against the others."),
              T("Each Story states its context, its acceptance criteria and what stays out of scope. Its sub-tasks follow the order of the disciplines, which makes the dependencies visible before the sprint starts.")
            ],[ CAROUSEL([["images/woth-jira-sprint.png","Sprint S08 for the Naga and High Elves squads: 21 and 23 points"],["images/woth-jira-story.png","A Naga squad Story and its seven sub-tasks, from design to QA"]]) ])
          ]),
          BANDE("V","Risks and the contingency",[
            LIGNE([
              T("The register lists fifteen risks, scored on probability and impact. Each has an owner, a mitigation action, a contingency plan, a target milestone and its Jira ticket."),
              T("Three are critical: faction balancing, scope creep and lower-than-expected sales. Seven more are high, such as late cinematics: the storyboard and animatic are approved early, and the fallback is to simplify the CGI or switch to in-engine scenes.")
            ],[ CAROUSEL([["images/woth-risques.jpg","The Risk Register: score, plans, owner, milestone and Jira reference"],["images/woth-jira-risque.png","The same risk in Jira, with its own work type"],["images/woth-jira-auto.png","The Jira rule that calculates the score from probability and impact"]]) ]),
            LIGNE([
              T("For the twelve risks I could put a cost on, I calculated the Expected Monetary Value (EMV), the possible cost multiplied by the probability. The total comes to €200,000, or 56% of the €356,000 contingency."),
              T("The highest-scored risk, weak sales, has no cost attached: it stays outside this calculation, and so outside the contingency.")
            ],[ CHIFFRES([["15","Tracked risks"],["3 and 7","Critical and high risks"],["€415,000","Possible cost of the costed risks"],["€200,000","Estimated exposure (EMV)"]]) ])
          ]),
          BANDE("VI","Sales and the break-even point",[
            LIGNE([
              T("At €29.99, one sale brings in about €14.50 after refunds, Steam's share and taxes. The budget is covered at **269,302 sales**."),
              T("I estimated sales in two ways. The first starts from the Steam reviews of ten competing RTS DLCs. The second applies an attach rate to an assumed base of four million owners of the game."),
              T("The two methods contradict each other: fewer than 25,000 sales for the first, 560,000 in the central scenario of the second. **The project is only profitable if the owner base and the attach rate hold up.** Validating them is the action the register lists for this risk.")
            ],[ TABLEAU("Sales and ROI by method · Price: €29.99",["Scenario","Estimated sales","Net profit (ROI)"],["Steam reviews of competing DLCs: 294 reviews on average", ["High", "23,512", "− €3,567,993 (− 91.1%)"], ["Average", "14,695", "− €3,703,289 (− 94.5%)"], ["Low", "8,817", "− €3,791,429 (− 96.8%)"], "Attach rate on 4 million owners", ["Optimistic: 20%", "800,000", "+ €7,959,010 (+ 203.2%)"], ["Central: 14%", "560,000", "+ €4,228,254 (+ 107.9%)"], ["Pessimistic: 6%", "240,000", "− €498,170 (− 12.7%)"]]), CAROUSEL([["images/woth-ventes.jpg","The attach-rate model in the workbook: assumptions, sales, revenue and ROI"],["images/woth-budget-ventes.jpg","The budget and sales summary presented to the publisher"]]) ])
          ]),
          BANDE("VII","Unity prototyping",[
            LIGNE([
              T("To see the scope run in game, I made the first mission of the High Elves campaign, \"A Foothold of Hope\", playable in Unity 6. This prototype stands in for the Vertical Slice."),
              T("**I handled the design of the mission**: game design, narrative and level design. I wrote the story and the dialogue, then designed the level and its flow."),
              T("**I led the development, with Claude as a production tool.** I first produced a step-by-step guide to designing an RTS, which served as the plan for the prototype. Claude then served as my tool for implementation, prototyping, testing and verification. I defined the order of the steps and the references to follow, and I signed off each step in the editor.")
            ],[ IMG("images/woth-proto-base.webp","The High Elves base in six steps, from blockout to final UI"), FICHE("Roles",["**Design**: game design, narrative and level design (Thibault Merle)","**Direction**: references, integration in Unity, testing and sign-off (Thibault Merle)","**Tool**: Claude, for implementation, prototyping, testing and verification"]) ]),
            DEPLIE("See my prototyping approach","Hide the prototyping approach",[
              PARTIE("1. An RTS design guide",[
                T("I started by producing, with Claude, a step-by-step guide for building a Warcraft III-style RTS in Unity 6. It has twelve steps and 37 C# scripts: camera, unit selection, economy, buildings, UI, combat, fog of war, then an AI with three difficulty levels."),
                T("**Each step ends with a test to run in the editor.** I set the prototype up in Unity by following these steps, and I knew one brick worked before building the next."),
                T("Three documents completed the guide: a UI summary, a mission template and a second guide for rebuilding the prototype from that template.")
              ],[ CHIFFRES([["12","Steps in the guide, each closed by a test"],["37","C# scripts described"],["3","Difficulty levels for the AI"],["3","Companion documents"]]) ]),
              PARTIE("2. Verification tools",[
                T("I asked for checks I can run myself from the editor. A self-test checks the prototype's systems. An end-to-end test plays the mission like a player: it goes through the menus, builds the base, fetches the orb, razes the Naga camp and checks the victory and defeat screens."),
                T("**On the last run, all 28 checks pass, with no error in the console.**"),
                T("A project report lists the files nothing uses any more. It flagged 13 UI images out of 45 and leftovers from the Unity project template, which a cleanup menu can then remove. I also had the code audited: dead code, consistency between scripts and performance with around 300 units in play.")
              ],[ FICHE("The checks",["A self-test of the systems","An end-to-end test of the mission: 28 out of 28","A project report and a cleanup menu","A code audit, tested with about 300 units in play"]) ]),
              PARTIE("3. Prototyping, pass after pass",[
                T("**The level design is mine.** I moved the map forward in five passes: blockout, gameplay prototype, 3D assets, environment dressing, then mission level design. I signed off each pass before starting the next, and the map build can be rerun from editor menus."),
                T("I had the UI redone up to a third version: raw Unity UI, a first skin, then the Quel'Dorei version, close to the Warcraft III references I had provided."),
                T("**I kept control of the choices.** When Claude suggested driving everything from a generated menu, I refused: the prototype had to fit in a single scene. Portraits, icons, sounds and stats are set in data files, without touching the code."),
                T("The prototype relies on an existing package, TRavljen Unit System, for resources, production and population. The project's code adds combat, heroes, AI, the mission and the UI. The models come from Hive Workshop, and a credits file lists the sources.")
              ],[ IMG("images/woth-proto-interface.webp","The three versions of the UI: raw Unity UI, first skin, Quel'Dorei version") ]),
              PARTIE("",[
                CAROUSEL([["images/woth-proto-temple.webp","The mission's temple, from blockout to final UI"],["images/woth-proto-gameplay.jpg","Pass 2, gameplay prototype: the base in simple volumes"],["images/woth-proto-fontaine.jpg","Pass 4, environment dressing: the fountain"],["images/woth-proto-camp-naga.jpg","Pass 5, level design: the Naga camp to raze"],["images/woth-proto-ui-final.jpg","The final UI, with the hero Lyraelle selected"],["images/woth-proto-unity-heros.jpg","Lyraelle in Unity: her stats are set in the inspector"],["images/woth-proto-unity-batiment.jpg","The town hall and its components: health, selection, production"],["images/woth-proto-unity-script.jpg","The prototype's scene and the hero script"]])
              ])
            ]),
            DEPLIE("See the prototype credits","Hide the prototype credits",[
              PARTIE("",[
                TABLEAU("Prototype credits",["Item","Source","Authors"],[
                  "Design",
                  ["Game design, level design, narrative, production and direction","Wrath of the Highborns","Thibault Merle"],
                  "Technical base",
                  ["RTS systems: units and production","Unit System, Unity Asset Store","TRavljen (Tomaž Ravljen)"],
                  "3D models from the Hive Workshop community",
                  ["Hero Lyraelle","High Elf Mage and High Elf Sorceress","Ardenaso, Dagren, VictorZ"],
                  ["Hero Nerhyssa","Mermaid Sylvanas","vindorei, Missing Shadowsong"],
                  ["High Elf buildings","High Elf Buildings","bakr, Manastorm"],
                  ["High Elf units","High Elves V3.0","Wa666r and the authors credited by the map"],
                  ["Naga units","Naga Whaler, Hero Seawitch Deepsea, Direfury's Murlocs","Direfury, Hive Workshop"],
                  ["Naga buildings","CaptainHec's Building Pack","CaptainHec"],
                  ["Gold mines","Gold Mine and Derivatives","Ujimasa Hojo"],
                  "Images, UI and sound",
                  ["Naga portraits and Sun Orb icon","Warcraft III: Reforged","Blizzard Entertainment"],
                  ["Icons, race UI, cursor and Quel'Dorei theme","Age of Warcraft","Age of Warcraft Team"],
                  ["Highborn UI","Made for the project","Wrath of the Highborns"],
                  ["Cinzel font","SIL Open Font License","Natanael Gama"],
                  ["Loading screen map","Quel'Thalas map, Warcraft III","Blizzard Entertainment"],
                  ["Ashenvale music","Warcraft III","Blizzard Entertainment"],
                  ["The Fall of Gondolin music","The Fall of Gondolin","Valar Veil"],
                  ["UI and combat sounds","Provisional effects made for the project","Wrath of the Highborns"],
                  "AI assistance",
                  ["Implementation tools, code and project checks","Claude","Anthropic"]
                ], true),
                T("Warcraft is a trademark of Blizzard Entertainment. Wrath of the Highborns is a non-commercial student project.")
              ])
            ])
          ]),
          BANDE("VIII","What I take away",[
            LIGNE([
              T("This work taught me to **tie a design decision to its cost**. A new unit involves seven disciplines, while a unit taken from the campaign only needs importing, stat tuning and testing. That link is what I want to work on in a studio, as an Associate Producer.")
            ])
          ])
        ] }),
    P({ date:"October 2026", survol:{ items:["Producer","AA action-RPG · 15 people","Simulation","Jira · JQL"] }, cat:"Production management", title:"Jira and Agile Project: A Studio Simulation", 
        desc:"The production of a fictional AA action-RPG, structured on my own in Jira, from the boards to the risk register.",
        carte:"A fictional studio run in Jira with Scrum: sprints, bugs, risks and automations.",
        infos:{ "Role":"Producer (simulation, run solo)", "Project":"Fictional AA action-RPG · 15 people + 4 vendors", "Tools":"Jira · JQL", "Period":"October 2026", "Workload":"About 20 hours", "Training":"Agile with Atlassian Jira · Atlassian, via Coursera" },
        cle:["Organising the production of an AA action-RPG with 15 people and four vendors in Jira, on a free plan limited to 10 users","Producer of a fictional studio, playing every role alone, alongside the Agile with Atlassian Jira certification","Committing the squads cautiously (21 and 13 points) after spotting two bottlenecks, and opening the risk register on those findings","One simulated sprint per squad: eleven bugs resolved, seven risks tracked and a data check at zero"],
        apercu:"To learn Jira on a realistic case, alongside the Agile with Atlassian Jira certification, I set up on my own the fictional production of an **AA action-RPG** with 15 people and four vendors, modelled on Kena: Bridge of Spirits. I spotted two bottlenecks, committed the squads cautiously (21 and 13 points) and opened a risk register on those findings. One simulated sprint per squad then served as the test: eleven bugs resolved and seven risks tracked.",
        contenu:[
          BANDE("I","The project framework",[
            LIGNE([
              T("My fictional game follows what Ember Lab has made public about Kena: three years of production, 15 people, and vendors for QA, part of the art and the music."),
              T("I ran this project alongside the Agile with Atlassian Jira course (Coursera), whose certificate I earned on 14 October 2026."),
              LIEN("Verify the certificate","https://coursera.org/verify/EQE4DN5JX2XG")
            ],[ FICHE("The constraints",["A 15-person team, on a free plan limited to 10 users","Jira cannot backdate a work item: the simulation runs in real time","Work done alone, playing every role"]) ])
          ]),
          BANDE("II","Organising the studio and its vendors",[
            LIGNE([
              T("I split the team into two squads of six, Gameplay and World, plus a Cross-team group. Vendors have their own squad, External, and an internal lead who approves their deliveries.")
            ],[ SCHEMA("squads","The team: two squads of six, a cross-team group and four vendors") ]),
            LIGNE([
              T("I **filed every ticket along four axes**: component, squad, version and label. Every view of the project then becomes a simple query.")
            ],[ IMG("images/jira-ticket.png","A Vertical Slice Story, filed along the four axes") ]),
            LIGNE([
              T("In Jira, a board is just a view on a filter. I made **one per audience**: a Scrum board per squad, a Kanban for QA, one for vendors and a Production board for the whole project. A filter library answers the Monday-morning questions: where the sprint stands, what is blocked, whether the scope has moved.")
            ],[ CAROUSEL([["images/jira-board-production.png","Production: the overview, with no sprint"],["images/jira-board-gameplay.png","Gameplay: the squad's sprint, grouped by Epic"],["images/jira-board-world.png","World: the squad's sprint, grouped by Epic"],["images/jira-board-vendors.png","Vendors: the deliveries expected from each vendor"],["images/jira-filtres.png","The Vertical Slice scope filter and the saved filters"]]) ]),
            LIGNE([
              T("Every step back for a Story is a named transition that I can count.")
            ],[ IMG("images/jira-workflow-dev.png","The Story and Task workflow") ])
          ]),
          BANDE("III","Preparing the Vertical Slice",[
            LIGNE([
              T("Breaking down the Vertical Slice revealed two bottlenecks, the gameplay animator and the sound designer, and a critical path running through the vendors. So I committed the squads cautiously (21 points for Gameplay, 13 for World), and these findings opened the risk register."),
              T("Each sprint starts from a goal that can be checked in a demo. I wrote a Definition of Ready to enter a sprint and a Definition of Done to leave it.")
            ],[ CHIFFRES([["23","Stories in the Vertical Slice"],["126","Estimated points"],["13 and 15","Stories for the animator and the sound designer"],["3","Vendor deliveries blocking Stories"]]) ])
          ]),
          BANDE("IV","The bug pipeline",[
            LIGNE([
              T("I reworked the bug ticket for its two readers, QA and the producer, drawing on Harún H. Ali's *The Pocket Mentor for Video Game Testing*."),
              T("Severity says how broken the game is, priority says in which order to fix it. A serious but rare bug remains the producer's call.")
            ],[ IMG("images/jira-ticket-bug.png","A blocker bug reproduced 8 times out of 10, fixed and closed") ]),
            LIGNE([
              T("I automated the likelihood calculation from the reproduction rate, so it no longer depends on the tester.")
            ],[ IMG("images/jira-auto-repro.png","The rule that calculates the likelihood") ]),
            LIGNE([
              T("On the QA board, I set a work-in-progress limit for each column. When it overflows, the team finishes bugs before opening new ones.")
            ],[ CAROUSEL([["images/jira-board-qa.png","The QA-Bugs board, blockers at the top"],["images/jira-colonnes-qa.png","The columns and their work-in-progress limits"]]) ]),
            LIGNE([
              T("**A bug is never closed without a resolution**, which also makes reopenings countable.")
            ],[ SCHEMA("bugflow","The path of a bug, its ways back and its resolutions") ])
          ]),
          BANDE("V","Automating repetitive tasks",[
            LIGNE([
              T("Every automation follows the same logic: an event, a condition, an action. Without the condition, the rule that starts a Story would restart it with every subtask.")
            ],[ SCHEMA("autoflow","Five rules of the space, read with the same logic") ])
          ]),
          BANDE("VI","Anticipating with a risk register",[
            LIGNE([
              T("I added a **Risk ticket type**, with a likelihood, an impact, a warning sign, a mitigation and a fallback plan."),
              T("Risk R4, scope creep, scores 12. Every addition must be offset by a removal, and the scope freezes two sprints before the milestone."),
            ],[ CAROUSEL([["images/jira-risque-r4.png","Risk R4, scope creep"],["images/jira-risques-liste.png","The seven risks and their status: five being mitigated, two monitored"],["images/jira-risques-matrice.png","The probability × impact matrix"]]) ]),
            LIGNE([
              T("An automation calculates the score, and the resolution says what happened: mitigated, occurred or obsolete.")
            ],[ SCHEMA("riskflow","The path of a risk, its resolutions and how its score is calculated") ])
          ]),
          BANDE("VII","Testing the tool with a simulated sprint",[
            LIGNE([
              T("To test the tool, I simulated a first sprint per squad, compressed to one week, with eleven bugs including a blocker, a duplicate and a reopening. The **producer dashboard** tracks the sprint, build quality and risks; a control filter lists incomplete tickets, so the figures stay reliable.")
            ],[ CAROUSEL([["images/jira-dashboard.png","The dashboard during the sprint"],["images/jira-dashboard-fin.png","The dashboard after the first sprint: control filter at zero, eleven bugs resolved"]]) ])
          ]),
          BANDE("VIII","What I take away",[
            LIGNE([
              T("I learned to **think of Jira as a database**: once tickets are well filed, a team or a milestone is just a query."),
              T("On a real project, I would open the risk register at kick-off, and simulate two full weeks in real time.")
            ])
          ])
        ] }),
    P({ date:"March 2026", survol:{ items:["Producer","AA game · 42 people","48-month production","Excel · Coda · ClickUp"] }, cat:"Production management", title:"Wyrdfall", desc:"Production plan for a 48-month AA game: team, budget, schedule, sales estimate and break-even point.", carte:"The team, budget and break-even point of a fictional 48-month AA game.", 
        infos:{ "Role":"Producer", "Context":"Production management · Game Sup", "Date":"March 2026", "Project":"AA · 42 people at peak", "Tools":"Excel · Coda · ClickUp", "Workload":"20 hours out of 90 (whole assignment)", "Deliverables":"Team · Planning · Budget · Market Analysis" },
        apercu:"For this exercise, I was the producer of Wyrdfall, a fictional AA game, from building the team to the break-even point. It all sits in an Excel file that updates in one click: **a €9M budget over 48 months**, break-even at around 451,000 sales and two ROI scenarios.",
        contenu:[
          BANDE("I","The brief and my role",[
            LIGNE([
              T("I had to deliver a production management document in four parts: the team to build, the macro and micro plan in Coda and ClickUp, the budget in Excel and a sales estimate."),
              T("I chose an AA project comparable to GreedFall, with 42 people at peak production.")
            ],[ FICHE("Production management · shown here · 20 h",["Team plan","Macro plan and micro plan (Coda, ClickUp)","Development budget (Excel)","Sales estimate (Market Analysis)"]), FICHE("Other deliverables · 70 h",["High Concept document","Prototype"]) ])
          ]),
          BANDE("II","A clear, adjustable production file",[
            LIGNE([
              T("I wanted an Excel file that stayed readable and adaptable. **The budget recalculates in one click** when a member joins the studio, gains seniority or receives new software.")
            ],[ CAROUSEL([[EX1.nav,"Home page of the production file: buttons and navigation through colour-coded tabs"],[EX1.budget,"Budget overview: team, duration and budget by department"]]) ]),
            LIGNE([
              T("Wyrdfall has 36 months of production and 12 of live service, with 42 people, 25 of them on the live phase. The budget comes to €9,033,682, 78% of it salaries."),
              T("I built the team by production area, drawing on Sandfall Interactive's team for Clair Obscur: Expedition 33. After release, headcount drops to 25 to simulate other projects at the studio and a small team dedicated to the expansion.")
            ],[ CHIFFRES([["€9,033,682","Total Budget"],["42","People on the team"],["48 months","36 production · 12 live"],["78%","Share of salaries"]]) ])
          ]),
          BANDE("III","The Market Analysis and the break-even point",[
            LIGNE([
              T("To estimate Steam sales, I first **analysed competing games** released between 2014 and 2025, to draw usable averages. Today I would narrow this period to five years.")
            ],[ IMG(EX1.market,"Competitor analysis: sales, estimated revenue and averages") ]),
            LIGNE([
              T("From them I built two scenarios, one optimistic and one conservative, each in three risk levels.")
            ],[ CAROUSEL([[EX1.roiCons,"ROI estimate, conservative scenario: 250,000 followers, in high, average and low cases"],[EX1.roiOpti,"ROI estimate, optimistic scenario: average sales from the Market Analysis, in high, average and low cases"]]) ]),
            LIGNE([
              T("From a €49.99 price, I first deducted refunds (11% in the average case). I then deducted 55% in one go for Steam's share, taxes and the Unreal Engine royalty, a deliberately cautious rate. A sale therefore brings in about €20: the budget is covered at around **451,000 sales**."),
              T("In the average conservative scenario, I estimate 482,000 sales, just above break-even, for an ROI of about +6.8%. Everything depends on the wishlist-to-sales conversion rate. For 250,000 followers, I estimated 2.41 million wishlists, then applied average rates: 20% in the average case, 26% at best, 4.8% at worst. The estimate excludes other platforms and the DLC."),
            ],[ TABLEAU("Net profit and ROI by scenario · Total budget: €9,033,682",["Scenario","Estimated sales","Net profit (ROI)"],["Conservative: 250,000 followers", ["High", "626,600", "+ €4,639,128 (+ 51.4%)"], ["Average", "482,000", "+ €616,438 (+ 6.8%)"], ["Low", "115,680", "− €6,873,790 (− 76.1%)"], "Optimistic: average sales from the Market Analysis", ["High", "959,400", "+ €11,901,031 (+ 131.7%)"], ["Average", "738,000", "+ €5,741,809 (+ 63.6%)"], ["Low", "177,120", "− €5,726,628 (− 63.4%)"]]) ])
          ]),
          BANDE("IV","Planning a four-year project",[
            LIGNE([
              T("Finally, I had to plan **four years of project**, up to the DLC release, whereas our workshops last three weeks."),
              T("I placed the Epics and Stories across the whole production, taking features, levels and QA into account.")
            ],[ IMG(EX1.epic,"Macro plan: the production's Epics") ]),
            LIGNE([
              T("I added a detailed preproduction sprint to prepare the Vertical Slice."),
              T("I had to leave the logic of our very constrained sprints and reason about the needs that move the project from one sprint to the next.")
            ],[ IMG(EX1.sprint,"Pre-production sprint: tasks, priorities and story points") ])
          ]),
          BANDE("V","What I take away",[
            LIGNE([
              T("The project is profitable in four cases out of six, but its margin is thin: in the average conservative scenario, it rests on about 31,000 sales, and the two low cases lose between 63% and 76% of the budget. Before launching full production, I would therefore check wishlist conversion on a playable demo, then adjust the team size to the result."),
              T("Looking back, **I underestimated the QA team's workload**, and the Sound Design team is undersized too."),
              T("I would also study the funding available to a studio of this size: public grants, bank loans or crowdfunding.")
            ])
          ])
        ] }),
    P({ date:"April 2025", survol:{ items:["Author of the GDD","Turn-based RPG","90 hours","67 pages"] }, cat:"Game Design and Narrative Design", title:"Castalie's Tears", 
        desc:"The Game Design Document for a mythology-inspired turn-based RPG, from the core loop to a Narrative Design level.", carte:"The Game Design Document for a turn-based mythological RPG: core loop, systems and their embodiment in the story.",
        infos:{ "Role":"Author of the GDD", "Context":"Game Design · Game Sup", "Date":"April 2025", "Workload":"90 hours", "Deliverable":"Game Design Document · 67 pages" },
        apercu:"For this Game Design exercise, I had to design a game around a mythical creature from an assigned country, Greece. I wrote the GDD for Castalie's Tears, a turn-based RPG, from the concept to a complete level, making sure **every mechanic makes sense in the story**.",
        contenu:[
          BANDE("I","The idea and the concept",[
            LIGNE([
              T("I chose the naiads, water deities. The player is Castalie, guardian of the fountain of Delphi, who travels across Greece to save deities and fight Typhon's armies, joined by those she meets."),
              T("It is a single-player premium RPG for PC and Switch: **Dragon Quest XI meets Dragon Age: Inquisition**, in a world close to Immortals Fenyx Rising. A calm game that rewards thinking more than reflexes.")
            ],[ CAROUSEL([[CT.pitch,"The core statement: Castalie against Typhon"],[CT.one,"The one-liner and its three references"],[CT.info,"The project information sheet"]]) ])
          ]),
          BANDE("II","Intentions, pillars and core loop",[
            LIGNE([
              T("I started from values such as courage and cooperation, and themes such as survivor's guilt. These intentions became three gameplay pillars: fighting Typhon's tides, exploring a desolate world and growing your Source."),
              T("I also listed what the game will not contain, to keep the scope under control: multiplayer, grid combat, a skill tree, mini-games.")
            ],[ CAROUSEL([[CT.pillars,"The three gameplay pillars"],[CT.notdo,"What the game is not"]]) ]),
            LIGNE([
              T("The player manages their base, explores, fights, gathers, then crafts or trades. I labelled each step by its role in the game's economy, to check that the loop feeds itself as much as it consumes."),
              T("The game targets adults who play in short sessions, Achievers first and Explorers second in Bartle's taxonomy, looking for depth and choices.")
            ],[ IMG(CT.loop,"The core loop of Castalie's Tears") ])
          ]),
          BANDE("III","From mechanics to story",[
            LIGNE([
              T("Typhon defeated the gods and scattered their powers, the Divine Graces. Managing your base means protecting a sacred fountain, and every new skill is a power inherited from a fallen god."),
              T("The loot has a meaning too. Typhon's beasts devour fragments of Grace, so what the player picks up is also what the enemy craves.")
            ],[ CAROUSEL([[CT.realm,"The Realm of Light before the Fall"],[CT.typhon,"Typhon"],[CT.sealed,"A Sealed Temple"]]) ]),
            LIGNE([
              TABLEAU("One mechanic, one embodiment",["Mechanic","Narrative embodiment"],[["The Source (base management)","The sacred fountain of Delphi, which shelters refugees"],["Divine Grace (skills, crafting)","The powers of the fallen gods, scattered by Typhon"],["Companions (recruitment)","Minor deities, heroes and refugees to rescue"],["Sealed Temples (dungeons, bosses)","The ruins where the great gods are held"],["Progression","Castalie regaining confidence, from fragile Naiad to leader"]],true)
            ])
          ]),
          BANDE("IV","Castalie and the Temple of Apollo level",[
            LIGNE([
              T("Castalie lacks confidence and distrusts her powers. Over the adventure, she becomes a fighter and a leader."),
              T("The first level, the ruins of the Temple of Apollo, her mentor, is designed as **a path through memory**. Mosaics tell the past, and the intensity rises in steps up to the boss, where Castalie used to talk with Apollo.")
            ],[ IMG(CT.castalie,"Castalie, the Naiad of the Delphi spring","sm") ]),
            LIGNE([
              CAROUSEL([[CT.moodboard,"Level moodboard"],[CT.ld,"Level layout"],[CT.mol,"Molecular diagram: rooms and their links"],[CT.pacing,"Level intensity curve"]])
            ])
          ]),
          BANDE("V","What I take away",[
            LIGNE([
              T("A GDD has to connect intentions to mechanics, and mechanics to what the player feels. I tried to make that link readable, from pillar to level."),
              T("As a producer, this work helps me understand what we ask of design teams, estimate the scope and find the heart of a project when choices have to be made.")
            ])
          ])
        ] }),
    P({ date:"January 2025", survol:{ items:["Author of the study","Market analysis","Source cross-checking","30 slides"] }, cat:"Market analysis", title:"The African Video Game Market: The Case of Nigeria", 
        desc:"A study of the African video game market through Nigeria, where mobile and local audiences shape a model of its own, still held back by infrastructure.", carte:"A market driven by mobile and local audiences, still held back by infrastructure.",
        infos:{ "Role":"Author of the study", "Context":"Video game culture · Game Sup", "Date":"January 2025 · sources checked in October 2026", "Deliverable":"PowerPoint presentation · 30 slides" },
        apercu:"For this video game culture exercise, I studied a market I did not know, African video games, through Nigeria and by cross-checking my sources. I found a mostly mobile, local model, held back by infrastructure. My conclusion was that, in this market, budget, schedule, platform and payment method **are decided together**.",
        contenu:[
          BANDE("I","Research question and approach",[
            LIGNE([
              T("The market is still dominated by the West, Japan and China. My question: **can we speak of an African model**, and how does it break away from the Western one? As a producer, I read it through its constraints: network, electricity, purchasing power, access to payment.")
            ],[ CITATION("“The rise of the video game industry in Africa is attracting investors' attention, with significant annual growth.”","Nathan Bonnet, Afrikactus, 15 May 2024") ])
          ]),
          BANDE("II","A young, mobile market driven by demographics",[
            LIGNE([
              T("According to Mordor Intelligence, the African market is expected to grow from $2.14bn in 2024 to $3.72bn in 2029, or 11.6% a year against 9.3% worldwide. Newzoo puts it at $1.8bn on a different scope: I do not mix the two series.")
            ],[ SCHEMA("marche","The African video game market, 2024-2029 (Mordor Intelligence), compared with the world market") ]),
            LIGNE([
              T("This market runs on **mobile**, which accounted for about 90% of revenue in 2022. The number of players ranges from 349 to over 600 million depending on the source, as they do not measure the same thing.")
            ],[ CHIFFRES([["200 M","mobile players (2022)"],["90%","of revenue from smartphones"],["> 60%","under 25"],["2.5 bn","inhabitants expected in 2050"]]) ])
          ]),
          BANDE("III","Nigeria: mobile, local studios",[
            LIGNE([
              T("In Nigeria, the industry revolves around a few mobile studios founded around 2012, including Maliyo Games and ChopUp, which in 2016 released a new game every six weeks with four employees.")
            ]),
            LIGNE([
              T("More than half of Nigerian adults have no bank account. ChopUp works around this with mobile operators: a small weekly subscription charged to the phone bill. The result: 100,000 downloads in a few months.")
            ],[ IMG(NG.jagun,"Jagun: Clash of Kingdoms, ChopUp, 2015"), IMG(NG.chicken,"Chicken Escape, ChopUp, 2015") ]),
            LIGNE([
              T("These studios target the local audience: Lagos traffic jams in Okada Ride (Maliyo, 2012), history and myths in Iwaju: Rising Chef (Maliyo, 2024). With few suitable degrees, they also handle training, as Maliyo does with a free online course.")
            ],[ IMG(NG.okada,"Okada Ride, Maliyo Games, 2012"), IMG(NG.iwaju,"Iwaju: Rising Chef, Maliyo Games, 2024"), IMG(NG.aurion,"Aurion: Legacy of the Kori-Odan, Kiro'o Games, 2016") ])
          ]),
          BANDE("IV","Esports and obstacles to growth",[
            LIGNE([
              T("Young people also drive esports. PwC's figures for Nigeria vary from one edition to the next, and the first one ($111M in 2022, $472M in 2027) contradicts the growth rate given in the same article. I keep a trend: double-digit growth driven by smartphones.")
            ],[ TABLEAU("Video games and esports in Nigeria according to PwC, by edition",["Source","Period","Revenue"],[["Agence Ecofin, Nov. 2023","2022 → 2027","$111 → 472 m (advertising)"],["Nairametrics, Feb. 2025","2023 → 2024","$192 → 217 m"],["Nairametrics, Feb. 2025","2023 → 2028","$192 → 322 m (+10.9% a year)"]],true) ]),
            LIGNE([
              T("I identified five obstacles, from the most material to the most structural."),
              TABLEAU("Obstacles to the sector's development",["Obstacle","Finding"],[["Internet","Fragile network, dependent on a few submarine cables (BBC News)."],["Electricity","12 national grid collapses in 2024; 82% of African developers rate an uninterrupted power supply as critical (Maliyo Games)."],["Purchasing power","Few powerful devices: free games, for casual players."],["Training","Few or no long-form video game courses."],["Funding","Revenue often tied to foreign donors, who would steer some games towards messages seen as “well-meaning”, according to observers quoted by Courrier International. An opinion I could not cross-check."]],true)
            ])
          ]),
          BANDE("V","What I take away",[
            LIGNE([
              T("On the production side, I take away that **a market is read first through its constraints**: ChopUp chose its platform, payment method and pace around them. I also learned to tell an established figure from a projection before building a plan on it.")
            ])
          ]),
          BANDE("VI","Sources",[ LIGNE([ SOURCES([["Agence Ecofin · Nigéria en 2027, les jeux vidéo généreront plus de revenus publicitaires que le streaming (PwC)", "https://www.agenceecofin.com/communication/1311-113619-nigeria-en-2027-les-jeux-video-genereront-plus-de-revenus-publicitaires-que-le-streaming-l-affichage-exterieur-et-la-presse-ecrite-pwc"], ["Afrik.com · Le gaming en Afrique, une révolution silencieuse", "https://www.afrik.com/le-gaming-en-afrique-une-revolution-silencieuse"], ["Jeune Afrique · L'Afrique, nouvel eldorado des jeux vidéo", "https://www.jeuneafrique.com/1526043/culture/lafrique-nouvel-eldorado-des-jeux-video/"], ["Sigma · Gaming in Nigeria is on the rise", "https://sigma.world/fr/news/gaming-in-nigeria-is-on-the-rise/"], ["Agence Ecofin · Le marché africain des jeux vidéo devrait croître de 11,62 % par an d'ici 2029", "https://www.agenceecofin.com/innovation/0810-122265-le-marche-africain-des-jeux-video-devrait-croitre-de-11-62-par-an-d-ici-2029-rapport"], ["Jeune Afrique · Le Nigeria part à la conquête du marché africain des jeux vidéo", "https://www.jeuneafrique.com/depeches/20777/politique/le-nigeria-part-a-la-conquete-du-marche-africain-des-jeux-video/"], ["Jeune Afrique · Les recettes du succès de ChopUp", "https://www.jeuneafrique.com/315910/economie-entreprises/reussite-les-recettes-du-succes-de-chopup-le-studio-de-jeux-videos-100-nigerian/"], ["Toonmed (blog) · Reportage : les recettes du succès de ChopUp", "https://toonmed.blogspot.com/2016/04/reportage-les-recettes-du-succes-de.html"], ["Agence Ecofin · Le Nigeria et l'Égypte, pays où la moitié des adultes sont non bancarisés", "https://www.agenceecofin.com/finance/0407-99376-le-nigeria-et-l-egypte-font-partie-des-7-pays-au-monde-dans-lesquels-la-moitie-des-adultes-sont-non-bancarises-rapport"], ["Banque de France · Afrique subsaharienne, la fracture financière entre hommes et femmes", "https://www.banque-france.fr/fr/publications-et-statistiques/publications/afrique-subsaharienne-la-fracture-financiere-entre-hommes-et-femmes"], ["Sport News Africa · Vers la naissance de la Confédération africaine du sport en ligne", "https://sportnewsafrica.com/articles/e-sport-vers-la-naissance-de-la-confederation-africaine-du-sport-en-ligne"], ["Mordor Intelligence · Marché mondial du jeu vidéo", "https://www.mordorintelligence.com/fr/industry-reports/global-gaming-market"], ["Courrier International · Comment le jeu vidéo se développe en Afrique", "https://www.courrierinternational.com/article/tendance-comment-le-jeu-video-se-developpe-en-afrique"], ["Africavox · L'Afrique, nouveau berceau de l'e-sport", "https://africavox.easybroadcast.fr/articles/l-afrique-nouveau-berceau-du-e-sports"], ["Afrikactus · L'essor du gaming africain sur la scène mondiale", "https://afrikactus.com/essor-du-gaming-africain-sur-la-scene-mondiale/"], ["ADF Magazine · Des start-ups nigérianes pénètrent le marché des jeux vidéo", "https://adf-magazine.com/fr/2014/10/des-start-ups-nigerianes-penetrent-le-marche-des-jeux-video/"], ["Smart Africa · Alliance home page", "https://smartafrica.org/fr/page-daccueil/"], ["AfriGamers · About", "https://web.archive.org/web/20250908002758/https://afrigamers.com/a-propos-afrigamers/"], ["Tribune Online · 12 times national grid collapsed in 2024", "https://tribuneonlineng.com/updated-12-times-national-grid-collapsed-in-2024/"], ["Nairametrics · PwC lists 10 fastest-growing entertainment and media sectors in Nigeria 2024-2028", "https://nairametrics.com/2025/02/09/pwc-lists-10-fastest-growing-entertainment-and-media-sectors-in-nigeria-2024-2028/"],["World Economic Forum · How will Africa's youth population drive global growth?", "https://www.weforum.org/stories/youth/africa-youth-global-growth-digital-economy/"],["UN · Youth population trends (fact sheet)", "https://www.un.org/esa/socdev/documents/youth/fact-sheets/YouthPOP.pdf"],["Afrik.com · L'Afrique, avenir du gaming mondial ?", "https://www.afrik.com/l-afrique-avenir-du-gaming-mondial"],["Le360 · À Kigali, l'Afrique se cherche un modèle économique pour l'e-sport", "https://afrique.le360.ma/sports/des-millions-de-gamers-a-la-manette-a-kigali-lafrique-se-cherche-un-modele-economique-pour-le-sport_OLMQPD7RONHW3MNIOV3TPTZBWI/"],["AFJV · Abena Tournaments", "https://afjv.com/news/11374_abena-tournaments-tournoi-feminin-afrocaribeen-tekken8.htm"],["Linda Ikeji · Mobo Game Jam (Edu360 et Kucheza Gaming)", "https://www.lindaikejisblog.com/2020/12/mobo-game-jam-edu360-kucheza-drive-social-impact-through-gaming.html"],["Maliyo Games · Programmes de formation", "https://web.archive.org/web/20241107164937/https://www.maliyo.com/programme/"],["Stuff South Africa · GameOn with HP, hackathon", "https://stuff.co.za/2024/10/11/get-your-gameon-with-hps-new-hackathon/"],["HP Gaming Garage", "https://web.archive.org/web/20260814124601/https://hpgaminggarage.com/"],["Game Camp Cities · La CASE signe avec HP", "https://www.gamecampcities.pro/post/la-conf%C3%A9d%C3%A9ration-esport-africaine-signe-son-premier-partenaire-strat%C3%A9gique-continental-le-groupe-h?lang=fr"],["Pulse Nigeria · TCN restores power in Kaduna, Kano, Bauchi and Gombe", "https://www.pulse.ng/articles/news/local/tcn-restores-power-in-kaduna-kano-bauchi-and-gombe-after-prolonged-blackout-2024111910462282759"],["Carry1st · Africa's gaming market reaches $1.8bn in 2024 (with Newzoo)", "https://carry1st.com/press/africas-gaming-market-reaches-1-8bn-sixfold-growth-vs-row-driven-by-32mn-new-gamers-in-2024"],["Peoples Gazette · 210 millions d'abonnés mobiles actifs (NCC, 2022)", "https://gazettengr.com/nigerias-mobile-subscribers-hit-210-million-in-august-ncc/"],["Techpoint · Jagun: Clash of Kingdoms (2015)", "https://techpoint.africa/general/jagun-clash-of-kingdoms-chopup/"],["TechCabal · Pledge 51, the company behind ChopUp", "https://techcabal.com/2014/08/29/tayo-oviosu-and-others-invest-in-chopup/"],["Games Industry Africa · Olivier Madiba et Kiro'o Games", "https://gamesindustryafrica.com/2019/09/16/profile-olivier-madiba"],["GameDev Reports · rapport de Maliyo Games sur l'industrie africaine", "https://gamedevreports.substack.com/p/maliyo-games-the-state-of-the-african"]]) ]) ])
        ] })
  ]
};
/* Identifiants créés automatiquement à partir des titres */
Object.entries(PROJECTS_FR).forEach(([key,list])=>{const seen={};list.forEach(p=>{
  let b=p.id||p.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"projet";
  seen[b]=(seen[b]||0)+1;p.id=seen[b]>1?b+"-"+seen[b]:b;p.key=key;});});
/* Version anglaise : mêmes projets dans le même ordre ; images, bandeau et réglages d'affichage viennent de la version française */
const COMMUNS = ["img","bandeau","video","large","nocover","wip","etiq"];
Object.entries(PROJECTS_EN).forEach(([key,list])=>list.forEach((p,i)=>{const fr=PROJECTS_FR[key][i];p.id=fr.id;p.key=key;COMMUNS.forEach(c=>{if(c in fr)p[c]=fr[c];});}));
let PROJECTS = PROJECTS_FR;

const SECTIONS_FR = [
  {key:"pro",  label:"Projets professionnels", route:"#/pro",  intro:"Les productions que j'ai menées comme producer à Game Sup : workshops et projets de fin d'année."},
  {key:"perso",label:"Projets personnels",     route:"#/perso",intro:"Les projets que j'ai menés seul : des exercices de production et de game design à Game Sup, et une autoformation à Jira."}
];
const SECTIONS_EN = [
  {key:"pro",  label:"Professional Projects", route:"#/pro",  intro:"The productions I led as a producer at Game Sup: workshops and end-of-year projects."},
  {key:"perso",label:"Personal Projects",     route:"#/perso",intro:"Projects I led on my own: production and game design exercises at Game Sup, and self-training in Jira."}
];
let SECTIONS = SECTIONS_FR;

/* Votre CV (page Infos) :
   image : visuel du CV affiché sur la page (fichier PNG ou JPG, ex. cv/cv-apercu.jpg)
   pdf   : fichier proposé au téléchargement (ex. cv/MERLE_Thibault_CV_PROD.pdf : remplacez ce fichier pour mettre le CV à jour). Vide = le bouton imprime le visuel, ce qui permet de l'enregistrer en PDF. */
/* ===================================================================
   PAGE INFOS : compétences, outils, puis langues, diplômes et loisirs.
   Outils : écrivez "Nom" ou "Nom|images/logo.png" pour afficher un logo.
   Chaque bloc : catégorie, liste (icône facultative, voir ICONES dans app.js).
   Loisirs : des blocs dans loisirs, ou une phrase dans loisirsTexte.
   =================================================================== */
/* Compétences de la page Infos : ["compétence","clé"] ajoute un lien vers la page qui la prouve */
const PREUVES = {
  jira:["#/perso/projet-jira-et-agile-un-studio-en-mise-en-situation-octobre-2026","Jira"],
  rogue:["#/pro/workshop-rogue-lite-fevrier-2026","Rogue-lite"],
  fusion:["#/pro/workshop-fusion-novembre-2025","Fusion"],
  fda:["#/pro/projets-de-fin-d-annee-quatre-jeux-en-parallele-mai-juin-2026","Fin d'année","End of year"],
  woth:["#/perso/wrath-of-the-highborns","Wrath of the Highborns"],
  wyrdfall:["#/perso/wyrdfall","Wyrdfall"],
  castalie:["#/perso/castalie-s-tears","Castalie's Tears"],
  nigeria:["#/perso/le-marche-africain-du-jeu-video-le-cas-du-nigeria","Nigéria","Nigeria"]
};
const INFOS_FR = {
  titre: "De l'anthropologie à la production de jeux vidéo",   // grand titre de la page Infos
  intro: "Après un master d'anthropologie religieuse à l'École Pratique des Hautes Études, j'ai cherché un métier au contact des gens, où l'on avance en équipe. Je l'ai trouvé dans la production de jeux vidéo, que j'étudie à Game Sup depuis 2023. De la recherche, je garde le goût des sources et de l'écrit.",
  competencesTitre: "Compétences",
  competences: [
    { titre:"Production", items:[["Agile et Scrum","jira"],["Planning : milestones et sprints","woth"],["Suivi de production : backlog et dashboard","fusion"],["Scope et cuts","rogue"]] },
    { titre:"Budget et risques", items:[["Budget et prévisions","woth"],["Risk Register et contingency","woth"],["Break-even et ROI","wyrdfall"],["Analyse de marché","nigeria"]] },
    { titre:"Équipes et Game Design", items:[["Coordination de plusieurs équipes","fda"],["Communication adaptée à chaque interlocuteur","rogue"],["Game Design Document et gameplay loop","castalie"]] }
  ],
  outilsTitre: "Outils",
  outilsIntro: "Les outils que j'utilise pour planifier, suivre et faire circuler l'information.",
  outils: [
    { icone:"planning", titre:"Planification et suivi", items:["Jira","Excel","Coda","ClickUp","Miro"] },
    { icone:"equipe", titre:"Documentation et communication", items:["PowerPoint","OneDrive","Discord"] },
    { icone:"outils", titre:"Moteurs utilisés par mes équipes", items:["Unreal Engine|images/unreal-engine.png","Unity|images/unity.svg"] }
  ],
  autresTitre: "Langues, diplômes et certifications",
  autres: [
    { titre:"Langues", items:["Français : langue maternelle","Anglais : courant","Espagnol : notions","Grec moderne : en apprentissage"] },
    { titre:"Diplômes et certifications", items:["Certification Conception et Game Design, Game Sup (2023‑2027, en cours)","Certificat Agile with Atlassian Jira, Atlassian via Coursera (2026)","Master d'anthropologie religieuse de la Méditerranée antique, École Pratique des Hautes Études (2018‑2020)"] }
  ],
  loisirsTitre: "Loisirs",
  loisirs: [
    { icone:"loisirs", titre:"Jeu de rôle sur table", items:["Maître du jeu depuis 5 ans","Campagnes et univers homebrew","D&D 5e, MythCraft"] },
    { icone:"strategie", titre:"Jeux de stratégie", items:["4X","RTS","Wargames"] },
    { icone:"lecture", titre:"Lecture", items:["Tolkien","Fantasy épique","LitRPG"] },
    { icone:"ecriture", titre:"Écriture créative", items:["Romans","Poésie"] }
  ]
};
const INFOS_EN = {
  titre: "From anthropology to video game production",
  intro: "After a master's degree in religious anthropology at the École Pratique des Hautes Études, I looked for a job where I would work with people and move forward as a team. I found it in video game production, which I have been studying at Game Sup since 2023. From research, I have kept a taste for sources and writing.",
  competencesTitre: "Skills",
  competences: [
    { titre:"Production", items:[["Agile and Scrum","jira"],["Planning: milestones and sprints","woth"],["Production tracking: backlog and dashboard","fusion"],["Scope and cuts","rogue"]] },
    { titre:"Budget and risk", items:[["Budgeting and forecasting","woth"],["Risk Register and contingency","woth"],["Break-even and ROI","wyrdfall"],["Market analysis","nigeria"]] },
    { titre:"Teams and Game Design", items:[["Multi-team coordination","fda"],["Communication tailored to each stakeholder","rogue"],["Game Design Document and gameplay loop","castalie"]] }
  ],
  outilsTitre: "Tools",
  outilsIntro: "The tools I use to plan, track and keep information flowing.",
  outils: [
    { icone:"planning", titre:"Planning and tracking", items:["Jira","Excel","Coda","ClickUp","Miro"] },
    { icone:"equipe", titre:"Documentation and communication", items:["PowerPoint","OneDrive","Discord"] },
    { icone:"outils", titre:"Engines used by my teams", items:["Unreal Engine|images/unreal-engine.png","Unity|images/unity.svg"] }
  ],
  autresTitre: "Languages, degrees and certificates",
  autres: [
    { titre:"Languages", items:["French: native","English: fluent","Spanish: basic","Modern Greek: learning"] },
    { titre:"Degrees and certificates", items:["Game Design and Concept Development certification, Game Sup (2023‑2027, in progress)","Agile with Atlassian Jira certificate, Atlassian via Coursera (2026)","Master's in Religious Anthropology of the Ancient Mediterranean, École Pratique des Hautes Études (2018‑2020)"] }
  ],
  loisirsTitre: "Hobbies",
  loisirs: [
    { icone:"loisirs", titre:"Tabletop RPGs", items:["Game master for 5 years","Homebrew campaigns and worlds","D&D 5e, MythCraft"] },
    { icone:"strategie", titre:"Strategy games", items:["4X","RTS","Wargames"] },
    { icone:"lecture", titre:"Reading", items:["Tolkien","Epic fantasy","LitRPG"] },
    { icone:"ecriture", titre:"Creative writing", items:["Novels","Poetry"] }
  ]
};

const CV_VISUAL = {
  image: "cv/cv-apercu-v9.jpg",
  vignette: "cv/cv-apercu-v9-vignette.jpg",   // la même en 600 px, affichée sur la page Infos ; le clic ouvre la grande
  pdf: "cv/MERLE_Thibault_CV_PROD_v9.pdf",
  filename: "MERLE_Thibault_CV_PROD.pdf",   // nom du fichier téléchargé
  pdfNB: "cv/MERLE_Thibault_CV_PROD_v9_NB.pdf",   // version noir et blanc, pour l'impression
  filenameNB: "MERLE_Thibault_CV_PROD_imprimable.pdf"
};

/* Page « Mentions légales et confidentialité » (lien en pied de page).
   À METTRE À JOUR si vous changez d'hébergeur, d'adresse e-mail, ou si vous ajoutez
   un formulaire, des statistiques de visite ou un service externe.
   Chaque section : [titre, [paragraphes]]. Les liens s'écrivent [libellé](https://...). */
const LEGAL_UPDATED = { fr: "27 octobre 2026", en: "27 October 2026" };
const LEGAL_FR = [
  ["Éditeur du site", [
    "Ce site est le portfolio personnel de **Thibault Merle**, édité à titre non professionnel et sans activité commerciale.",
    "Contact : [merle.thibault@orange.fr](mailto:merle.thibault@orange.fr)",
    "Directeur de la publication : Thibault Merle."
  ]],
  ["Hébergeur", [
    "**GitHub, Inc.** (service GitHub Pages)",
    "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
    "Téléphone : +1 877 448 4820 · Site : [github.com](https://github.com)"
  ]],
  ["Propriété intellectuelle", [
    "Les textes, la mise en page et les visuels créés pour ce site sont la propriété de Thibault Merle. Toute reproduction sans autorisation est interdite.",
    "Les visuels issus de projets d'équipe, de studios ou d'écoles (dont Game Sup) restent la propriété de leurs ayants droit respectifs et sont présentés à titre de démonstration professionnelle. Les marques et jeux cités appartiennent à leurs propriétaires.",
    "Si vous êtes titulaire de droits sur un contenu et souhaitez son retrait, écrivez-moi : il sera retiré rapidement.",
    "Les noms, rôles et liens LinkedIn des membres des équipes sont publiés pour créditer leur travail. Toute personne citée peut demander la modification ou le retrait de ses informations en m'écrivant."
  ]],
  ["Données personnelles et cookies", [
    "Ce site ne comporte ni formulaire, ni compte, ni outil de mesure d'audience, ni publicité. Il ne dépose aucun cookie.",
    "Vos choix de langue (FR / EN) et d'affichage (mode clair ou mode nuit) sont seulement enregistrés dans votre navigateur, sur votre appareil. Ils ne sont transmis à personne.",
    "**Hébergement :** comme tout hébergeur, GitHub enregistre des données techniques de connexion (dont l'adresse IP) pour la sécurité du service. Voir la [déclaration de confidentialité de GitHub](https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement).",
    "**Polices de caractères :** les polices Inter et Bricolage Grotesque sont hébergées sur ce site, sans aucun transfert de données vers un service extérieur.",
    "**Contact par e-mail :** si vous m'écrivez, votre message sert uniquement à vous répondre et n'est pas partagé.",
    "Vous pouvez exercer vos droits d'accès, de rectification et de suppression en m'écrivant à l'adresse ci-dessus, et adresser une réclamation à la [CNIL](https://www.cnil.fr)."
  ]],
  ["Liens externes", [
    "Certaines pages renvoient vers des sites tiers (sources, articles). Je ne suis pas responsable de leur contenu."
  ]],
  ["Droit applicable", [
    "Ce site et les présentes mentions sont soumis au droit français."
  ]]
];
const LEGAL_EN = [
  ["Publisher", [
    "This site is the personal portfolio of **Thibault Merle**, published on a non-professional, non-commercial basis.",
    "Contact: [merle.thibault@orange.fr](mailto:merle.thibault@orange.fr)",
    "Publication director: Thibault Merle."
  ]],
  ["Hosting", [
    "**GitHub, Inc.** (GitHub Pages service)",
    "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States",
    "Phone: +1 877 448 4820 · Website: [github.com](https://github.com)"
  ]],
  ["Intellectual property", [
    "The texts, layout and visuals created for this site belong to Thibault Merle. Any reproduction without permission is prohibited.",
    "Visuals from team, studio or school projects (including Game Sup) remain the property of their respective owners and are shown for professional demonstration purposes. The brands and games mentioned belong to their owners.",
    "If you hold rights to any content and would like it removed, please contact me and it will be taken down promptly.",
    "Team members' names, roles and LinkedIn links are published to credit their work. Anyone mentioned can ask for their information to be changed or removed by contacting me."
  ]],
  ["Personal data and cookies", [
    "This site has no forms, no accounts, no analytics and no advertising. It sets no cookies.",
    "Your language (FR / EN) and display (light or dark mode) choices are only stored in your browser, on your device. They are not sent to anyone.",
    "**Hosting:** like any host, GitHub records technical connection data (including IP addresses) for security purposes. See [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).",
    "**Fonts:** the Inter and Bricolage Grotesque fonts are hosted on this site, so no data is sent to an outside service.",
    "**Email contact:** if you write to me, your message is only used to reply and is not shared.",
    "You may exercise your rights of access, rectification and erasure by writing to the address above, and lodge a complaint with the [CNIL](https://www.cnil.fr) (French data protection authority)."
  ]],
  ["External links", [
    "Some pages link to third-party websites (sources, articles). I am not responsible for their content."
  ]],
  ["Governing law", [
    "This site and this notice are governed by French law."
  ]]
];
/* ================== FIN DE LA ZONE À MODIFIER ================== */
