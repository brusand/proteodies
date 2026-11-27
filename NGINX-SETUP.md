# 🔒 Configuration Nginx - Reverse Proxy

Configuration du reverse proxy nginx pour 3 domaines :
- `proteodies.ddns.net` → Serveur proteodies (port 8080)
- `brunold.ddns.net` → Serveur gsgui (port 3000)
- `calounette.ddns.net` → Serveur Raspberry Pi (192.168.1.21:3000)

---

## ✅ Configuration actuelle

### Ports
- **Port 80 (HTTP)** : Redirection automatique vers HTTPS
- **Port 443 (HTTPS)** : Reverse proxy basé sur le domaine
  - `proteodies.ddns.net` → `localhost:8080` (serveur proteodies Node.js)
  - `brunold.ddns.net` → `localhost:3000` (serveur gsgui Vite/React)
  - `calounette.ddns.net` → `192.168.1.21:3000` (serveur Raspberry Pi)

### Domaines
- **DNS proteodies** : `proteodies.ddns.net` → `92.170.126.236`
- **DNS brunold** : `brunold.ddns.net` → `92.170.126.236`
- **DNS calounette** : `calounette.ddns.net` → `92.170.126.236`
- **Certificats SSL** : Auto-signés (valides 365 jours)

---

## 📂 Fichiers de configuration

### Fichier principal
```
/opt/homebrew/etc/nginx/nginx.conf
```

### Configurations reverse proxy
```
/opt/homebrew/etc/nginx/servers/proteodies.conf  # proteodies.ddns.net → localhost:8080
/opt/homebrew/etc/nginx/servers/brunold.conf     # brunold.ddns.net → localhost:3000
/opt/homebrew/etc/nginx/servers/calounette.conf  # calounette.ddns.net → 192.168.1.21:3000
```

### Certificats SSL
```
# Proteodies
/opt/homebrew/etc/nginx/ssl/proteodies.crt
/opt/homebrew/etc/nginx/ssl/proteodies.key

# Brunold (gsgui)
/opt/homebrew/etc/nginx/ssl/brunold.crt
/opt/homebrew/etc/nginx/ssl/brunold.key

# Calounette (Raspberry Pi)
/opt/homebrew/etc/nginx/ssl/calounette.crt
/opt/homebrew/etc/nginx/ssl/calounette.key
```

### Logs
```
# Proteodies
/opt/homebrew/var/log/nginx/proteodies_access.log
/opt/homebrew/var/log/nginx/proteodies_ssl_access.log
/opt/homebrew/var/log/nginx/proteodies_error.log
/opt/homebrew/var/log/nginx/proteodies_ssl_error.log

# Brunold (gsgui)
/opt/homebrew/var/log/nginx/brunold_access.log
/opt/homebrew/var/log/nginx/brunold_ssl_access.log
/opt/homebrew/var/log/nginx/brunold_error.log
/opt/homebrew/var/log/nginx/brunold_ssl_error.log

# Calounette (Raspberry Pi)
/opt/homebrew/var/log/nginx/calounette_access.log
/opt/homebrew/var/log/nginx/calounette_ssl_access.log
/opt/homebrew/var/log/nginx/calounette_error.log
/opt/homebrew/var/log/nginx/calounette_ssl_error.log
```

---

## 🚀 Démarrage

### 1. Démarrer les serveurs backend

**Serveur proteodies** (port 8080) :
```bash
cd /Users/bruno/proteodies
npm start
```

**Serveur gsgui** (port 3000) :
```bash
cd /Users/bruno/gsgui
# Vérifier qu'il tourne déjà ou le démarrer selon ta config
```

### 2. Démarrer nginx
```bash
brew services start nginx
```

### 3. Vérifier les services
```bash
# Vérifier nginx
lsof -i :80
lsof -i :443

# Vérifier les backends
lsof -i :8080  # Proteodies
lsof -i :3000  # Gsgui
```

---

## 🌐 Accès

### Local
- **HTTP** : http://localhost/ (redirige vers HTTPS)
- **HTTPS** : https://localhost/
- **Direct** : http://localhost:8080/

### Réseau local
- **HTTPS** : https://192.168.1.19/

### Internet (si port forwarding configuré)

**Proteodies :**
- **HTTP** : http://proteodies.ddns.net/ (redirige vers HTTPS)
- **HTTPS** : https://proteodies.ddns.net/

**Gsgui :**
- **HTTP** : http://brunold.ddns.net/ (redirige vers HTTPS)
- **HTTPS** : https://brunold.ddns.net/

**Raspberry Pi (Calounette) :**
- **HTTP** : http://calounette.ddns.net/ (redirige vers HTTPS)
- **HTTPS** : https://calounette.ddns.net/

⚠️ **Note** : Les certificats étant auto-signés, le navigateur affichera un avertissement de sécurité. C'est normal pour des certificats auto-signés.

---

## 🔧 Commandes utiles

### Nginx
```bash
# Démarrer
brew services start nginx

# Arrêter
brew services stop nginx

# Redémarrer
brew services restart nginx

# Tester la configuration
/opt/homebrew/bin/nginx -t

# Recharger la config (sans downtime)
/opt/homebrew/bin/nginx -s reload
```

