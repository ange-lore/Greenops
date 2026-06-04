# GreenOps Platform - Guide complet du projet (Docker & Kubernetes)

## 📌 Introduction
Ce document explique étape par étape comment réaliser le projet GreenOps Platform basé sur une architecture microservices conteneurisée avec Docker puis orchestrée avec Kubernetes.

---

# 🧱 1. Architecture du projet

## Objectif
Construire une plateforme composée de plusieurs services indépendants.

### Composants :
- Frontend (React)
- Reverse Proxy (Nginx)
- API Gateway
- Services backend (Auth, API1, API2, API3)
- PostgreSQL (base de données)
- Redis (cache)
- Monitoring (Prometheus, Grafana)

---

# ⚙️ 2. Phase 1 — Docker

## Étape 1 : Structure du projet

Créer une organisation claire :

```
greenops/
├── frontend/
├── api-gateway/
├── auth-service/
├── nginx/
├── docker-compose.yml
```

---

## Étape 2 : Dockerfile

Exemple pour un service Node.js :

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "index.js"]
```

---

## Étape 3 : Docker Compose

```yaml
version: '3.9'
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"

  api-gateway:
    build: ./api-gateway

  auth-service:
    build: ./auth-service

  postgres:
    image: postgres

  redis:
    image: redis

  nginx:
    image: nginx
    ports:
      - "80:80"
```

---

## Étape 4 : Lancer le projet

```bash
docker-compose up -d
```

---

# 📊 3. Monitoring

Ajouter :

- Prometheus → collecte des métriques
- Grafana → visualisation

---

# ☸️ 4. Phase 2 — Kubernetes

## Étape 1 : Créer un cluster

Avec Minikube :

```bash
minikube start
```

---

## Étape 2 : Déploiement

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: auth
spec:
  replicas: 2
```

---

## Étape 3 : Service

```yaml
kind: Service
```

---

## Étape 4 : Ingress

Expose les services.

---

## Étape 5 : Secrets

Stocker les mots de passe.

---

# 🔐 5. Bonnes pratiques

- Ne jamais mettre les mots de passe dans Git
- Utiliser des variables d'environnement
- Isoler les services

---

# 🎤 6. Préparation soutenance

## À expliquer :
- Architecture microservices
- Docker Compose
- Kubernetes
- Monitoring

---

# ✅ Conclusion

Ce projet permet de maîtriser Docker, Kubernetes et l'architecture moderne.
