# 🌿 GreenOps Platform

GreenOps Platform est une application SaaS basée sur une architecture microservices moderne, conçue pour être scalable, sécurisée et facile à monitorer.

## 🏗️ Architecture

L'application est composée des services suivants :

- **Frontend** : React (Nginx)
- **Reverse Proxy** : Nginx (Centralise l'accès au frontend et aux APIs)
- **API Gateway** : Node.js (Routage et validation JWT)
- **Auth Service** : Node.js (Gestion des utilisateurs et authentification JWT)
- **API1 Service** : Node.js (Exemple de service métier avec PostgreSQL et Redis)
- **Base de données** : PostgreSQL
- **Cache** : Redis
- **Monitoring** : Prometheus & Grafana

### Schéma de flux
`Utilisateur -> Nginx -> Frontend / API Gateway -> Auth Service / API1 Service`

---

## 🚀 Phase 1 : Docker Compose (Local)

### Prérequis
- Docker & Docker Compose installés.

### Lancement
1. Se positionner dans le dossier `greenops/`.
2. Lancer les services :
   ```bash
   docker-compose up -d --build
   ```
3. Accéder à l'application : `http://localhost`.
4. Accéder à Grafana : `http://localhost:3001` (login: `admin`/`admin`).

---

## ☸️ Phase 2 : Kubernetes

### Prérequis
- Un cluster Kubernetes (ex: Minikube).
- `kubectl` configuré.

### Déploiement
1. Créer le namespace et les configurations :
   ```bash
   kubectl apply -f kubernetes/namespace.yaml
   kubectl apply -f kubernetes/configmap.yaml
   kubectl apply -f kubernetes/secrets.yaml
   ```
2. Déployer les bases de données :
   ```bash
   kubectl apply -f kubernetes/postgres.yaml
   kubectl apply -f kubernetes/redis.yaml
   ```
3. Déployer les microservices :
   ```bash
   kubectl apply -f kubernetes/auth-service.yaml
   kubectl apply -f kubernetes/api1-service.yaml
   kubectl apply -f kubernetes/api-gateway.yaml
   kubectl apply -f kubernetes/frontend.yaml
   ```
4. Exposer via Ingress :
   ```bash
   kubectl apply -f kubernetes/ingress.yaml
   ```
5. (Optionnel) Activer l'autoscaling :
   ```bash
   kubectl apply -f kubernetes/hpa.yaml
   ```

---

## 🔐 Sécurité & Bonnes Pratiques
- **Multi-stage builds** : Images Docker légères et sécurisées.
- **Least Privilege** : Utilisation de l'utilisateur `node` dans les conteneurs.
- **Secrets Kubernetes** : Gestion sécurisée des clés JWT et mots de passe.
- **Liveness/Readiness Probes** : Assurent la haute disponibilité des services.
- **Isolément réseau** : Utilisation de réseaux dédiés dans Docker Compose.

---

## 📊 Monitoring
- **Prometheus** : Scrape automatiquement les endpoints `/metrics` de chaque service.
- **Grafana** : Pré-configuré avec Prometheus comme source de données
