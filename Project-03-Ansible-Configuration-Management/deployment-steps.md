# Deployment Steps

## Step 1: Install Ansible

```bash
sudo apt update
sudo apt install ansible -y
```

Verify Installation

```bash
ansible --version
```

---

## Step 2: Generate SSH Key

```bash
ssh-keygen
```

Verify

```bash
ls -la ~/.ssh
```

---

## Step 3: Copy Public Key

```bash
cat ~/.ssh/id_ed25519.pub
```

Add the public key to the Managed Node:

```bash
nano ~/.ssh/authorized_keys
```

---

## Step 4: Test SSH Connectivity

```bash
ssh ubuntu@172.31.35.226
```

---

## Step 5: Create Project Directory

```bash
mkdir ~/ansible-project
cd ~/ansible-project
```

---

## Step 6: Create Inventory File

```bash
nano hosts
```

Inventory:

```ini
[web]
172.31.35.226
```

---

## Step 7: Start SSH Agent

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Verify:

```bash
ssh-add -l
```

---

## Step 8: Verify Ansible Connectivity

```bash
ansible web -i hosts -m ping -u ubuntu
```

Expected:

```json
{
  "ping": "pong"
}
```

---

## Step 9: Create HTML Page

```bash
nano index.html
```

---

## Step 10: Create Playbook

```bash
nano nginx.yml
```

---

## Step 11: Execute Playbook

```bash
ansible-playbook -i hosts nginx.yml -u ubuntu
```

Output:

```text
PLAY RECAP
172.31.35.226 : ok=3 changed=1 failed=0
```

---

## Step 12: Verify Nginx

```bash
sudo systemctl status nginx
```

---

## Step 13: Access Application

Open Browser:

```text
http://<Public-IP>
```

Expected Output:

```text
Deployed using Ansible
Created by Aman
```

Deployment Successful.
