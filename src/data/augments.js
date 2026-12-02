export const raretes = [
  { nom: 'Commune', couleur: '#3fa34d', prix: 50, description: 'Petit bonus' },
  { nom: 'Rare', couleur: '#3b7dd8', prix: 100, description: 'Bonus moyen' },
  { nom: 'Épique', couleur: '#9b4fd6', prix: 200, description: 'Gros bonus' },
  { nom: 'Unique', couleur: '#d9a33a', prix: 300, description: 'Effet spécial propre à un personnage' },
];

export const monnaies = [
  {
    nom: 'Or',
    icon: '/img/UI/coincurrency.png',
    description:
      "Gagné pendant la partie. Entre les manches, les joueurs qui ont perdu " +
      "l'utilisent pour acheter une augmentation ou rafraîchir la sélection proposée.",
  },
  {
    nom: 'Gemmes',
    icon: '/img/UI/gemcurrency.png',
    description:
      "Gagnées selon ta performance et conservées entre les parties. Elles servent " +
      "à débloquer de nouvelles augmentations uniques dans la boutique.",
  },
];

export const augmentsBase = [
  { nom: 'Dégâts', icon: '/img/Augments/damage.png', valeurs: ['+5 %', '+10 %', '+15 %'],
    description: 'Augmente les dégâts de toutes tes attaques et capacités.' },
  { nom: 'Chance de coup critique', icon: '/img/Augments/crit.png', valeurs: ['+5 %', '+10 %', '+15 %'],
    description: "Augmente tes chances d'infliger un coup critique." },
  { nom: "Vitesse d'attaque", icon: '/img/Augments/atkspd.png', valeurs: ['+5 %', '+10 %', '+15 %'],
    description: 'Tes attaques de base se lancent plus rapidement.' },
  { nom: 'Points de vie max', icon: '/img/Augments/maxhp.png', valeurs: ['+5 %', '+10 %', '+15 %'],
    description: 'Augmente ta vie maximale pour survivre plus longtemps.' },
  { nom: 'Vitesse de déplacement', icon: '/img/Augments/movespd.png', valeurs: ['+5 %', '+10 %', '+15 %'],
    description: 'Tu te déplaces plus vite pour esquiver ou rattraper un ennemi.' },
  { nom: 'Réduction des délais', icon: '/img/Augments/cdreduction.png', valeurs: ['-3 %', '-6 %', '-9 %'],
    description: 'Tes capacités se rechargent plus vite.' },
];