### Logs en temps réel
```bash
# Access logs HTTPS - Proteodies
tail -f /opt/homebrew/var/log/nginx/proteodies_ssl_access.log

# Access logs HTTPS - Brunold
tail -f /opt/homebrew/var/log/nginx/brunold_ssl_access.log

# Error logs - Proteodies
tail -f /opt/homebrew/var/log/nginx/proteodies_ssl_error.log

# Error logs - Brunold
tail -f /opt/homebrew/var/log/nginx/brunold_ssl_error.log
```

---

## 🔐 Passer à Let's Encrypt (certificat valide)

Le certificat actuel est auto-signé. Pour obtenir un certificat Let's Encrypt reconnu :

### Prérequis
1. Le port 80 doit être accessible depuis Internet
2. Le domaine `proteodies.ddns.net` doit pointer vers ton IP publique
3. Configurer le port forwarding sur ta box :
   - Port externe 80 → IP Mac interne : port 80
   - Port externe 443 → IP Mac interne : port 443

### Commande certbot

**Pour proteodies.ddns.net :**
```bash
# Arrêter nginx temporairement
brew services stop nginx

# Générer le certificat Let's Encrypt
sudo certbot certonly --standalone -d proteodies.ddns.net

# Redémarrer nginx
brew services start nginx
```

**Pour brunold.ddns.net :**
```bash
# Arrêter nginx temporairement
brew services stop nginx

# Générer le certificat Let's Encrypt
sudo certbot certonly --standalone -d brunold.ddns.net

# Redémarrer nginx
brew services start nginx
```

### Modifier les configurations nginx

**Éditer `/opt/homebrew/etc/nginx/servers/proteodies.conf` :**
```nginx
ssl_certificate /etc/letsencrypt/live/proteodies.ddns.net/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/proteodies.ddns.net/privkey.pem;
```

**Éditer `/opt/homebrew/etc/nginx/servers/brunold.conf` :**
```nginx
ssl_certificate /etc/letsencrypt/live/brunold.ddns.net/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/brunold.ddns.net/privkey.pem;
```

### Redémarrer nginx
```bash
brew services restart nginx
```

### Auto-renouvellement
Let's Encrypt expire tous les 90 jours. Configurer le renouvellement automatique :

```bash
# Tester le renouvellement
sudo certbot renew --dry-run

# Ajouter au crontab (s'exécute tous les jours à 3h)
sudo crontab -e

# Ajouter cette ligne :
0 3 * * * certbot renew --quiet --post-hook "brew services restart nginx"
```

---

## 🔍 Résolution de problèmes

### Nginx ne démarre pas
```bash
# Vérifier la configuration
/opt/homebrew/bin/nginx -t

# Vérifier les logs d'erreur
cat /opt/homebrew/var/log/nginx/error.log
```

### Port 80/443 déjà utilisé
```bash
# Identifier le processus
lsof -i :80
lsof -i :443

# Tuer le processus si nécessaire
kill -9 <PID>
```

### Les serveurs backend ne répondent pas

**Serveur proteodies (port 8080) :**
```bash
# Vérifier qu'il tourne
lsof -i :8080

# Si absent, le redémarrer
cd /Users/bruno/proteodies
npm start
```

**Serveur gsgui (port 3000) :**
```bash
# Vérifier qu'il tourne
lsof -i :3000

# Si absent, le redémarrer selon ta config gsgui
```

### HTTPS ne fonctionne pas
```bash
# Vérifier les permissions des certificats
ls -la /opt/homebrew/etc/nginx/ssl/

# Regénérer si nécessaire - Proteodies
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /opt/homebrew/etc/nginx/ssl/proteodies.key \
  -out /opt/homebrew/etc/nginx/ssl/proteodies.crt \
  -subj "/C=FR/ST=France/L=Paris/O=Proteodies/CN=proteodies.ddns.net"

# Regénérer si nécessaire - Brunold
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /opt/homebrew/etc/nginx/ssl/brunold.key \
  -out /opt/homebrew/etc/nginx/ssl/brunold.crt \
  -subj "/C=FR/ST=France/L=Paris/O=GSGUI/CN=brunold.ddns.net"
```

---

## 📊 Architecture

```
Internet
    ↓
Port 80/443 (sur Mac 192.168.1.19)
    ↓
Nginx (reverse proxy basé sur domaine)
    ↓
    ├─ proteodies.ddns.net → localhost:8080
    │       ↓
    │  Serveur Node.js (proteodies)
    │       ↓
    │  /Users/bruno/proteodies/public/
    │
    ├─ brunold.ddns.net → localhost:3000
    │       ↓
    │  Serveur gsgui (Vite/React)
    │       ↓
    │  /Users/bruno/gsgui/web-ui/
    │
    └─ calounette.ddns.net → 192.168.1.21:3000
            ↓
       Serveur Raspberry Pi
```

---

## 🎯 Statut des services

Pour vérifier que tout fonctionne :

```bash
# Nginx
brew services list | grep nginx

# Backends
lsof -i :8080  # Proteodies
lsof -i :3000  # Gsgui

# Test HTTP → HTTPS redirect - Proteodies
curl -I -H "Host: proteodies.ddns.net" http://localhost/

# Test HTTPS - Proteodies
curl -I -k -H "Host: proteodies.ddns.net" https://localhost/

# Test HTTP → HTTPS redirect - Brunold
curl -I -H "Host: brunold.ddns.net" http://localhost/

# Test HTTPS - Brunold
curl -I -k -H "Host: brunold.ddns.net" https://localhost/
```

---

**Configuration réalisée le 27 novembre 2026**
