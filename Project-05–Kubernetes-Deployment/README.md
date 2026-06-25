# Project 05 - Kubernetes Deployment

## Overview

This project demonstrates how to deploy a Dockerized Node.js application on a local Kubernetes cluster using Docker Desktop Kubernetes.

The project covers core Kubernetes concepts including:

* Pods
* Deployments
* ReplicaSets
* Services
* Scaling
* Rolling Updates
* Rollbacks

---

## Architecture

```text
Node.js Application
        ↓
Docker Image
        ↓
Kubernetes Deployment
        ↓
ReplicaSet
        ↓
NodePort Service
        ↓
Browser Access
```

---

## Project Structure

```text
Project-05-Kubernetes-Deployment
│
├── app
│   ├── app.js
│   ├── package.json
│   └── Dockerfile
│
├── k8s
│   ├── deployment.yaml
│   └── service.yaml
│
├── deployment.md
└── README.md
```

---

## Technologies Used

* Node.js
* Express.js
* Docker
* Kubernetes
* Docker Desktop
* kubectl

---

## Kubernetes Components Used

### Deployment

Manages application pods and ensures desired replicas remain available.

### ReplicaSet

Maintains the specified number of pod replicas.

### Service

Exposes the application using a NodePort service.

### Pod

Smallest deployable Kubernetes unit containing the application container.

---

## Features Implemented

* Dockerized Node.js Application
* Kubernetes Deployment
* NodePort Service
* Replica Scaling
* Rolling Updates
* Rollback Deployment
* Pod Monitoring
* Application Logging

---

## Commands Used

### Build Docker Image

```bash
docker build -t k8s-app:v1 .
```

### Deploy Application

```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

### View Resources

```bash
kubectl get pods
kubectl get deployments
kubectl get svc
```

### Scale Application

```bash
kubectl scale deployment k8s-app-deployment --replicas=4
```

### View Logs

```bash
kubectl logs <pod-name>
```

### Rolling Update

```bash
kubectl apply -f deployment.yaml
kubectl rollout status deployment/k8s-app-deployment
```

### Rollback

```bash
kubectl rollout undo deployment/k8s-app-deployment --to-revision=1
```

---

## Learning Outcomes

After completing this project, I gained hands-on experience with:

* Kubernetes Architecture
* Pod Management
* Deployments and ReplicaSets
* Service Exposure
* Application Scaling
* Rolling Updates
* Rollback Strategies
* Kubernetes Troubleshooting

---

## Screenshots

### Kubernetes Pods

Add screenshot here.

### Kubernetes Deployments

Add screenshot here.

### Kubernetes Services

Add screenshot here.

### Application Running

Add screenshot here.

### Rollout History

Add screenshot here.

---

## Author

Aman
Aspiring DevOps Engineer
