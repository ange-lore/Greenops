# Script pour pousser les images sur Docker Hub

$DOCKER_USER = "angemadjiobou" # <--- REMPLACEZ CECI

Write-Host "--- Connexion à Docker Hub ---" -ForegroundColor Cyan
docker login

Write-Host "--- Tag des images ---" -ForegroundColor Yellow
# On crée un tag qui inclut votre nom d'utilisateur Docker Hub
docker tag greenops-auth-service:latest ${DOCKER_USER}/greenops-auth-service:latest
docker tag greenops-api-gateway:latest ${DOCKER_USER}/greenops-api-gateway:latest
docker tag greenops-api1-service:latest ${DOCKER_USER}/greenops-api1-service:latest
docker tag greenops-frontend:latest ${DOCKER_USER}/greenops-frontend:latest

Write-Host "--- Push des images ---" -ForegroundColor Green
docker push ${DOCKER_USER}/greenops-auth-service:latest
docker push ${DOCKER_USER}/greenops-api-gateway:latest
docker push ${DOCKER_USER}/greenops-api1-service:latest
docker push ${DOCKER_USER}/greenops-frontend:latest

Write-Host "--- Terminé ! ---" -ForegroundColor Cyan
