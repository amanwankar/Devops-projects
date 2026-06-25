# Kubernetes Deployment Guide

## Step 1 - Verify Kubernetes Cluster

```bash
kubectl get nodes
```

Expected:

```text
desktop-control-plane   Ready
```

---

## Step 2 - Build Docker Image

Navigate to the application directory.

```bash
docker build -t k8s-app:v1 .
```

Verify image:

```bash
docker images
```

---

## Step 3 - Create Deployment

Apply deployment configuration.

```bash
kubectl apply -f deployment.yaml
```

Verify deployment:

```bash
kubectl get deployments
```

Verify pods:

```bash
kubectl get pods
```

---

## Step 4 - Create Service

Apply service configuration.

```bash
kubectl apply -f service.yaml
```

Verify service:

```bash
kubectl get svc
```

---

## Step 5 - Access Application

Open browser:

```text
http://localhost:30080
```

Expected output:

```text
Hello from Kubernetes Project 05!
```

---

## Step 6 - Scale Application

Increase replicas:

```bash
kubectl scale deployment k8s-app-deployment --replicas=4
```

Verify:

```bash
kubectl get pods
```

---

## Step 7 - Perform Rolling Update

Update application code.

Build new image:

```bash
docker build -t k8s-app:v2 .
```

Update deployment image:

```yaml
image: k8s-app:v2
```

Apply deployment:

```bash
kubectl apply -f deployment.yaml
```

Verify rollout:

```bash
kubectl rollout status deployment/k8s-app-deployment
```

---

## Step 8 - Check Rollout History

```bash
kubectl rollout history deployment/k8s-app-deployment
```

Example:

```text
REVISION  CHANGE-CAUSE
1
2
```

---

## Step 9 - Rollback Deployment

```bash
kubectl rollout undo deployment/k8s-app-deployment --to-revision=1
```

Verify rollback:

```bash
kubectl rollout history deployment/k8s-app-deployment
```

---

## Step 10 - Cleanup Resources

Delete deployment:

```bash
kubectl delete deployment k8s-app-deployment
```

Delete service:

```bash
kubectl delete service k8s-app-service
```

Verify:

```bash
kubectl get all
```

---

## Troubleshooting

### ErrImageNeverPull

Cause:

```text
Container image not available in Kubernetes runtime.
```

Solution:

```yaml
imagePullPolicy: IfNotPresent
```

Reapply deployment.

---

### ImagePullBackOff

Verify image name and tag.

```bash
docker images
```

Ensure deployment image matches Docker image.

---

### Pod Not Starting

Inspect pod:

```bash
kubectl describe pod <pod-name>
```

Check logs:

```bash
kubectl logs <pod-name>
```
