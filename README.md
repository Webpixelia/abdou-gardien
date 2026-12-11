# 🥅 Abdou la Passoire | Dar Abdou

> Le seul gardien qui transforme les cages en gruyère, en passoire ET en autoroute à péage gratuit ! 🐒⚽

Mini site humoristique et décalé, 100 % marocain, consacré à la famille d'Abdou : un gardien de but très perméable, un papa expert depuis son canapé, une maman qui fait office de VAR, et une petite sœur de 3 ans et demi qui confisque tous les ballons.

Projet familial, sans prétention, fait pour rigoler. 😂

## 🎭 Les personnages

| Personnage | Rôle | Phrase culte |
|---|---|---|
| 🧤 **Abdou la Passoire** | Le fils, gardien de but | « Maman, c'était pas ma faute ! » |
| 👨 **Jojo le stratège** | Le papa, entraîneur depuis le canapé | « Moi, à son âge, j'arrêtais même les pénaltys ! » |
| 👑 **Rihab la patronne** | La maman, présidente, arbitre et VAR | « Jojo ! Ssir t9ada ! » |
| 👧 **Asmae la Cheffe Suprême** | La petite sœur (3 ans et demi) | « C'est à moi ! Pourquoi ? Non ! » |
| 🇫🇷 **La tata française** | La supportrice qui connaît tous les chants | « Allez Abdou ! Même si tu encaisses, je suis avec toi ! » |
| 🎮 **Le cousin gamer** | Le fils de la tata, spécialiste du canapé et des records | « On lance un match ? » |

## 📄 Les pages

| Page | Contenu |
|---|---|
| `index.html` | Profil d'Abdou, palmarès, Excuse-o-matic 3000 |
| `statistiques.html` | Stats de la saison, Abdou VS Asmae, simulateur de match |
| `famille.html` | Présentation de la série, épisodes, scène culte |
| `son-papa.html` | Jojo et son tableau tactique |
| `sa-maman.html` | Rihab et son Rihab-mètre |
| `asmae.html` | Asmae, la petite sœur |
| `tata-francaise.html` | La tata française et ses chants de supporters |
| `cousin-gamer.html` | Le cousin gamer, titulaire devant l'écran |
| `episode-01.html` à `episode-06.html` | Les six épisodes de la famille |

## ✨ Les petites folies

- 🌍 Site disponible en français et en darija marocaine, avec choix de langue mémorisé
- 🎬 Six épisodes scénarisés, accessibles depuis la page de la famille
- 🧭 Menu principal compact avec un sous-menu pour accéder aux personnages
- 🚨 Bandeau « FLASH INFO » défilant sur toutes les pages
- 👧 Asmae qui traverse l'écran en courant avec son ballon (cliquer dessus est déconseillé)
- 🎲 Excuse-o-matic 3000 (Abdou), tableau tactique (Jojo), traducteur d'Asmae
- 🌡️ Rihab-mètre : de « Zen total » à « ALERTE BABOUCHE ! »
- 🎮 Simulateur de match avec compteurs sauvegardés dans le `localStorage`
- 💥 Pluie de ballons au clic sur les portraits

## 🗂️ Structure

```
Abdou/
├── index.html
├── statistiques.html
├── famille.html
├── son-papa.html
├── sa-maman.html
├── asmae.html
├── tata-francaise.html
├── cousin-gamer.html
├── episode-01.html
├── episode-02.html
├── episode-03.html
├── episode-04.html
├── episode-05.html
├── episode-06.html
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/
```

## 🚀 Lancer le site

Aucune dépendance, aucun build : du HTML, du CSS et un peu de JavaScript.

```bash
git clone https://github.com/<ton-compte>/<ton-repo>.git
cd <ton-repo>
```

Puis ouvre `index.html` dans ton navigateur, ou lance un petit serveur local :

```bash
python3 -m http.server 8000
```

Et rends-toi sur <http://localhost:8000>.

## 🌍 Mettre en ligne

Le site étant statique, il se déploie tel quel sur GitHub Pages, Netlify ou Cloudflare Pages : il suffit de pointer vers la racine du dépôt.

## 🖼️ Remplacer la photo d'Asmae

Asmae est pour l'instant représentée par un dessin (`assets/img/asmae.svg`). Pour mettre une vraie photo, remplace ce fichier ou modifie le chemin de l'image dans `famille.html` et `asmae.html`.

## ⚠️ Avertissement

Aucun ballon n'a été arrêté pendant la création de ce site. Tous les droits sont réservés aux attaquants adverses (et à Asmae, parce que c'est à elle).

---

Fait avec ❤️, beaucoup de rires et zéro clean sheet par [Webpixelia](https://webpixelia.com).
