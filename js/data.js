/* ============================================================
   data.js — Données de référence de MemeWars : liste des cartes
   (memes), configuration des raretés et des packs.

   >>> C'EST ICI QUE TU MODIFIES LE CONTENU DU JEU <<<
   - Ajouter/éditer des memes : tableau CARDS plus bas
   - Images : champ "imageUrl" de chaque carte (vide par défaut,
     affiche une illustration stylisée CSS à la place)
   - Raretés / probabilités / couleurs : RARITY_CONFIG
   - Règles des packs (taille, cooldown, prix boutique) : PACK_CONFIG

   Logique de rareté : contrairement à un jeu de cartes classique,
   PLUS UN MEME EST CONNU MONDIALEMENT, PLUS SA CARTE EST RARE.
   ============================================================ */

const RARITY_CONFIG = {
  commun:     { label: 'Commun',     lettre: 'C', poids: 60, couleur: '#2ecfa1', couleurFonce: '#0f6b53', coinsDoublon: 5 },
  rare:       { label: 'Rare',       lettre: 'R', poids: 25, couleur: '#4f8cff', couleurFonce: '#1e3a8a', coinsDoublon: 20 },
  epique:     { label: 'Épique',     lettre: 'É', poids: 12, couleur: '#b06bff', couleurFonce: '#4c1d95', coinsDoublon: 75 },
  legendaire: { label: 'Légendaire', lettre: 'L', poids: 3,  couleur: '#ffbe4f', couleurFonce: '#8a4a07', coinsDoublon: 300 }
};
const RARITY_ORDER = ['commun', 'rare', 'epique', 'legendaire'];

const PACK_CONFIG = {
  cardsPerPack: 3,
  cooldownMs: 60 * 60 * 1000,      // 1 pack gratuit toutes les heures
  maxStock: 5,                       // packs gratuits max en stock
  instantPackCost: 100,               // MemeCoins pour ouvrir un pack immédiatement
  rarePackCost: 300,                   // MemeCoins pour un pack aux meilleures chances
  rarePackWeights: { commun: 25, rare: 35, epique: 28, legendaire: 12 }
};

