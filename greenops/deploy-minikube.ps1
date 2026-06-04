# Minikube Automation Script - GreenOps Platform

Write-Host "--- Starting Docker builds ---" -ForegroundColor Cyan

# 1. Build images
docker build -t greenops-auth-service:latest ./auth-service
docker build -t greenops-api-gateway:latest ./api-gateway
docker build -t greenops-api1-service:latest ./services/api1
docker build -t greenops-frontend:latest ./frontend

Write-Host "--- Loading images into Minikube (this may take a few minutes) ---" -ForegroundColor Yellow

# 2. Load into Minikube
minikube image load greenops-auth-service:latest
minikube image load greenops-api-gateway:latest
minikube image load greenops-api1-service:latest
minikube image load greenops-frontend:latest

Write-Host "--- Images loaded successfully ---" -ForegroundColor Green

Write-Host "--- Applying Kubernetes manifests ---" -ForegroundColor Cyan

# 3. Apply manifests
kubectl apply -f kubernetes/namespace.yaml
kubectl apply -f kubernetes/configmap.yaml
kubectl apply -f kubernetes/secrets.yaml
kubectl apply -f kubernetes/postgres.yaml
kubectl apply -f kubernetes/redis.yaml
kubectl apply -f kubernetes/auth-service.yaml
kubectl apply -f kubernetes/api1-service.yaml
kubectl apply -f kubernetes/api-gateway.yaml
kubectl apply -f kubernetes/frontend.yaml
kubectl apply -f kubernetes/ingress.yaml
kubectl apply -f kubernetes/hpa.yaml

Write-Host "--- Deployment Finished! Check pods status with: kubectl get pods -n greenops ---" -ForegroundColor Green
