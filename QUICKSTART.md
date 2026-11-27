# 🚀 DÉMARRAGE RAPIDE - Protéodies

## ⚡ En 3 commandes

```bash
cd /Users/bruno/proteodies
npm start
```

Ouvre ton navigateur : **http://localhost:8080/**

---

## 🎯 Accès depuis iPad/iPhone

### Étape 1 : Démarre le serveur

```bash
cd /Users/bruno/proteodies
npm start
```

### Étape 2 : Note l'adresse IP affichée

Le serveur affiche automatiquement les adresses disponibles :

```
📱 Accès depuis iPad/iPhone (réseau local):
   → http://192.168.1.19:8080/
```

### Étape 3 : Sur iPad, ouvre Safari

Tape l'adresse affichée : `http://192.168.1.19:8080/`

---

## 📱 Mode Offline (iPad)

Pour utiliser **sans connexion** (avion, montagne, etc.) :

### Première fois (avec Wi-Fi)

1. Lance le serveur sur ton Mac
2. Sur iPad, ouvre `http://[IP-MAC]:8080/`
3. Attends chargement complet (~1-2 min)
4. Safari > **Partager** > **Sur l'écran d'accueil**
5. Icône Protéodies 🧬 créée !

### Ensuite (mode avion OK)

1. Active **Mode Avion** sur iPad
2. Lance l'app depuis l'écran d'accueil
3. ✅ Fonctionne offline !

Le Service Worker met tout en cache automatiquement.

---

## 🎵 Protéodies clés

### Pour l'audition (oreille droite 125 Hz)

**"Otosclérose — OPG Ostéoprotégérine"**
- Catégorie : 👂 Rééducation Auditive
- Instrument : Bol tibétain 🔔
- Durée : 20-30 min
- Fréquence : 1-2× par jour
- Casque recommandé

### Pour la hanche (coxarthrose)

**"Coxarthrose — Hanche Lubrifiant"**
- Catégorie : 🦴 Arthrose
- Instrument : Bol tibétain 🔔
- Durée : 15-20 min
- Fréquence : Quotidien

### Pour le sommeil

**"Sommeil — DSIP"**
- Catégorie : 😴 Sommeil
- Instrument : Bol tibétain 🔔
- Durée : 10-15 min
- Avant de dormir

---

## 🛠️ Commandes utiles

```bash
# Démarrer (port 8080)
npm start

# Port personnalisé
node server.js 3000

# Script bash
./start.sh 8080

# Arrêter
Ctrl+C

# Vérifier si serveur actif
lsof -i :8080

# Tuer processus
kill -9 $(lsof -ti:8080)
```

---

## 📂 Structure simple

```
proteodies/
├── server.js          # Serveur HTTP
├── start.sh           # Script démarrage
├── README.md          # Doc complète
└── public/
    ├── index.html     # 🎵 Player principal
    └── proteodies_audio/
        └── packs/     # 34 packs JSON
```

---

## ❓ Problèmes courants

### "Port already in use"

```bash
# Tuer le processus
kill -9 $(lsof -ti:8080)

# Ou utiliser autre port
node server.js 8081
```

### "Cannot GET /"

Le serveur n'est pas démarré. Lance `npm start`.

### iPad ne se connecte pas

1. Vérifie que Mac et iPad sont sur **même Wi-Fi**
2. Vérifie l'adresse IP (commande `ifconfig en0`)
3. Désactive VPN si actif
4. Essaie avec l'IP affichée par le serveur

### Mode offline ne marche pas

1. Assure-toi d'avoir **complètement chargé** la page une fois
2. Vérifie dans Safari > Réglages > Avancé > Données de sites
3. Recharge la page (Safari > Rafraîchir)
4. Ajoute à l'écran d'accueil

---

## 🎯 Pour aller plus loin

Voir **README.md** pour :
- Description complète des protéodies
- Théorie (Sternheimer, Borla, Marc Henry)
- Configuration avancée
- Personnalisation

---

**Projet créé avec ❤️ et Claude Code**
