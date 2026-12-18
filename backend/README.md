# Voisinator — Backend

Voisinator est une application permettant aux utilisateurs de découvrir,
créer et rejoindre des événements de proximité. Le backend fournit une API
REST développée avec Node.js, Express et PostgreSQL.

## Prérequis

- Docker et Docker Compose installés.
- Bruno pour exécuter la collection de tests.
- Node.js et npm uniquement pour les commandes npm facultatives exécutées
  en local.

## Installation et démarrage

1. Décompresser l'archive de remise.
2. Ouvrir un terminal à la racine du dossier `remise_backend`,
   où se trouve le fichier `compose.yml`.
3. Lancer les services :
```bash
docker compose up
```

Le fichier `backend_remise/.env` contient les variables d'environnement nécessaires
à la configuration de l'application. Dans les conteneurs, les paramètres
de connexion à PostgreSQL sont adaptés par la configuration Compose.

## Accès à l'API

| Ressource             | URL                              |
| --------------------- | -------------------------------- |
| API V1                | `http://localhost:3001/api/v1`   |
| API V2                | `http://localhost:3001/api/v2`   |
| Documentation Swagger | `http://localhost:3001/api-docs` |
| Images                | `http://localhost:3001/uploads/` |

La V2 propose notamment un nouveau format de réponse pour getAllUsers `GET /user`,
tout en conservant la V1 accessible.

Les identifiants des comptes administrateur et utilisateur sont disponibles
dans `login.txt`.

## Initialisation et réinitialisation de la base de données

Le script `backend_remise/src/scripts/JS/initDB.js` exécute le fichier SQL
`backend_remise/src/scripts/SQL/initDB.sql`. Celui-ci recrée les tables et insère
les données de test.

Pour réinitialiser la base avant une série de tests, depuis la racine
du projet :

```bash
cd backend_remise
npm run cleandb
cd ..
docker compose up
```

Attention : cette opération supprime les données existantes et les remplace
par les données initiales. Le script `npm run cleandb` arrête également le
service API ; il est donc nécessaire de le redémarrer ensuite.

Le script `npm start`, exécuté depuis `backend_remise`, permet également de
réinitialiser la base puis de démarrer les services en arrière-plan.

## Tests Bruno

1. Réinitialiser la base de données pour repartir des données de test initiales.
2. Vérifier que les services Docker sont démarrés.
3. Ouvrir la collection `bruno_request` dans Bruno.
4. Sélectionner l'environnement `dev`.
5. lancer la collection.

## Arrêt des services

Depuis la racine du projet :

```bash
docker compose stop
```

Cette commande arrête les conteneurs sans les supprimer et conserve
les données de la base.

## Utilisation de l'intelligence artificielle

Ce README a été généré à l'aide d'une intelligence artificielle à partir
du code source et des consignes du projet.