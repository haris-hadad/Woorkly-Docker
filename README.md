# Woorkly Docker

Image Docker personnalisée présentant le projet Woorkly — plateforme de réservation d'espaces de coworking.

## Structure du projet

Woorkly-Docker/
├── Dockerfile
├── .dockerignore
├── .gitignore
├── package.json
├── server.js
└── images/

## Dockerfile

Image basée sur `node:20-slim` avec un serveur Express affichant la présentation de Woorkly.

![Dockerfile](images/dockerfile.png)

## Build de l'image

```bash
docker build -t woorkly-1.0.0 .
```

![Build de l'image](images/docker-build.png)

## Lancement du conteneur

```bash
docker run -d -p 3000:3000 woorkly-1.0.0
```

![Lancement du conteneur](images/docker-run.png)

## Résultat

![Page Woorkly dans le navigateur](images/resultat.png)

## Arrêt du conteneur

```bash
docker stop <container_id>
```

![Arrêt du conteneur](images/docker-stop.png)
