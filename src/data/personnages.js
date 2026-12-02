const personnages = {
  umbris: {
    nom: 'Umbris',
    couleur: '#c4202e',
    roles: ['Distance', 'Archer'],
    difficulte: 'Facile',
    slogan: 'Une pluie de flèches pour quiconque ose approcher.',
    description:
      "Umbris harcèle ses adversaires à distance avec son arc. Ses flèches " +
      "contrôlent l'espace autour de lui, et son ultime le transforme en " +
      "tourelle redoutable, au prix de sa mobilité.",
    images: {
      icon: '/img/personnages/umbris/icon.png',
      pose: '/img/personnages/umbris/pose.png',
      splash: '/img/personnages/umbris/splash.png',
      modele: [
        { src: '/img/personnages/umbris/modele/Front.png', label: 'Face' },
        { src: '/img/personnages/umbris/modele/LSide.png', label: 'Gauche' },
        { src: '/img/personnages/umbris/modele/RSide.png', label: 'Droite' },
        { src: '/img/personnages/umbris/modele/Back.png', label: 'Dos' },
      ],
      galerie: [
        { src: '/img/personnages/umbris/galerie/LineArt.jpg', legende: 'Line art' },
        { src: '/img/personnages/umbris/galerie/umbrispreredesign.png', legende: 'Ancien design' },
      ],
    },
    capacites: [
      { type: 'Attaque de base', touche: 'Clic gauche', nom: 'Flèche',
        description: "Tire une flèche qui inflige des dégâts au premier ennemi touché." },
      { type: 'Capacité 1', touche: 'Clic droit', nom: 'Cône de flèches', img: '/img/personnages/umbris/capacites/1.png',
        description: "Décoche plusieurs flèches en cône pour toucher plusieurs ennemis à la fois." },
      { type: 'Capacité 2', touche: 'Espace', nom: 'Pluie de flèches', img: '/img/personnages/umbris/capacites/2.png',
        description: "Fait pleuvoir des flèches sur une zone ciblée et inflige des dégâts à tous ceux qui s'y trouvent." },
      { type: 'Ultime', touche: 'E', nom: 'Umbra', img: '/img/personnages/umbris/capacites/3.png',
        description: "Augmente fortement sa vitesse d'attaque pendant quelques secondes, mais réduit sa vitesse de déplacement." },
    ],
    augments: [
      { nom: 'Mitraillette', icon: '/img/Augments/umbrisaugment.png',
        description: "Gagne de la vitesse d'attaque, mais ses attaques infligent moins de dégâts." },
      { nom: 'Duo', icon: '/img/Augments/umbrisaugment.png',
        description: "Pendant son ultime, tire deux flèches au lieu d'une." },
      { nom: 'Assassine', icon: '/img/Augments/umbrisaugment.png',
        description: "Son ultime donne un bonus de dégâts au lieu d'un bonus de vitesse d'attaque." },
    ],
    histoire: `Alain Brillant était un 
    sans-abri. Il vivait en banlieue de Montpellier et était sur le point de mourir de faim lorsque, 
    miraculeusement, un vieil homme mystérieux est apparu. 
    Il n'avait pas de nom. Il lui a donné une tranche de pain sombre pour calmer sa faim. 
    Dès qu'Alain l'a mangée, il s'est senti différent. 
    Quand il a regardé son ombre, elle ne bougeait plus comme lui. 
    Le vieil homme lui a expliqué que son ombre faisait désormais partie de son corps et qu'il pouvait la contrôler à sa guise. 
    De plus, elle pouvait maintenant interagir avec le monde qui l'entourait, comme un fantôme. 
    Le vieil homme lui a appris à utiliser ce pouvoir pour chasser des animaux dans la forêt afin d'apaiser sa faim, 
    mais Alain s'en est plutôt servi pour chasser les humains qui essayaient de lui voler sa nourriture. 
    Il ne s'appelle plus Alain Brillant : il se fait appeler Umbris, le Chasseur.`,
  },

  'fleur-de-lys': {
    nom: 'Fleur-de-Lys',
    couleur: '#2f5fd0',
    roles: ['Mêlée', 'Tank'],
    difficulte: 'Moyenne',
    slogan: 'Un rempart d’acier qui ne recule jamais.',
    description:
      "Fleur-de-Lys est un chevalier robuste qui encaisse les coups pour son " +
      "équipe. Son bouclier lui permet de bloquer tout en avançant, et sa " +
      "poussée étourdit ceux qui se trouvent sur son chemin.",
    images: {
      icon: '/img/personnages/fleurdelys/icon.png',
      pose: '/img/personnages/fleurdelys/pose.png',
      splash: '/img/personnages/fleurdelys/splash.png',
      modele: [
        { src: '/img/personnages/fleurdelys/modele/Front.png', label: 'Face' },
        { src: '/img/personnages/fleurdelys/modele/LSide.png', label: 'Gauche' },
        { src: '/img/personnages/fleurdelys/modele/RSide.png', label: 'Droite' },
        { src: '/img/personnages/fleurdelys/modele/Back.png', label: 'Dos' },
      ],
      galerie: [
        { src: '/img/personnages/fleurdelys/galerie/sketchfleurdelys.png', legende: 'Premier croquis' },
        { src: '/img/personnages/fleurdelys/galerie/RoughSketch.jpg', legende: 'Croquis en couleur' },
        { src: '/img/personnages/fleur-de-lys/galerie/fleursplashsketch.png', legende: 'Croquis du splash art' },
      ],
    },
    capacites: [
      { type: 'Attaque de base', touche: 'Clic gauche', nom: 'Coup d’épée',
        description: "Frappe avec son épée et inflige des dégâts aux ennemis devant lui." },
      { type: 'Capacité 1', touche: 'Clic droit', nom: 'Garde', img: '/img/personnages/fleurdelys/capacites/1.png',
        description: "Lève son bouclier pour bloquer les attaques tout en continuant de frapper, sans pouvoir se retourner." },
      { type: 'Capacité 2', touche: 'Espace', nom: 'Poussée de bouclier', img: '/img/personnages/fleurdelys/capacites/2.png',
        description: "Charge avec son bouclier et étourdit l'ennemi touché." },
      { type: 'Ultime', touche: 'E', nom: 'Guillotine Québécoise', img: '/img/personnages/fleurdelys/capacites/3.png',
        description: "Lance son épée en ligne droite à travers les ennemis. Chaque cible touchée subit des dégâts et l'effet Hémorragie. Si l'Hémorragie suffit à achever la cible, elle est éliminée sur-le-champ." },
    ],
    augments: [
      { nom: 'Tourbillon', icon: '/img/Augments/fleurdelysaugment.png',
        description: "Son attaque de base frappe tout autour de lui, à 360 degrés." },
      { nom: 'Vive le Québec libre', icon: '/img/Augments/fleurdelysaugment.png',
        description: "La poussé de bouclier plante un drapeau qui le soigne tant qu'il reste à proximité." },
      { nom: 'Patrimoine Québécois', icon: '/img/Augments/fleurdelysaugment.png',
        description: "Infliger des dégâts avec une capacité lui donne un bouclier de surplus de vie." },
    ],
    histoire: `Guy Tremblay est un patriote québécois. Depuis le référendum de René Lévesque, 
    il n'a jamais compris pourquoi la séparation du Québec du reste du Canada serait une mauvaise chose. 
    Le « non » majoritaire des Québécois l'a mis en colère. Son grand-père, Henri Val-de-Grâce, 
    lui a légué un bouclier datant des années 1600 qui aurait appartenu au fils de Samuel de Champlain. 
    Il a donc appris à manier l'épée et le bouclier pour défendre ce qu'il appelle son pays, le Québec, 
    et se fait appeler Fleur-de-Lys.`,
  },

  'lee-mao': {
    nom: 'Lee Mao',
    couleur: '#d9861c',
    roles: ['Mêlée', 'Mobilité'],
    difficulte: 'Moyenne',
    slogan: 'Plus rapide que ton ombre.',
    description:
      "Lee Mao est un combattant à mains nues qui fonce dans la mêlée. Il " +
      "bondit sur ses cibles, se soigne en frappant et termine les combats " +
      "en ricochant d'un ennemi à l'autre.",
    images: {
      icon: '/img/personnages/leemao/icon.png',
      pose: '/img/personnages/leemao/pose.png',
      splash: '/img/personnages/leemao/splash.png',
      modele: [
        { src: '/img/personnages/leemao/modele/Front.png', label: 'Face' },
        { src: '/img/personnages/leemao/modele/LSide.png', label: 'Gauche' },
        { src: '/img/personnages/leemao/modele/RSide.png', label: 'Droite' },
        { src: '/img/personnages/leemao/modele/Back.png', label: 'Dos' },
      ],
      galerie: [
        { src: '/img/personnages/leemao/galerie/sketchleemao.png', legende: 'Premier croquis' },
        { src: '/img/personnages/leemao/galerie/LineArt.png', legende: 'Line art' },
        { src: '/img/personnages/leemao/galerie/sketchleemaosplaash.png', legende: 'Croquis du splash art' },
      ],
    },
    capacites: [
      { type: 'Attaque de base', touche: 'Clic gauche', nom: 'Poings',
        description: "Enchaîne des coups de poing rapides au corps à corps." },
      { type: 'Capacité 1', touche: 'Clic Droit', nom: 'Endurance', img: '/img/personnages/leemao/capacites/2.png',
        description: "Pendant quelques secondes, ses attaques le soignent d'une partie des dégâts infligés." },
      { type: 'Capacité 2', touche: 'Espace', nom: 'Saut', img: '/img/personnages/leemao/capacites/1.png',
        description: "Saute vers l'avant et frappe le sol à l'atterrissage, infligeant des dégâts autour de lui." },
      { type: 'Ultime', touche: 'E', nom: 'Ricochet', img: '/img/personnages/leemao/capacites/3.png',
        description: "Se propulse vers l'avant et rebondit d'un ennemi à l'autre à proximité, frappant chacun au passage." },
    ],
    augments: [
      { nom: 'Second élan', icon: '/img/Augments/leemaoaugment.png',
        description: "Si son saut touche un ennemi, il peut le relancer immédiatement." },
      { nom: 'Rage', icon: '/img/Augments/leemaoaugment.png',
        description: "Gagne énormément de vitesse d'attaque, mais subit des dégâts en continu." },
      { nom: 'Imprévu', icon: '/img/Augments/leemaoaugment.png',
        description: "Devient invisible s'il reste immobile pendant un certain temps." },
    ],
    histoire: `Lee Mao était un artiste martial qui s'entraînait dans un temple depuis l'âge de 6 ans. 
    Il a maîtrisé l'art du Dragon de Jade, aussi appelé Yùlóng. Dix-neuf ans plus tard, 
    après un entraînement quotidien et constant, il a rencontré l'esprit de ce dragon, 
    puis a appris à utiliser le pouvoir du jade. 
    C'est cet événement qui lui a valu son surnom : Lee Mao, le Dragon.`,
  },

  melodieuzze: {
    nom: 'Mélodieuzze',
    couleur: '#2f8a24',
    roles: ['Magie', 'Distance'],
    difficulte: 'Élevée',
    slogan: "Elle combine l'eau et la foudre pour paralyser ses ennemis.",
    description:
      "Mélodieuzze reste à distance et prépare le terrain. Elle applique des " +
      "effets élémentaires avec ses sorts, puis les fusionne sur une même cible " +
      "pour déclencher des effets encore plus dévastateurs. Bien jouée, elle " +
      "contrôle complètement le rythme d'un combat.",
    images: {
      icon: '/img/personnages/melodieuzze/icon.png',
      pose: '/img/personnages/melodieuzze/pose.png',
      splash: '/img/personnages/melodieuzze/splash.png',
      modele: [
        { src: '/img/personnages/melodieuzze/modele/Front.png', label: 'Face' },
        { src: '/img/personnages/melodieuzze/modele/LSide.png', label: 'Gauche' },
        { src: '/img/personnages/melodieuzze/modele/RSide.png', label: 'Droite' },
        { src: '/img/personnages/melodieuzze/modele/Back.png', label: 'Dos' },
      ],
      galerie: [
        { src: '/img/personnages/melodieuzze/galerie/sketchmelo.png', legende: 'Premier croquis' },
        { src: '/img/personnages/melodieuzze/galerie/melomidprocess.png', legende: 'Pose en cours' },
        { src: '/img/personnages/melodieuzze/galerie/splashmelogreyscale.png', legende: 'GreyScale du splash art' },
        { src: '/img/personnages/melodieuzze/galerie/splashrough.png', legende: 'Splash art en cours' },
      ],
    },
    capacites: [
      { type: 'Attaque de base', touche: 'Clic gauche', nom: 'Bâton magique',
        description: "Lance une décharge magique avec son bâton qui inflige des dégâts à la cible touchée." },
      { type: 'Capacité 1', touche: 'Clic droit', nom: "Vague", img: '/img/personnages/melodieuzze/capacites/1.png',
        description: "Projette une vague qui inflige des dégâts et applique l'effet Mouillé." },
      { type: 'Capacité 2', touche: 'Espace', nom: 'Éclair', img: '/img/personnages/melodieuzze/capacites/2.png',
        description: "Frappe d'un éclair qui inflige des dégâts et applique l'effet Électrisé." },
      { type: 'Ultime', touche: 'E', nom: 'Rayon', img: '/img/personnages/melodieuzze/capacites/3.png',
        description: "Canalise un puissant rayon laser qu'elle peut diriger pour balayer ses ennemis." },
    ],
    fusion:
      "Quand une cible porte deux effets différents, ils fusionnent et lui " +
      "infligent un effet négatif plus puissant.",
    augments: [
      { nom: 'Abondance', icon: '/img/Augments/meloaugment.png',
        description: 'Fusionner deux effets réduit le délai de récupération de ses capacités.' },
      { nom: 'Bâton chaotique', icon: '/img/Augments/meloaugment.png',
        description: 'Son attaque de base applique un élément aléatoire, pour fusionner encore plus souvent.' },
      { nom: 'Rayon chaotique', icon: '/img/Augments/meloaugment.png',
        description: 'Son ultime applique un élément aléatoire.' },
    ],
    histoire: `Mélo était une jeune fille du village de Su Krat. 
    Ses parents ont été assassinés quand elle était petite, 
    et elle a ensuite vécu avec son oncle Jakob et sa femme, Melina. 
    Elle passait son temps à lire des livres sur la magie et les éléments. 
    Un jour, elle a trouvé un livre ancien au fond d'une librairie. Dès qu'elle l'a ouvert, 
    elle s'est évanouie. Elle a rêvé de misère, de colère, de rage. 
    Une rage si puissante que, dès qu'elle essayait de faire le bien, 
    la pluie se mettait à tomber et des éclairs frappaient le sol. 
    Elle s'est réveillée quelques heures plus tard avec le pouvoir de contrôler les orages et la pluie. 
    Elle peut manipuler l'eau et la foudre comme si elles faisaient partie d'elle, 
    et se fait appeler Mélodieuzze.`,
  },
};

export default personnages;