// ---------------------------------------------------------------
// CARTES — ~50 memes mondialement connus.
// langue : langue d'origine de la phrase/punchline associée au meme
// texte : phrase originale ; traduction : traduction FR (affichée
// entre parenthèses) ; certains memes sont purement visuels, le
// "texte" est alors la légende la plus associée au format.
// ---------------------------------------------------------------
const CARDS = [
  // --- LÉGENDAIRE ---
  { id: 'doge', nom: 'Doge', pays: '🇺🇸', annee: 2013, rarete: 'legendaire',
    langue: 'Anglais (cassé)', texte: 'such wow, very amaze', traduction: 'trop incroyable, très whaou',
    description: "Le Shiba Inu le plus célèbre d'Internet, légendé en anglais volontairement mal écrit.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Kabosu_and_Atsuko_Sato_2023-11-02_%281%29.jpg', credit: 'Photo : Asanagi (CC0)' },
  { id: 'pepe', nom: 'Pepe the Frog', pays: '🇺🇸', annee: 2008, rarete: 'legendaire',
    langue: 'Anglais', texte: 'Feels good man', traduction: 'ça fait du bien, mec',
    description: "Grenouille née dans un comic, devenue l'un des memes les plus diffusés et détournés au monde.", imageUrl: '' },
  { id: 'distracted-boyfriend', nom: 'Distracted Boyfriend', pays: '🇪🇸', annee: 2017, rarete: 'legendaire',
    langue: 'Anglais', texte: 'Me vs. my responsibilities', traduction: 'moi vs mes responsabilités',
    description: "Photo de banque d'images espagnole devenue le format de comparaison le plus utilisé du web.", imageUrl: '' },
  { id: 'rickroll', nom: 'Rickroll', pays: '🇬🇧', annee: 2007, rarete: 'legendaire',
    langue: 'Anglais', texte: 'Never gonna give you up', traduction: 'je ne vais jamais t\'abandonner',
    description: "Le piège de lien le plus tendu de l'histoire d'Internet, avec Rick Astley.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Rick_Astley_Dallas.jpg', credit: 'Photo : Wjack12 (CC BY-SA 4.0)' },
  { id: 'gangnam-style', nom: 'Gangnam Style', pays: '🇰🇷', annee: 2012, rarete: 'legendaire',
    langue: 'Coréen', texte: '오빤 강남스타일', traduction: 'oppa est stylé comme à Gangnam',
    description: "Première vidéo YouTube à dépasser le milliard de vues, danse du cheval incluse.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Psy_performing_Gangnam_Style_at_the_Future_Music_Festival_2013.jpg', credit: 'Photo : Eva Rinaldi (CC BY-SA 2.0)' },
  { id: 'trollface', nom: 'Trollface', pays: '🇺🇸', annee: 2008, rarete: 'legendaire',
    langue: 'Anglais', texte: 'Problem?', traduction: 'un problème ?',
    description: "Le visage du troll d'Internet par excellence, dessiné à l'origine dans un comic MS Paint.", imageUrl: '' },

  // --- ÉPIQUE ---
  { id: 'grumpy-cat', nom: 'Grumpy Cat', pays: '🇺🇸', annee: 2012, rarete: 'epique',
    langue: 'Anglais', texte: 'I had fun once, it was awful', traduction: 'je me suis amusé une fois, c\'était horrible',
    description: "Tardar Sauce, chatte au visage éternellement grognon, star mondiale malgré elle.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Grumpy_Cat_%2814556024763%29_%28cropped%29.jpg', credit: 'Photo : Gage Skidmore (CC BY-SA 2.0)' },
  { id: 'nyan-cat', nom: 'Nyan Cat', pays: '🇯🇵', annee: 2011, rarete: 'epique',
    langue: 'Japonais (onomatopée)', texte: 'nyan nyan nyan', traduction: 'nyan nyan nyan',
    description: "Chat Pop-Tart volant dans l'espace en laissant une traînée arc-en-ciel, en boucle infinie.", imageUrl: '' },
  { id: 'this-is-fine', nom: 'This Is Fine', pays: '🇺🇸', annee: 2013, rarete: 'epique',
    langue: 'Anglais', texte: 'This is fine.', traduction: 'tout va bien.',
    description: "Chien de BD assis dans une pièce en feu, symbole universel du déni face au chaos.", imageUrl: '' },
  { id: 'success-kid', nom: 'Success Kid', pays: '🇺🇸', annee: 2007, rarete: 'epique',
    langue: 'Anglais', texte: 'Success.', traduction: 'réussite.',
    description: "Bébé au poing serré sur la plage, devenu l'icône universelle de la petite victoire.", imageUrl: '' },
  { id: 'one-does-not-simply', nom: 'One Does Not Simply', pays: '🇺🇸', annee: 2011, rarete: 'epique',
    langue: 'Anglais', texte: 'One does not simply walk into Mordor', traduction: 'on ne marche pas simplement jusqu\'au Mordor',
    description: "Boromir du Seigneur des Anneaux, pour introduire toute tâche en apparence impossible.", imageUrl: '' },
  { id: 'hide-the-pain-harold', nom: 'Hide the Pain Harold', pays: '🇭🇺', annee: 2011, rarete: 'epique',
    langue: 'Hongrois', texte: 'Minden rendben.', traduction: 'tout va bien.',
    description: "András Arató, modèle photo hongrois au sourire figé qui cache mal la douleur intérieure.", imageUrl: '' },
  { id: 'salt-bae', nom: 'Salt Bae', pays: '🇹🇷', annee: 2017, rarete: 'epique',
    langue: 'Turc', texte: 'Tuzun kemiği yok.', traduction: 'le sel n\'a pas d\'os',
    description: "Nusret Gökçe salant la viande avec un geste de bras devenu culte dans le monde entier.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Salt_Bae.png', credit: 'Photo : Terron F. Beckham (CC BY 3.0)' },
  { id: 'coffin-dance', nom: 'Coffin Dance', pays: '🇬🇭', annee: 2020, rarete: 'epique',
    langue: 'Anglais', texte: 'Dancing pallbearers', traduction: 'porteurs de cercueil dansants',
    description: "Porteurs de cercueil ghanéens dansants, devenus la légende de tout échec comique mortel.", imageUrl: '' },
  { id: 'allo-quoi', nom: 'Allô Quoi', pays: '🇫🇷', annee: 2013, rarete: 'epique',
    langue: 'Français', texte: 'Allô quoi, t\'es sérieuse là ?', traduction: '(déjà en français)',
    description: "Nabilla Benattia dans les Anges de la télé-réalité, punchline culte en France.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Nabilla_Benattia_2023_%28cropped%29.jpg', credit: 'Photo : Gil Zetbase (CC BY-SA 4.0)' },
  { id: 'stonks', nom: 'Stonks', pays: '🇺🇸', annee: 2017, rarete: 'epique',
    langue: 'Anglais (déformé)', texte: 'Stonks', traduction: 'actions (déformé volontairement)',
    description: "Homme d'affaires 3D souriant devant une flèche qui monte, ironie boursière universelle.", imageUrl: '' },

  // --- RARE ---
  { id: 'bad-luck-brian', nom: 'Bad Luck Brian', pays: '🇺🇸', annee: 2012, rarete: 'rare',
    langue: 'Anglais', texte: 'Bad luck.', traduction: 'poisse.',
    description: "Photo de classe d'un adolescent associée à la pire malchance imaginable.", imageUrl: '' },
  { id: 'y-u-no', nom: 'Y U NO', pays: '🇺🇸', annee: 2011, rarete: 'rare',
    langue: 'Anglais (abrégé)', texte: 'Y U NO do the thing?', traduction: 'pourquoi tu ne fais pas ce truc ?',
    description: "Bonhomme rage comic hurlant une question existentielle abrégée à l'extrême.", imageUrl: '' },
  { id: 'keyboard-cat', nom: 'Keyboard Cat', pays: '🇺🇸', annee: 2007, rarete: 'rare',
    langue: 'Anglais', texte: 'Play him off.', traduction: 'fais-le sortir en musique.',
    description: "Chat au clavier qui conclut musicalement les échecs les plus embarrassants.", imageUrl: '' },
  { id: 'side-eyeing-chloe', nom: 'Side-Eyeing Chloe', pays: '🇺🇸', annee: 2013, rarete: 'rare',
    langue: 'Anglais', texte: 'Really?', traduction: 'vraiment ?',
    description: "Petite fille au regard en coin profondément sceptique, capturée lors d'un mariage.", imageUrl: '' },
  { id: 'confused-math-lady', nom: 'Confused Math Lady', pays: '🇧🇷', annee: 2018, rarete: 'rare',
    langue: 'Portugais', texte: 'Não entendi nada.', traduction: 'je n\'ai rien compris.',
    description: "Renata Sorrah dans une telenovela brésilienne, entourée d'équations incompréhensibles.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Renata_sorrah.jpg', credit: 'Photo : Olimor (domaine public)' },
  { id: 'expanding-brain', nom: 'Expanding Brain', pays: '🇺🇸', annee: 2017, rarete: 'rare',
    langue: 'Anglais', texte: 'Galaxy brain.', traduction: 'cerveau galactique.',
    description: "Format en 4 cases où le cerveau s'illumine de plus en plus pour une idée de plus en plus absurde.", imageUrl: '' },
  { id: 'surprised-pikachu', nom: 'Surprised Pikachu', pays: '🇯🇵', annee: 2018, rarete: 'rare',
    langue: 'Japonais (origine)', texte: 'Pika?!', traduction: 'pika ?! (surprise)',
    description: "Capture d'un épisode Pokémon, pour illustrer une surprise totalement prévisible.", imageUrl: '' },
  { id: 'drakeposting', nom: 'Drakeposting', pays: '🇨🇦', annee: 2015, rarete: 'rare',
    langue: 'Anglais', texte: 'No. / Yes.', traduction: 'non. / oui.',
    description: "Drake qui refuse puis approuve, le format de préférence comparative le plus copié.", imageUrl: '' },
  { id: 'epic-handshake', nom: 'Epic Handshake', pays: '🇺🇸', annee: 2014, rarete: 'rare',
    langue: 'Anglais', texte: 'We are the same.', traduction: 'on est pareils.',
    description: "Deux bras musclés se serrant la main, pour unir deux idées qui se ressemblent.", imageUrl: '' },
  { id: 'numa-numa', nom: 'Numa Numa Guy', pays: '🇲🇩', annee: 2004, rarete: 'rare',
    langue: 'Roumain', texte: 'Dragostea din tei', traduction: 'l\'amour du tilleul',
    description: "Gary Brolsma chantant devant sa webcam sur le tube moldave, pionnier du lipsync meme.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/Gary_Brolsma.jpg', credit: 'Photo : Andrew Baron (CC BY-SA 2.0)' },
  { id: 'caramelldansen', nom: 'Caramelldansen', pays: '🇸🇪', annee: 2008, rarete: 'rare',
    langue: 'Suédois', texte: 'Dansa med oss.', traduction: 'danse avec nous.',
    description: "Danse suédoise entraînante reprise en boucle sur des animations japonaises.", imageUrl: '' },
  { id: 'el-risitas', nom: 'El Risitas', pays: '🇪🇸', annee: 2007, rarete: 'rare',
    langue: 'Espagnol', texte: '¡Illo, illo!', traduction: 'eh, eh !',
    description: "Humoriste espagnol pris d'un fou rire contagieux, sous-titré dans toutes les langues.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Risitas.jpg', credit: 'Photo : Alflink999 (CC BY-SA 4.0)' },
  { id: 'fistro', nom: 'Fistro (Chiquito de la Calzada)', pays: '🇪🇸', annee: 2000, rarete: 'rare',
    langue: 'Espagnol', texte: '¡Fistro, pecador de la pradera!', traduction: 'fistro, pécheur de la prairie !',
    description: "Expressions absurdes de l'humoriste Chiquito de la Calzada, culte en Espagne.", imageUrl: '' },
  { id: 'cheeki-breeki', nom: 'Cheeki Breeki', pays: '🇺🇦', annee: 2012, rarete: 'rare',
    langue: 'Russe/Ukrainien', texte: 'Cheeki breeki iv damke', traduction: '(chant de victoire, S.T.A.L.K.E.R.)',
    description: "Cri de guerre né de la communauté du jeu S.T.A.L.K.E.R., devenu un chant Internet culte.", imageUrl: '' },
  { id: 'ich-habe-fertig', nom: 'Ich Habe Fertig', pays: '🇩🇪', annee: 1998, rarete: 'rare',
    langue: 'Allemand (incorrect)', texte: 'Ich habe fertig.', traduction: 'j\'ai terminé (grammaire volontairement fausse)',
    description: "Conférence de presse légendaire de l'entraîneur Giovanni Trapattoni, en allemand approximatif.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Giovanni_Trapattoni.jpg', credit: 'Photo : Vladimir Mayorov (CC BY-SA 3.0)' },
  { id: 'all-your-base', nom: 'All Your Base Are Belong To Us', pays: '🇯🇵', annee: 1998, rarete: 'rare',
    langue: 'Anglais (mal traduit)', texte: 'All your base are belong to us', traduction: 'toutes vos bases nous appartiennent',
    description: "Traduction anglaise ratée du jeu japonais Zero Wing, un des tout premiers memes Internet.", imageUrl: '' },
  { id: 'harlem-shake', nom: 'Harlem Shake', pays: '🇺🇸', annee: 2013, rarete: 'rare',
    langue: 'Anglais', texte: 'Do the Harlem Shake.', traduction: 'fais le Harlem Shake.',
    description: "Vidéo de 30 secondes où tout le monde devient fou en rythme, déclinée des millions de fois.", imageUrl: '' },

  // --- COMMUN ---
  { id: 'forever-alone', nom: 'Forever Alone', pays: '🇺🇸', annee: 2010, rarete: 'commun',
    langue: 'Anglais', texte: 'Forever alone.', traduction: 'seul pour toujours.',
    description: "Visage de rage comic triste, symbole de la solitude assumée avec autodérision.", imageUrl: '' },
  { id: 'me-gusta', nom: 'Me Gusta', pays: '🇪🇸', annee: 2010, rarete: 'commun',
    langue: 'Espagnol', texte: 'Me gusta.', traduction: 'j\'aime ça.',
    description: "Visage de rage comic au sourire gêné, pour un plaisir coupable ou étrange.", imageUrl: '' },
  { id: 'fffuuu', nom: 'FFFUUU Rage Face', pays: '🇺🇸', annee: 2008, rarete: 'commun',
    langue: 'Anglais (cri)', texte: 'FFFFFUUUUUU', traduction: '(cri de rage pure)',
    description: "Le tout premier rage comic, dessiné en MS Paint pour exprimer une frustration totale.", imageUrl: '' },
  { id: 'dat-boi', nom: 'Dat Boi', pays: '🇺🇸', annee: 2016, rarete: 'commun',
    langue: 'Anglais (argot)', texte: 'Here come dat boi!', traduction: 'voilà ce gars qui arrive !',
    description: "Grenouille sur un monocycle, annoncée avec un enthousiasme absurde.", imageUrl: '' },
  { id: 'two-buttons', nom: 'Two Buttons', pays: '🇺🇸', annee: 2016, rarete: 'commun',
    langue: 'Anglais', texte: 'Which one?', traduction: 'lequel ?',
    description: "Personnage de BD en sueur devant deux boutons, pour tout dilemme impossible.", imageUrl: '' },
  { id: 'deal-with-it', nom: 'Deal With It', pays: '🇺🇸', annee: 2010, rarete: 'commun',
    langue: 'Anglais', texte: 'Deal with it.', traduction: 'fais avec.',
    description: "Lunettes de soleil qui tombent du haut de l'écran : fin de discussion, assumé à fond.", imageUrl: '' },
  { id: 'okay-guy', nom: 'Okay Guy', pays: '🇺🇸', annee: 2009, rarete: 'commun',
    langue: 'Anglais', texte: 'Okay.', traduction: 'd\'accord.',
    description: "Visage de rage comic au sourire figé, résigné face à une situation absurde.", imageUrl: '' },
  { id: 'philosoraptor', nom: 'Philosoraptor', pays: '🇺🇸', annee: 2008, rarete: 'commun',
    langue: 'Anglais', texte: 'What if...?', traduction: 'et si... ?',
    description: "Raptor pensif posant de fausses questions philosophiques vertigineuses.", imageUrl: '' },
  { id: 'scumbag-steve', nom: 'Scumbag Steve', pays: '🇺🇸', annee: 2011, rarete: 'commun',
    langue: 'Anglais', texte: 'Classic Steve.', traduction: 'typique de Steve.',
    description: "Ado à la casquette de travers, archétype du pote qui ne rend jamais service gratuitement.", imageUrl: '' },
  { id: 'overly-attached-girlfriend', nom: 'Overly Attached Girlfriend', pays: '🇺🇸', annee: 2012, rarete: 'commun',
    langue: 'Anglais', texte: 'I will always be watching.', traduction: 'je surveillerai toujours.',
    description: "Regard fixe et possessif, pour toute attention un peu trop insistante.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Laina_Morris_%26_Grumpy_Cat_%2814536883982%29.jpg', credit: 'Photo : Gage Skidmore (CC BY-SA 2.0)' },
  { id: 'sad-keanu', nom: 'Sad Keanu', pays: '🇺🇸', annee: 2010, rarete: 'commun',
    langue: 'Anglais', texte: 'Sad Keanu.', traduction: 'Keanu triste.',
    description: "Photo volée de Keanu Reeves mangeant seul sur un banc, mélancolie universelle.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Keanu_Reeves_%28crop_and_levels%29.jpg', credit: 'Photo : Marybel Le Pape (CC BY-SA 4.0)' },
  { id: 'dramatic-chipmunk', nom: 'Dramatic Chipmunk', pays: '🇯🇵', annee: 2007, rarete: 'commun',
    langue: 'Japonais (son original)', texte: '...!', traduction: '(regard choqué, silence)',
    description: "Un petit animal qui tourne la tête vers la caméra au moment le plus dramatique.", imageUrl: '' },
  { id: 'chuck-norris-facts', nom: 'Chuck Norris Facts', pays: '🇺🇸', annee: 2005, rarete: 'commun',
    langue: 'Anglais', texte: 'Chuck Norris does not sleep. He waits.', traduction: 'Chuck Norris ne dort pas. Il attend.',
    description: "Série infinie de pseudo-faits absurdes sur les pouvoirs surhumains de l'acteur.",
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Chuck_Norris_%281976%29.jpg', credit: 'Photo : Alan Light (CC BY 2.0)' },
  { id: 'bongo-cat', nom: 'Bongo Cat', pays: '🇺🇸', annee: 2018, rarete: 'commun',
    langue: 'Anglais (sans texte)', texte: '(miaulements rythmés)', traduction: '(miaulements rythmés)',
    description: "Illustration de chat jouant du bongo sur n'importe quelle musique virale.", imageUrl: '' },
  { id: 'mocking-spongebob', nom: 'Mocking SpongeBob', pays: '🇺🇸', annee: 2017, rarete: 'commun',
    langue: 'Anglais (voix moqueuse)', texte: 'tHiS iS mOcKiNg', traduction: 'cEcI eSt mOqUeUr',
    description: "SpongeBob grimaçant en répétant une phrase en alternant majuscules et minuscules moqueuses.", imageUrl: '' },
  { id: 'galaxy-brain', nom: 'Galaxy Brain', pays: '🇺🇸', annee: 2017, rarete: 'commun',
    langue: 'Anglais', texte: 'Big brain time.', traduction: 'l\'heure du gros cerveau.',
    description: "Variante du cerveau qui s'illumine, utilisée pour toute idée faussement géniale.", imageUrl: '' },
  { id: 'arthur-fist', nom: 'Arthur Fist', pays: '🇺🇸', annee: 2017, rarete: 'commun',
    langue: 'Anglais', texte: 'Clenched fist.', traduction: 'poing serré.',
    description: "Capture du dessin animé Arthur, poing serré pour une colère à peine contenue.", imageUrl: '' },
  { id: 'shrek-is-love', nom: 'Shrek is Love, Shrek is Life', pays: '🇺🇸', annee: 2013, rarete: 'commun',
    langue: 'Anglais', texte: 'Shrek is love. Shrek is life.', traduction: 'Shrek est amour. Shrek est vie.',
    description: "Phrase absurde issue d'une fan-fiction, devenue une incantation Internet culte.", imageUrl: '' }
];

function getCardById(id) { return CARDS.find(c => c.id === id); }
function getCardsByRarity(rarete) { return CARDS.filter(c => c.rarete === rarete); }

// Stats purement décoratives (pas de bataille jouable), dérivées de la
// rareté + d'un hash déterministe de l'id pour varier d'une carte à l'autre.
const STAT_RANGES = { commun: [20, 40], rare: [40, 60], epique: [60, 82], legendaire: [84, 99] };
function hashStr(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
function getCardStats(card) {
  const [lo, hi] = STAT_RANGES[card.rarete];
  const h = hashStr(card.id);
  const viralite = lo + (h % (hi - lo + 1));
  const reconnaissance = lo + ((h >> 4) % (hi - lo + 1));
  return { viralite, reconnaissance };
}

window.APP_DATA = { RARITY_CONFIG, RARITY_ORDER, PACK_CONFIG, CARDS, getCardById, getCardsByRarity, getCardStats };
