# Project-02: Dockerized Node.js Application

## Introduction

This is my second DevOps project. In this project, I learned how to containerize a Node.js application using Docker. I created a simple web application, built a Docker image, ran it inside a container, and pushed the image to Docker Hub.

---

## Tools Used

* Node.js
* Express.js
* Docker
* Docker Hub
* GitHub

---

## Project Structure

```text
Project-02-Dockerized-Application/
│
├── screenshots/
├── app.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
└── README.md
```

---

## Application Code

### app.js

```javascript
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("<h1>Docker Project by Aman Wankar</h1>");
});

app.listen(3000, () => {
    console.log("Server running on port 3000 🚀");
});
```

---

## Dockerfile

```dockerfile
FROM node:18

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

---

## Steps I Followed

### Step 1: Install Dependencies

```bash
npm install
```

This command installed Express and created the node_modules folder.

---

### Step 2: Run Application Locally

```bash
node app.js
```

Then I opened:

```text
http://localhost:3000
```

to verify the application was working.

---

### Step 3: Build Docker Image

```bash
docker build -t node-app:v1 .
```

This command created a Docker image named node-app with version v1.

---

### Step 4: Verify Image

```bash
docker images
```

Used to check whether the image was created successfully.

---

### Step 5: Run Docker Container

```bash
docker run -d -p 3000:3000 --name node-container node-app:v1
```

This command created and started a container from the image.

---

### Step 6: Check Running Containers

```bash
docker ps
```

Used to see all running containers.

---

### Step 7: Check Logs

```bash
docker logs node-container
```

Output:

```text
Server running on port 3000 🚀
```

---

### Step 8: Push Image to Docker Hub

Login:

```bash
docker login
```

Tag image:

```bash
docker tag node-app:v1 amanwankar18/node-app:v1
```

Push image:

```bash
docker push amanwankar18/node-app:v1
```

---

## Screenshots

### Application Running

This screenshot shows the Node.js application successfully running inside a Docker container and accessible through the browser.

![Application Running](screenshot/docker-app-running.png)

---

### Docker Commands

This screenshot shows the Docker commands used to build the image, create the container, and verify the running application.

![Docker Commands](screenshot/docker-commands.png)

---

### Docker Hub Push

This screenshot shows the successful Docker Hub login, image tagging, and image push process.

![Docker Hub Push](screenshot/docker-pull.png)

---

## What I Learned

* What Docker is and why it is used
* Difference between Docker Image and Container
* How to write a Dockerfile
* How to build Docker images
* How to run containers
* How to check logs and manage containers
* How to push images to Docker Hub

---

## Docker Commands Used

```bash
npm install
node app.js

docker build -t node-app:v1 .
docker images

docker run -d -p 3000:3000 --name node-container node-app:v1

docker ps
docker logs node-container

docker stop node-container
docker start node-container

docker login
docker tag node-app:v1 amanwankar18/node-app:v1
docker push amanwankar18/node-app:v1
```

---

## Conclusion

This project helped me understand the basics of Docker and containerization. I learned how to package an application into a Docker image and run it inside a container. This is an important skill for DevOps and Cloud Engineering roles.

### Author

Aman Wankar
