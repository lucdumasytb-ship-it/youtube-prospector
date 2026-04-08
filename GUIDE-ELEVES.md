# Guide élève — ChannelFinder

ChannelFinder est un outil web qui te permet de **rechercher des chaînes YouTube par thème** avec des filtres (nombre d'abonnés, langue, fréquence de publication). Utile pour trouver des concurrents, des partenaires potentiels ou t'inspirer dans ta niche.

---

## Étape 1 — Accéder à l'outil

Ouvre l'URL fournie par ton formateur dans ton navigateur (Chrome ou Firefox recommandé).

Au premier lancement, une fenêtre s'ouvre pour demander ta **clé API YouTube**. Sans cette clé, l'outil ne peut pas faire de recherches.

> **Pourquoi une clé API ?**
> L'outil interroge YouTube directement depuis ton navigateur. YouTube exige une clé personnelle pour identifier qui fait les requêtes. Ta clé ne transite jamais par un serveur : elle reste stockée dans ton navigateur, sur ton ordinateur.

---

## Étape 2 — Créer ta clé API YouTube (Google Cloud)

C'est la seule partie un peu technique. Suis les étapes dans l'ordre.

### 2.1 — Créer un projet Google Cloud

1. Va sur [console.cloud.google.com](https://console.cloud.google.com)
2. Connecte-toi avec ton compte Google (celui que tu veux, pas forcément ton compte YouTube)
3. En haut à gauche, clique sur le sélecteur de projet → **Nouveau projet**
4. Donne-lui un nom (ex. `ChannelFinder`) et clique **Créer**

### 2.2 — Activer l'API YouTube Data v3

1. Dans le menu de gauche, va dans **API et services → Bibliothèque**
2. Dans la barre de recherche, tape `YouTube Data API v3`
3. Clique sur le résultat, puis sur **Activer**

### 2.3 — Créer une clé API

1. Va dans **API et services → Identifiants**
2. Clique sur **+ Créer des identifiants → Clé API**
3. Une clé apparaît — elle ressemble à ça : `AIzaSyXXXXXXXXXXXXXXXXXXXXXXX`
4. Copie-la (icône copier ou Ctrl+C)

> **Note :** Tu peux restreindre la clé aux API YouTube uniquement (recommandé, mais pas obligatoire pour commencer).

---

## Étape 3 — Coller ta clé dans ChannelFinder

1. Reviens sur l'onglet ChannelFinder
2. Dans la fenêtre qui s'est ouverte, colle ta clé dans le champ **Clé API**
3. Clique **Enregistrer**

Ta clé est maintenant sauvegardée dans ton navigateur. Tu n'auras pas à la ressaisir à chaque visite.

> Si tu fermes la fenêtre par erreur, clique sur le bouton **Clé API** en haut à droite de la page pour y revenir.

---

## Étape 4 — Faire une recherche

Une fois la clé configurée, tu peux utiliser l'outil.

### Le champ principal

Dans **Mot-clé ou niche**, tape ce que tu cherches : un thème, un style de contenu, un secteur.

Exemples :

- `fitness débutant`
- `gaming minecraft`
- `cuisine végétarienne`
- `montage vidéo`

### Les filtres (optionnels)

| Filtre              | Ce que ça fait                                                                    |
| ------------------- | --------------------------------------------------------------------------------- |
| **Langue**          | Filtre les chaînes par langue principale                                          |
| **Abonnés min**     | Exclut les très petites chaînes                                                   |
| **Abonnés max**     | Exclut les très grandes chaînes (utile pour trouver des chaînes à taille humaine) |
| **Vidéos min/mois** | Garde uniquement les chaînes qui publient régulièrement                           |

### Lancer la recherche

Clique sur **Rechercher**. Les résultats apparaissent en quelques secondes avec :

- La photo de profil et le nom de la chaîne
- Le nombre d'abonnés
- La fréquence de publication estimée
- Un lien direct vers la chaîne YouTube

Si l'outil affiche "Charger plus" en bas de page, tu peux obtenir davantage de résultats.

---

## Étape 5 — Exporter les résultats

Clique sur **Exporter CSV** pour télécharger un tableau des chaînes trouvées.

Tu peux ouvrir ce fichier dans Excel ou Google Sheets pour trier, filtrer et annoter ta liste.

---

## Limites à connaître

- **Quota gratuit Google** : avec une clé gratuite, tu disposes d'environ 100 recherches par jour. Si tu dépasses ce quota, l'outil affichera un message d'erreur — il suffit d'attendre le lendemain.
- **Résultats approximatifs** : YouTube ne renvoie pas toujours des données parfaites (surtout la fréquence de publication). Utilise ces infos comme point de départ, pas comme chiffres absolus.
- **Stockage local** : si tu changes de navigateur ou d'ordinateur, tu devras ressaisir ta clé.

---

## En cas de problème

| Problème                          | Solution                                                   |
| --------------------------------- | ---------------------------------------------------------- |
| "Quota dépassé" ou erreur 403     | Attends 24h ou crée une nouvelle clé dans Google Cloud     |
| Aucun résultat                    | Essaie un mot-clé plus court ou en anglais                 |
| La fenêtre de clé ne s'ouvre plus | Clique sur **Clé API** en haut à droite                    |
| Je veux changer de clé            | Clique sur **Clé API** → **Supprimer** → entre la nouvelle |
