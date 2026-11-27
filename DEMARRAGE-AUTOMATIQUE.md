# 🚀 Démarrage Automatique - Services

Configuration du démarrage automatique au boot du Mac Mini

---

## ✅ Services configurés pour le démarrage automatique

### 1. Nginx (Reverse Proxy)
**Status** : ✅ Configuré
**Type** : Homebrew service
**Fichier** : `~/Library/LaunchAgents/sh.brew.nginx.plist`

**Ports** :
- Port 80 (HTTP) → Redirige vers HTTPS
- Port 443 (HTTPS) → Reverse proxy

**Commandes** :
```bash
# Vérifier le statut
brew services list | grep nginx

# Arrêter
brew services stop nginx

# Redémarrer
brew services restart nginx

# Démarrer
brew services start nginx
```

---

### 2. Gsgui (Serveur Web-UI)
**Status** : ✅ Configuré
**Type** : LaunchAgent personnalisé
**Fichier** : `~/Library/LaunchAgents/com.gsgui.manager.plist`
**Script** : `/Users/bruno/gsgui/launchd-wrapper-wait-mount.sh`

**Port** : 3000
**Logs** :
```
/Users/bruno/Library/Logs/gsgui/launchd.out.log
/Users/bruno/Library/Logs/gsgui/launchd.err.log
```

**Commandes** :
```bash
# Vérifier le statut
launchctl list | grep gsgui

# Arrêter
launchctl unload ~/Library/LaunchAgents/com.gsgui.manager.plist

# Démarrer
launchctl load ~/Library/LaunchAgents/com.gsgui.manager.plist

# Redémarrer
launchctl unload ~/Library/LaunchAgents/com.gsgui.manager.plist
launchctl load ~/Library/LaunchAgents/com.gsgui.manager.plist
```

---

### 3. Proteodies (Serveur Node.js)
**Status** : ✅ Configuré (nouveau)
**Type** : LaunchAgent personnalisé
**Fichier** : `~/Library/LaunchAgents/com.proteodies.server.plist`
**Script** : `/Users/bruno/proteodies/server.js`

**Port** : 8080
**Logs** :
```
/Users/bruno/proteodies/logs/server.out.log
/Users/bruno/proteodies/logs/server.err.log
```

**Commandes** :
```bash
# Vérifier le statut
launchctl list | grep proteodies
lsof -i :8080

# Arrêter
launchctl unload ~/Library/LaunchAgents/com.proteodies.server.plist

# Démarrer
launchctl load ~/Library/LaunchAgents/com.proteodies.server.plist

# Redémarrer
launchctl unload ~/Library/LaunchAgents/com.proteodies.server.plist
launchctl load ~/Library/LaunchAgents/com.proteodies.server.plist

# Voir les logs en temps réel
tail -f /Users/bruno/proteodies/logs/server.out.log
```

---

## 🔄 Ordre de démarrage au boot

1. **Nginx** (port 80/443)
2. **Gsgui** (port 3000)
3. **Proteodies** (port 8080)

Les 3 services démarrent automatiquement au login de l'utilisateur `bruno`.

---

## 🧪 Vérifier que tout fonctionne

```bash
# Vérifier tous les services
brew services list | grep nginx
launchctl list | grep gsgui
launchctl list | grep proteodies

# Vérifier les ports
lsof -i :80    # Nginx
lsof -i :443   # Nginx
lsof -i :3000  # Gsgui
lsof -i :8080  # Proteodies

# Tester les URLs
curl -I http://localhost/
curl -I http://localhost:3000/
curl -I http://localhost:8080/
```

---

## 🌐 URLs accessibles après le boot

**Depuis Internet :**
- https://proteodies.ddns.net/
- https://brunold.ddns.net/
- https://calounette.ddns.net/

**En réseau local :**
- http://192.168.1.19/ (nginx)
- http://192.168.1.19:3000/ (gsgui)
- http://192.168.1.19:8080/ (proteodies)

---

## 🛠️ Résolution de problèmes

### Un service ne démarre pas au boot

1. **Vérifier les logs** :
```bash
# Nginx
tail -f /opt/homebrew/var/log/nginx/error.log

# Gsgui
tail -f /Users/bruno/Library/Logs/gsgui/launchd.err.log

# Proteodies
tail -f /Users/bruno/proteodies/logs/server.err.log
```

2. **Vérifier que le LaunchAgent est chargé** :
```bash
launchctl list | grep -E "(gsgui|proteodies)"
```

3. **Recharger le LaunchAgent** :
```bash
launchctl unload ~/Library/LaunchAgents/com.proteodies.server.plist
launchctl load ~/Library/LaunchAgents/com.proteodies.server.plist
```

### Port déjà utilisé

```bash
# Identifier le processus
lsof -i :8080

# Tuer le processus
kill -9 <PID>

# Ou relancer le service
launchctl unload ~/Library/LaunchAgents/com.proteodies.server.plist
launchctl load ~/Library/LaunchAgents/com.proteodies.server.plist
```

---

## 📝 Modifier la configuration

### Changer le port de proteodies

1. Éditer le fichier plist :
```bash
nano ~/Library/LaunchAgents/com.proteodies.server.plist
```

2. Modifier la ligne avec le port (actuellement `8080`)

3. Recharger :
```bash
launchctl unload ~/Library/LaunchAgents/com.proteodies.server.plist
launchctl load ~/Library/LaunchAgents/com.proteodies.server.plist
```

---

## 🔒 Désactiver le démarrage automatique

### Nginx
```bash
brew services stop nginx
```

### Gsgui
```bash
launchctl unload ~/Library/LaunchAgents/com.gsgui.manager.plist
```

### Proteodies
```bash
launchctl unload ~/Library/LaunchAgents/com.proteodies.server.plist
```

---

## ✅ Configuration finale

| Service | Port | Démarrage auto | Fichier LaunchAgent |
|---------|------|----------------|---------------------|
| **Nginx** | 80, 443 | ✅ | sh.brew.nginx.plist |
| **Gsgui** | 3000 | ✅ | com.gsgui.manager.plist |
| **Proteodies** | 8080 | ✅ | com.proteodies.server.plist |

**Tous les services sont configurés pour démarrer automatiquement au boot du Mac Mini ! 🎉**

---

Document créé le 27 novembre 2026
