# Top 10 des chansons

Petite application web (Node.js et Express) dans un conteneur Docker. Elle affiche le Top 10 des chansons d'**Apple** ou de **Deezer**, avec pochettes et extraits audio, et permet d'ajouter ses propres chansons.

Projet pédagogique : ILISI 2, FST Mohammedia.

## Lancer le projet

```bash
docker build -t apple-songs-node .
docker run -d --name songs -p 8081:3000 apple-songs-node
```

Ouvrir ensuite http://localhost:8081.

Si un conteneur `songs` existe déjà, le supprimer avec `docker rm -f songs`.

## Architecture (version 2)

```
├── server.js        démarrage et routes
├── controllers/     lisent la demande et envoient la réponse
├── services/        appliquent les règles de l'application
├── providers/       appellent Apple ou Deezer et traduisent leur format
├── backups/         copies de secours des classements
├── public/          page web (index.html, script.js)
├── diagrams/        diagrammes en PNG (version1/ et version2/)
└── docs/            documentation détaillée
```

Le parcours d'une demande : **route → contrôleur → service → fournisseur**.

## API

| Méthode | Adresse | Rôle |
|---|---|---|
| GET | `/api/songs?provider=apple` ou `deezer` | Top 10 du fournisseur (`apple` par défaut) |
| GET | `/api/my-songs` | chansons ajoutées |
| POST | `/api/my-songs` | ajouter une chanson : `name` et `artist` obligatoires, `genre` et `price` facultatifs |

## Version 1 et version 2

| Sujet | Version 1 | Version 2 |
|---|---|---|
| Fournisseurs | Apple seulement | Apple et Deezer, au choix dans une liste |
| Code du serveur | tout dans `server.js` | routes, contrôleurs, services et fournisseurs séparés |
| Données envoyées à la page | format d'Apple, sans changement | format commun à tous les fournisseurs |
| Copie de secours | `public/data.json` | `backups/apple.json` et `backups/deezer.json` |
| Attente du flux | pas de limite fixée par l'application | 5 secondes au maximum |
| Source affichée | non | « (saved copy) » si la copie est utilisée |
| Texte des classements | non protégé | échappé avant affichage (XSS) |
| Ajout d'une chanson | une valeur non textuelle provoque une erreur | valeur refusée (400) |

La version 1 correspond au commit `8628c3f`, la version 2 au commit `13d7342`.

## Limites

- Les chansons ajoutées sont gardées en mémoire : elles sont perdues au redémarrage.
- Deezer ne fournit ni genre ni prix.
- Les extraits audio de Deezer expirent : la copie de secours n'en a pas.

## Documentation

- [Explication du projet et diagrammes](docs/explanation.md)
- [Explication du code](docs/code_explanation.md) (rédigée avant l'ajout des services)
- [Déroulement du Top 10](docs/workflow_top10.md)
- Diagrammes en PNG : [version 1](diagrams/version1/) et [version 2](diagrams/version2/)
