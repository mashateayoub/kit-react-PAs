# Ateliers de remédiation React

## Démarrer

Avec Node.js 22 ou supérieur, ouvrez le dossier dans un terminal et lancez :

~~~sh
npm ci
npm run dev
~~~

Ouvrez l’adresse affichée par Vite. La page de départ est dans src/App.jsx. Travaillez sur l’atelier indiqué par le formateur. Chaque fiche peut être commencée directement depuis ce projet.

## Énoncés

1. [R01 · Composants, événements et état local](enonces/R01-composants-etat.pdf)
2. [R02 · Effet, dépendances et nettoyage](enonces/R02-effets.pdf)
3. [R03 · Appels API et mise à jour de l’interface](enonces/R03-api.pdf)
4. [R04 · Routes imbriquées et accès par rôle](enonces/R04-routes.pdf)
5. [R05 · Formulaire contrôlé et mutation](enonces/R05-formulaires.pdf)
6. [R06 · Context et session partagée](enonces/R06-context.pdf)

## Données et appels disponibles

- [src/donnees.js](src/donnees.js) fournit les sites, interventions, secteurs et deux profils de session. Le rôle peut être simulé par l’apprenant à partir de ces profils.
- [src/api-simulee.js](src/api-simulee.js) fournit listInterventions(siteId, options), requestInterventions(siteId, options), updateTitle(id, title, options) et createSite({ name, sectorId }, options).
- Les options sont facultatives. failure: "network" simule un rejet réseau. failure: "forbidden" produit un refus 403. requestInterventions renvoie un objet Response pour le 403 et rejette en cas de panne réseau. Les autres fonctions rejettent en cas de refus.
- delayMs permet de changer un délai. Par défaut, la lecture de S1 prend 750 ms et celle de S2 prend 120 ms. Pour repartir du jeu initial, rechargez la page.
