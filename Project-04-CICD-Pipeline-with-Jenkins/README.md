# Project 4 - CI/CD Pipeline with Jenkins

## Overview

This project demonstrates a complete CI/CD (Continuous Integration and Continuous Deployment) pipeline using Jenkins, Docker, GitHub, and AWS EC2.

The pipeline automatically fetches code from GitHub, builds a Docker image, deploys a Docker container, and makes the application available on a public EC2 instance.

---

## Architecture

```text
Developer
    ↓
GitHub Repository
    ↓
Jenkins Pipeline
    ↓
Docker Image Build
    ↓
Docker Container Deployment
    ↓
Application Live on AWS EC2
```

---

## Tech Stack

* AWS EC2
* Ubuntu Linux
* Jenkins
* Docker
* Git
* GitHub
* Node.js

---

## Project Structure

```text
Project-04-CICD-Pipeline-with-Jenkins/
│
├── app/
│   ├── index.js
│   └── package.json
│
├── screenshots/
│
├── Dockerfile
├── Jenkinsfile
├── README.md
└── deployment-steps.md
```

---

## Application Code

### index.js

Simple Node.js application that runs on port 3000 and displays a welcome message.

### package.json

Contains application metadata and startup scripts.

---

## Docker Configuration

### Dockerfile

```dockerfile
FROM node:20

WORKDIR /app

COPY app/ .

EXPOSE 3000

CMD ["node", "index.js"]
```

---

## Jenkins Pipeline

### Jenkinsfile

```groovy
pipeline {
    agent any

    stages {

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t node-cicd-app .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                docker rm -f node-cicd-app || true

                docker run -d \
                --name node-cicd-app \
                -p 3000:3000 \
                node-cicd-app
                '''
            }
        }
    }
}
```

---

## Jenkins Setup

1. Launch AWS EC2 Instance
2. Install Java
3. Install Jenkins
4. Install Docker
5. Add Jenkins user to Docker group
6. Install Jenkins plugins
7. Connect Jenkins with GitHub repository
8. Create Pipeline Job
9. Configure Jenkinsfile from SCM
10. Build and deploy application

---

## Key Commands

### Docker

```bash
docker build -t node-cicd-app .
docker images
docker ps
docker logs node-cicd-app
```

### Jenkins

```bash
sudo systemctl status jenkins
sudo systemctl restart jenkins
```

### Git

```bash
git add .
git commit -m "Updated project"
git push origin main
```

---

## Screenshots

Add the following screenshots to the screenshots folder:

* EC2 Instance Running
* Jenkins Dashboard
* Jenkins Pipeline Configuration
* Successful Build
* GitHub Repository
* Docker Images
* Docker Containers
* Application Running in Browser
* Jenkins Console Output

---

## Learning Outcomes

* Continuous Integration (CI)
* Continuous Deployment (CD)
* Jenkins Pipeline Automation
* Docker Image Creation
* Docker Container Deployment
* GitHub Integration
* AWS EC2 Management
* DevOps Workflow Implementation

---

## Project Outcome

Successfully built and deployed a CI/CD pipeline that automatically fetches source code from GitHub, builds a Docker image, deploys a container, and serves the application on AWS EC2 using Jenkins automation.

---

## Author

Aman Wankar

Aspiring DevOps Engineer | AWS | Docker | Jenkins | Terraform | Kubernetes
