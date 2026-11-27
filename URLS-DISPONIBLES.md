# 🌐 URLs Disponibles - Protéodies

Guide des URLs d'accès aux différents services

---

## 🔗 Sur proteodies.ddns.net

**Une fois le port 443 configuré dans ta box :**

### Player principal
```
https://proteodies.ddns.net/
https://proteodies.ddns.net/index.html
```

### Test auditif
```
https://proteodies.ddns.net/test-auditif.html
https://proteodies.ddns.net/proteodies/test-auditif
https://proteodies.ddns.net/proteodies/test-auditif.html
```

### Test audio samples
```
https://proteodies.ddns.net/test_audio_samples.html
```

---

## 🔗 Sur brunold.ddns.net (gsgui)

**Une fois le port 443 configuré dans ta box :**

### Application gsgui principale
```
https://brunold.ddns.net/
```

### Protéodies (via gsgui)
```
https://brunold.ddns.net/proteodies
https://brunold.ddns.net/proteodies/test-auditif
```

### Protéodies V2 (packs audio)
```
https://brunold.ddns.net/proteodies_audio
```

---

## 🔗 Sur calounette.ddns.net (Raspberry Pi)

**Une fois le port 443 configuré dans ta box :**

```
https://calounette.ddns.net/
```

Le serveur Raspberry Pi accessible via le reverse proxy nginx sur le Mac.

---

## 🏠 Accès en réseau local (fonctionne déjà)

**Sur Mac/iPad/iPhone (même Wi-Fi) :**

### Serveur proteodies autonome
```
http://192.168.1.19:8080/
http://192.168.1.19:8080/test-auditif.html
http://192.168.1.19:8080/proteodies/test-auditif
```

### Serveur gsgui
```
http://192.168.1.19:3000/
http://192.168.1.19:3000/proteodies
http://192.168.1.19:3000/proteodies/test-auditif
```

### Serveur Raspberry Pi
```
http://192.168.1.21:3000/
```

---

## 📊 Résumé de l'architecture

```
Internet → nginx (192.168.1.19)
    ↓
    ├─ proteodies.ddns.net
    │   ├─ / → localhost:8080 (serveur proteodies Node.js)
    │   ├─ /test-auditif.html
    │   └─ /proteodies/test-auditif
    │
    ├─ brunold.ddns.net
    │   ├─ / → localhost:3000 (serveur gsgui Vite/React)
    │   ├─ /proteodies
    │   └─ /proteodies/test-auditif
    │
    └─ calounette.ddns.net
        └─ / → 192.168.1.21:3000 (Raspberry Pi)
```

---

## ⚠️ Configuration requise

**Pour que les URLs Internet fonctionnent :**

Dans ta box (http://192.168.1.1/), configure le port forwarding :

```
Port 80  → 192.168.1.19:80   ✅ (Déjà fait)
Port 443 → 192.168.1.19:443  ❌ (À FAIRE)
```

Change l'IP de destination du port 443 de `192.168.1.21` (Raspberry) vers `192.168.1.19` (Mac).

---

## 🧪 Test des URLs

**En local (fonctionne maintenant) :**
```bash
curl -I http://localhost:8080/proteodies/test-auditif
# → HTTP/1.1 200 OK
```

**Depuis Internet (une fois port 443 configuré) :**
```bash
curl -I -k https://proteodies.ddns.net/proteodies/test-auditif
# → HTTP/1.1 200 OK
```

---

## 📱 Compatibilité navigateurs

Tous les navigateurs modernes sont supportés :
- ✅ Safari (Mac, iPad, iPhone)
- ✅ Chrome / Edge
- ✅ Firefox

**Note certificat SSL :**
- Certificats auto-signés → Avertissement de sécurité
- Cliquer "Avancé" puis "Continuer vers le site"
- Ou installer certificats Let's Encrypt (voir NGINX-SETUP.md)

---

Document créé le 27 novembre 2026
