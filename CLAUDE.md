# Fléchemaster : reprise du projet

Application web de comptage de points pour les fléchettes, en français. Tout le code est dans `index.html` (HTML, CSS et JavaScript sans dépendance ni build ; polices Google Fonts).

Installable sur l’écran d’accueil : `manifest.webmanifest`, `sw.js` (hors connexion, réseau d’abord ; changer `CACHE` si une icône ou le manifeste change) et icônes PNG générées depuis `icon.svg`.

## Façon de travailler
- Après chaque modification testée : commit et push sur `main`, sans redemander. Le site GitHub Pages (https://pierrelouis5630-maker.github.io/flechemaster/) se met alors à jour.

## Navigation
- **Accueil** : logo, Jeu classique, Mini jeux, Se connecter / Mon compte
- **Jeu classique** : Partie simple, Cricket
- **Mini jeux > Classiques** : Killer, Contre la montre, Course au zéro
- **Mini jeux > Happy Hour (18+)** : Le Défi du Maître
- Quitter un jeu supprime la partie en cours. Recharger ou fermer la page la conserve (`fl-partie` dans localStorage, écrit à chaque `render()`) ; les chronos continuent de tourner.
- Avant une partie à plusieurs : ordre choisi (flèche ↑) ou aléatoire.

## Règles
### Partie simple
1 à 4 joueurs ; 101, 201, 301, 401 ou 501 ; finish simple (dernier coup simple), double (dernier coup double) ou master (dernier coup simple, double ou triple) ; bulle = simple, double bulle = double. Dépassement ou mauvais dernier coup : bust, salve annulée (en finish double, rester à 1 aussi). Dès qu’un finish est possible avec les fléchettes restantes de la salve, jusqu’à 3 combinaisons sont proposées, la plus facile d’abord (`finishs()`).

### Cricket
2 à 4 joueurs ; 15 à 20 et bulle ; 3 marques pour fermer. Les marques en trop rapportent des points tant qu'un adversaire n'a pas fermé. Victoire : tout fermé et en tête ou à égalité, sinon la partie continue.

### Killer
2 à 4 joueurs ; 301 points ; 10 tours ; 3 fléchettes. À chaque tour, chacun reçoit 3 numéros voisins sur la cible, les groupes des joueurs se suivant. Simples, doubles et triples comptent. Soin : le joueur actif vise son plus grand numéro (maximum 301). Bulle −10 et double bulle −20 aux adversaires. À 0 : KO. Gagnant : dernier en vie ou le plus de points.
Couleurs : rouge, bleu, vert, jaune. Animation de boxeur avec les points infligés en fin de salve, animation de KO aux couleurs des deux joueurs.

### Contre la montre
Durée de 5 à 60 s ; marquer le plus de points possible (1 à 20 et bulle, simple, double, triple).

### Course au zéro
Score de départ de 1 à 501 ; descendre à 0 le plus vite possible ; finish simple ; un coup qui dépasse n'est pas compté (animation BUST rouge).

### Le Défi du Maître (alcool, majeurs)
2 à 4 joueurs ; 3 tours (1 tour = chacun maître une fois). Le maître annonce un nombre réalisable en 3 fléchettes (saisie limitée à 180, valeurs impossibles refusées) et a 2 salves. Les autres ont autant de salves que lui.
- Maître : raté ou bust = cul sec
- Joueur : raté ou plus de fléchettes que le maître = 1 gorgée ; bust = 3 gorgées
- Moins de fléchettes que le maître = 2 gorgées pour le maître ; égalité = rien
- L'écran rappelle que l'eau ou le sans alcool conviennent.

## Comptes et statistiques
Connexion facultative par mail et mot de passe (8 caractères, majuscule, chiffre, caractère spécial). Pseudos enregistrés et statistiques par jeu.
Stockage **local uniquement** (localStorage, mot de passe haché en PBKDF2) : pas de synchronisation ni de mot de passe oublié. De vrais comptes demanderaient un service comme Supabase ou Firebase.

## Charte graphique
- Fond blanc cassé `#e1e0e0` ; boutons verts et rouges comme sur une cible
- Mode sombre par un bouton en haut à droite, choix mémorisé
- Polices : Barlow et Barlow Condensed ; Permanent Marker **pour le logo seulement**
- Logo : « FLÉCHEMASTER » sans couleur, au pinceau, entremêlé avec une grande fléchette en contour (SVG). La référence voulue est la police « Better Faster » de Canva.

## État et suites possibles
- La charte graphique du reste du site est à approfondir.
- Restent à tester : déconnexion puis reconnexion, animations de KO et de boxeur, installation sur un vrai téléphone.
- Idées évoquées, non décidées : logo exporté de Canva, confirmation avant de quitter une partie, comptes en ligne.
