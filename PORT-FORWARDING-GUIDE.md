# 🔀 Configuration Port Forwarding - Box Internet

Guide pour rediriger les ports 80 et 443 vers le Mac (au lieu du Raspberry Pi)

---

## 🎯 Objectif

Rediriger le trafic Internet vers le Mac pour permettre l'accès aux domaines :
- `proteodies.ddns.net` → Mac (port 8080 via nginx)
- `brunold.ddns.net` → Mac (port 3000 via nginx)

---

## 📊 Configuration actuelle (À MODIFIER)

### État actuel
```
Internet (port 80/443) → Raspberry Pi → Serveur Vite
                          ↓
                    Message d'erreur:
                    "Blocked request. This host is not allowed"
```

### État souhaité
```
Internet (port 80/443) → Mac (192.168.1.19) → Nginx → Reverse proxy
                                                ↓
                                    ├─ proteodies.ddns.net → port 8080
                                    └─ brunold.ddns.net → port 3000
```

---

## 🔧 Étapes de configuration

### 1. Accéder à l'interface de la box

Ouvre ton navigateur et va sur : **http://192.168.1.1/**

(Utilise tes identifiants administrateur de la box)

---

### 2. Trouver la section Port Forwarding

Cherche une section nommée :
- **"NAT/PAT"**
- **"Port Forwarding"**
- **"Redirection de ports"**
- **"NAT avancé"**

---

### 3. Modifier les règles existantes

Tu devrais trouver 2 règles qui redirigent vers le Raspberry Pi :

#### Règle actuelle - Port 80 (À MODIFIER)
```
Port externe : 80
Protocole    : TCP
IP locale    : [IP du Raspberry] (probablement 192.168.1.x)
Port local   : 80
```

**→ Modifier en :**
```
Port externe : 80
Protocole    : TCP
IP locale    : 192.168.1.19  ← (IP du Mac)
Port local   : 80
Description  : Nginx HTTP
```

#### Règle actuelle - Port 443 (À MODIFIER ou CRÉER)
```
Port externe : 443
Protocole    : TCP
IP locale    : [IP du Raspberry]
Port local   : 443
```

**→ Modifier en :**
```
Port externe : 443
Protocole    : TCP
IP locale    : 192.168.1.19  ← (IP du Mac)
Port local   : 443
Description  : Nginx HTTPS
```

---

### 4. Sauvegarder et appliquer

1. **Sauvegarde** les modifications
2. **Redémarre** la box si nécessaire (certains modèles l'exigent)
3. Attends 1-2 minutes que la box redémarre

---

## 🧪 Tester la configuration

### Test 1 : Depuis le Mac (via Internet)

```bash
# Test HTTP (devrait rediriger vers HTTPS)
curl -I http://proteodies.ddns.net/

# Devrait afficher :
# HTTP/1.1 301 Moved Permanently
# Location: https://proteodies.ddns.net/

# Test HTTPS
curl -I -k https://proteodies.ddns.net/

# Devrait afficher :
# HTTP/1.1 200 OK
# Server: nginx/1.31.10
```

### Test 2 : Depuis un navigateur

Ouvre un navigateur et va sur :
- https://proteodies.ddns.net/
- https://brunold.ddns.net/

Le navigateur affichera un avertissement de sécurité (certificat auto-signé), c'est **normal**.
Clique sur "Avancé" puis "Continuer vers le site" ou "Accepter le risque".

---

## ⚠️ Points importants

### IP Mac fixe recommandée

Pour éviter que l'IP du Mac change (via DHCP), il est recommandé de configurer une **IP statique** pour le Mac dans la box :

1. Va dans la section **"DHCP"** ou **"Réservation DHCP"**
2. Associe l'adresse MAC du Mac à l'IP **192.168.1.19**
3. L'adresse MAC du Mac est : (utilise `ifconfig en0 | grep ether`)

```bash
# Pour obtenir l'adresse MAC du Mac
ifconfig en0 | grep ether
```

### Services à arrêter sur le Raspberry Pi (optionnel)

Si tu n'utilises plus le serveur web sur le Raspberry Pi, tu peux l'arrêter pour éviter les conflits :

```bash
# SSH sur le Raspberry
ssh pi@[IP-RASPBERRY]

# Arrêter le serveur (selon ce qui tourne)
sudo systemctl stop nginx
# ou
sudo systemctl stop vite
# ou
pm2 stop all
```

---

## 🔄 Rollback - Revenir en arrière

Si tu veux revenir à la configuration précédente (Raspberry Pi) :

1. Dans la box, modifie les règles de port forwarding
2. Remets l'IP du Raspberry Pi au lieu de 192.168.1.19
3. Sauvegarde et redémarre si nécessaire

---

## 📱 Accès depuis iPad/iPhone

Une fois le port forwarding configuré, tu pourras accéder depuis n'importe où avec Internet :

**Mode Online (avec Internet) :**
- https://proteodies.ddns.net/
- https://brunold.ddns.net/

**Mode Offline (PWA proteodies) :**
- Accède une fois depuis le réseau local ou Internet
- Ajoute à l'écran d'accueil
- Fonctionne ensuite sans connexion

---

## 🔍 Résolution de problèmes

### Toujours le message "Blocked request" ?

1. Vide le cache DNS :
   ```bash
   # Sur Mac
   sudo dscacheutil -flushcache
   sudo killall -HUP mDNSResponder
   ```

2. Attends 5 minutes (propagation DNS/cache)

3. Teste avec un autre réseau (4G smartphone) pour être sûr

### Connexion refuse ?

```bash
# Vérifie que nginx tourne sur le Mac
lsof -i :80 :443

# Devrait afficher nginx
```

### Certificat invalide ?

C'est normal avec un certificat auto-signé. Pour avoir un certificat valide :
- Configure le port forwarding d'abord
- Puis suis les instructions Let's Encrypt dans NGINX-SETUP.md

---

## 🎯 Résumé des adresses IP

| Équipement | IP locale | Rôle |
|------------|-----------|------|
| **Box/Routeur** | 192.168.1.1 | Passerelle, fait le NAT |
| **Mac** | 192.168.1.19 | Nginx reverse proxy |
| **Raspberry Pi** | 192.168.1.x | Ancien serveur web (à identifier) |

---

## ✅ Checklist de configuration

- [ ] Accéder à l'interface de la box (http://192.168.1.1/)
- [ ] Trouver la section Port Forwarding/NAT
- [ ] Modifier règle port 80 : IP → 192.168.1.19
- [ ] Modifier règle port 443 : IP → 192.168.1.19
- [ ] Sauvegarder les modifications
- [ ] Redémarrer la box si nécessaire
- [ ] Attendre 2 minutes
- [ ] Tester : curl -I http://proteodies.ddns.net/
- [ ] Tester : curl -I https://proteodies.ddns.net/
- [ ] Tester dans navigateur
- [ ] Configurer IP statique pour le Mac (recommandé)

---

**Configuration créée le 27 novembre 2026**
