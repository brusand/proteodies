# 📦 INSTALLATION - Protéodies

## Prérequis

**Node.js** version 14 ou supérieure doit être installé.

### Vérifier Node.js

```bash
node --version
```

Si Node.js n'est pas installé :
- **macOS** : https://nodejs.org/en/download/
- Ou via Homebrew : `brew install node`

---

## Installation (Première fois)

Aucune installation requise ! Le projet utilise uniquement Node.js built-in (http, fs, path).

```bash
cd /Users/bruno/proteodies
npm start
```

C'est tout ! 🎉

---

## Structure du projet

```
proteodies/
├── 📄 server.js              Serveur HTTP Node.js
├── 📄 package.json           Configuration npm
├── 🔧 start.sh               Script bash démarrage
├── 📖 README.md              Documentation complète
├── 🚀 QUICKSTART.md          Guide démarrage rapide
├── 📦 INSTALL.md             Ce fichier
└── 📂 public/                Fichiers web
    ├── index.html            Player principal (287 KB)
    ├── proteody-player.js    Lecteur WAV
    ├── audio-player.js       Audio engine
    ├── test-auditif.html     Test audiométrique
    ├── manifest.json         PWA manifest
    ├── sw.js                 Service Worker (cache offline)
    └── proteodies_audio/     Packs JSON (34 packs, 160 KB)
```

---

## Première utilisation

### 1. Démarrer le serveur

```bash
cd /Users/bruno/proteodies
npm start
```

Ou avec le script bash :

```bash
./start.sh
```

### 2. Ouvrir le player

Le serveur affiche les URLs disponibles :

```
✅ Serveur démarré sur le port 8080

📱 Accès depuis ce Mac:
   → http://localhost:8080/

📱 Accès depuis iPad/iPhone (réseau local):
   → http://192.168.1.19:8080/
```

Ouvre une de ces URLs dans ton navigateur.

### 3. Explorer les protéodies

Dans le player :
- **Cherche** une protéodie (ex: "Otosclérose")
- **Coche** la case
- **Choisis** instrument (Bol tibétain 🔔 recommandé)
- **Définis** durée (15-30 min)
- **Lance** avec ▶️

---

## Configuration iPad (Mode Offline)

### Étape 1 : Première connexion (Wi-Fi requis)

1. Mac et iPad sur **même réseau Wi-Fi**
2. Lance serveur sur Mac : `npm start`
3. Note l'IP affichée (ex: `192.168.1.19:8080`)
4. Sur iPad, ouvre Safari : `http://192.168.1.19:8080/`
5. Attends chargement complet (~1-2 min)

### Étape 2 : Installation PWA

1. Safari > **Partager** (icône carré flèche)
2. **Sur l'écran d'accueil**
3. Nomme : "Protéodies" (ou garde le nom)
4. Icône 🧬 créée sur écran d'accueil

### Étape 3 : Utilisation offline

1. Active **Mode Avion**
2. Lance l'app depuis l'écran d'accueil
3. ✅ Fonctionne sans connexion !

Le Service Worker (`sw.js`) met tout en cache automatiquement.

---

## Mise à jour du cache

Si tu modifies des fichiers (ex: `index.html`), il faut mettre à jour le cache :

### Option 1 : Incrémenter version Service Worker

Édite `public/sw.js` ligne 1 :

```javascript
const CACHE_NAME = 'proteodies-v23-nouvelle'; // Change le numéro
```

### Option 2 : Vider cache navigateur

**Safari iPad** :
1. Réglages > Safari > Avancé
2. Données de sites web
3. Supprimer tout

**Safari Mac** :
1. Safari > Réglages > Avancé
2. Cocher "Afficher menu Développement"
3. Développement > Vider les caches

---

## Scripts disponibles

```bash
# Démarrage standard (port 8080)
npm start

# Ports spécifiques
npm run start:3000    # Port 3000
npm run start:8888    # Port 8888

# Port custom
node server.js 5000

# Script bash
./start.sh
./start.sh 3000       # Port custom
```

---

## Ports recommandés

| Port | Usage |
|------|-------|
| **8080** | Par défaut (recommandé) |
| 3000 | Développement web standard |
| 8888 | Alternative commune |
| 5000 | Flask/Python habitude |

**Éviter** : 80 (privilèges admin), 443 (HTTPS), 22 (SSH)

---

## Résolution problèmes

### Port déjà utilisé

```bash
# Identifier processus
lsof -i :8080

# Tuer processus
kill -9 $(lsof -ti:8080)

# Ou utiliser autre port
node server.js 8081
```

### Serveur inaccessible

1. Vérifie que serveur est lancé (commande `lsof -i :8080`)
2. Vérifie l'URL (http:// pas https://)
3. Essaie `http://127.0.0.1:8080/`

### iPad ne se connecte pas

1. **Même Wi-Fi** : Mac et iPad sur même réseau
2. **IP correcte** : Vérifie avec `ifconfig en0 | grep inet`
3. **Firewall** : Désactive temporairement firewall Mac
4. **VPN** : Désactive VPN sur Mac et iPad
5. **Redémarre** serveur et rafraîchis iPad

### Mode offline ne marche pas

1. Charge **complètement** la page une fois (attends ~1-2 min)
2. Vérifie console Safari : pas d'erreurs Service Worker
3. Ajoute **vraiment** à l'écran d'accueil (pas juste signets)
4. Lance depuis l'**icône** écran d'accueil (pas Safari)

---

## Performance

### Taille totale
- **Code** : ~650 KB
- **Packs JSON** : 160 KB
- **Audio samples** : 0 KB (non inclus actuellement)
- **Total** : ~810 KB

### Chargement
- **Première fois** : ~2-3 secondes (connexion rapide)
- **Avec cache** : <1 seconde
- **Offline** : <1 seconde (tout en cache)

---

## Sécurité

### Réseau local uniquement

Le serveur écoute sur toutes interfaces (`0.0.0.0`) mais :
- Accessible uniquement réseau local (192.168.x.x)
- Pas exposé sur Internet
- Pas de ports forwarding requis

### Pas d'authentification

Serveur simple sans auth :
- OK pour usage personnel réseau local
- **NE PAS** exposer sur Internet public

### HTTPS

Serveur en **HTTP** (pas HTTPS) :
- OK pour réseau local
- iPad/Safari accepte HTTP en local

---

## Développement

### Modifier les protéodies

Édite `public/index.html` :

```javascript
// Ligne ~420 : Ajouter protéodie
{id:'ma_proteody', name:'Ma Protéodie', seq:'ACDEFG', cat:'🧬', desc:'...'}

// Ligne ~752 : Ajouter description
"ma_proteody": "Description détaillée..."
```

Redémarre serveur : Ctrl+C puis `npm start`

### Ajouter pages

Place fichiers HTML dans `public/` :

```bash
cp mon_fichier.html /Users/bruno/proteodies/public/
```

Accessible via : `http://localhost:8080/mon_fichier.html`

---

## Support

### Documentation
- **README.md** : Documentation complète
- **QUICKSTART.md** : Démarrage rapide
- Ce fichier : Installation détaillée

### Logs serveur

Le serveur affiche chaque requête :

```
2026-11-27T10:03:58.642Z - GET /
2026-11-27T10:04:12.891Z - GET /index.html
```

Utile pour déboguer.

---

**Installation terminée ! Bon usage des protéodies 🧬🎵**
