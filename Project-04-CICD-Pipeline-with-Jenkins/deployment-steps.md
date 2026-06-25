# Deployment Steps - Project 4 CI/CD Pipeline with Jenkins

## Step 1: Launch AWS EC2 Instance

Launch an Ubuntu EC2 instance with the following ports open:

| Port | Purpose     |
| ---- | ----------- |
| 22   | SSH         |
| 8080 | Jenkins     |
| 3000 | Application |

---

## Step 2: Connect to EC2

```bash
ssh -i your-key.pem ubuntu@YOUR_PUBLIC_IP
```

---

## Step 3: Install Java

```bash
sudo apt update
sudo apt install openjdk-21-jdk -y
```

Verify:

```bash
java --version
```

---

## Step 4: Install Jenkins

```bash
curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc > /dev/null
```

```bash
echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/ | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
```

```bash
sudo apt update
sudo apt install jenkins -y
```

Start Jenkins:

```bash
sudo systemctl enable jenkins
sudo systemctl start jenkins
```

Check status:

```bash
sudo systemctl status jenkins
```

---

## Step 5: Install Docker

```bash
sudo apt update
sudo apt install docker.io -y
```

Start Docker:

```bash
sudo systemctl enable docker
sudo systemctl start docker
```

Verify:

```bash
docker --version
```

---

## Step 6: Configure Docker Permissions

Add Ubuntu user:

```bash
sudo usermod -aG docker ubuntu
```

Add Jenkins user:

```bash
sudo usermod -aG docker jenkins
```

Restart Jenkins:

```bash
sudo systemctl restart jenkins
```

Reconnect to the EC2 instance.

Verify:

```bash
docker ps
```

---

## Step 7: Access Jenkins

Open:

```text
http://PUBLIC_IP:8080
```

Get the initial password:

```bash
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```

Install suggested plugins and create an admin user.

---

## Step 8: Install Jenkins Plugins

Install:

* Git
* GitHub
* Docker
* Docker Pipeline
* Pipeline

Restart Jenkins if required.

---

## Step 9: Create GitHub Repository

Create a repository named:

```text
simple-jenkins-project
```

Project structure:

```text
simple-jenkins-project/
│
├── app/
│   ├── index.js
│   └── package.json
│
├── screenshots/
├── Dockerfile
├── Jenkinsfile
├── README.md
└── deployment-steps.md
```

Push the code to GitHub.

---

## Step 10: Create Jenkins Pipeline Job

Jenkins Dashboard

→ New Item

→ Pipeline

Name:

```text
simple-jenkins-pipeline
```

---

## Step 11: Configure Pipeline

Pipeline Definition:

```text
Pipeline script from SCM
```

SCM:

```text
Git
```

Repository URL:

```text
https://github.com/YOUR_USERNAME/simple-jenkins-project.git
```

Branch:

```text
*/main
```

Script Path:

```text
Jenkinsfile
```

Save the configuration.

---

## Step 12: Jenkinsfile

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

## Step 13: Build the Pipeline

Click:

```text
Build Now
```

Verify that all stages complete successfully.

---

## Step 14: Verify Docker Deployment

Check running containers:

```bash
docker ps
```

Check Docker images:

```bash
docker images
```

---

## Step 15: Access the Application

Open:

```text
http://PUBLIC_IP:3000
```

Expected Output:

```text
Hello from Jenkins CI/CD Pipeline!
```

---

## Project Workflow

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

## Result

Successfully implemented a CI/CD pipeline using Jenkins, Docker, GitHub, and AWS EC2. The pipeline automatically builds and deploys the application whenever changes are pushed to the repository.
