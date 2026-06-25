## Screenshots

### 1. EC2 Instances Created

![EC2 Instances](screenshots/ec2-instances.png)

Description:

* Created Ansible Control Node and Managed Node on AWS EC2.
* Configured networking and security groups.

---

### 2. SSH Key Generation

![SSH Key Generation](screenshots/ssh-keygen.png)

Description:

* Generated SSH key pair using `ssh-keygen`.
* Configured passwordless authentication between nodes.

---

### 3. Worker Node Connectivity

![Worker Node](screenshots/worker-node.png)

Description:

* Successfully connected from Control Node to Managed Node using SSH.

---

### 4. Ansible Ping Verification

![Ansible Ping](screenshots/ansible-web-ping.png)

Description:

* Verified connectivity using the Ansible Ping module.
* Received successful `pong` response.

---

### 5. Ansible Playbook

![Ansible Playbook](screenshots/ansible-playbook.png)

Description:

* Created and executed an Ansible Playbook.
* Automated Nginx installation and configuration.

---

### 6. Nginx Web Server Deployment

![Nginx Web](screenshots/nginx-web.png)

Description:

* Confirmed Nginx service is running on the managed node.
* Validated web server deployment.

---

### 7. Custom Website Deployment

![Custom Website](screenshots/website-web.png)

Description:

* Deployed a custom HTML webpage using Ansible.
* Verified successful deployment through browser access.

---

## Project Output

The project successfully automated:

* SSH Authentication Setup
* Inventory Management
* Ansible Configuration Management
* Nginx Installation
* Website Deployment
* Infrastructure Automation on AWS EC2

### Final Result

Custom website deployed automatically using Ansible Playbooks on AWS EC2 infrastructure.
