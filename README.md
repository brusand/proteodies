# 🧬 PROTÉODIES - Serveur Autonome

**Sonification de séquences protéiques en musique thérapeutique**

Inspiré de la théorie de **Joël Sternheimer** sur les protéodies (protéines + mélodies).

---

## 📋 Qu'est-ce que les Protéodies ?

Les **protéodies** sont des mélodies générées à partir de séquences d'acides aminés de protéines. Chaque acide aminé est mappé sur une note musicale selon :
- **Hauteur** : Position alphabétique (A→C→D→E→F...)
- **Durée** : Proportionnelle à la masse moléculaire
- **Vélocité** : Intensité basée sur la masse

### Diapasons disponibles
- **Standard (440 Hz)** - Diapason concert international
- **h3O2 (429.62 Hz)** - Résonance eau (Marc Henry) - **DÉFAUT**

### Gammes Lydiennes (Jean-Luc Borla)
- **Fa Lydien** - Effet STIMULANT
- **Sib Lydien** - Effet ÉQUILIBRANT
- **Mib Lydien** - Effet CALMANT/INHIBANT

### Modes audio
- **Stéréo** - Son classique
- **Binaural** 🎧 - Fréquences différentes G/D (casque requis)
- **Isochrone** - Pulsations amplitude (4-14 Hz selon catégorie)

---

## 🚀 Installation et démarrage

### Prérequis
- **Node.js** version 14 ou supérieure

### Installation rapide

```bash
cd /Users/bruno/proteodies
npm start
```

Le serveur démarre sur **http://localhost:8080**

### Ports alternatifs

```bash
npm run start:3000    # Port 3000
npm run start:8888    # Port 8888
node server.js 5000   # Port personnalisé
```

---

## 📱 Accès depuis iPad/iPhone

1. **Assure-toi que Mac et iPad sont sur le même réseau Wi-Fi**
2. **Lance le serveur** : `npm start`
3. **Note l'adresse IP affichée** (ex: `192.168.1.18:8080`)
4. **Sur iPad, ouvre Safari** : `http://192.168.1.18:8080/`

### Mode offline (PWA)

Le player inclut un **Service Worker** pour fonctionnement offline :

1. Ouvre le player avec connexion (mise en cache)
2. **Ajoute à l'écran d'accueil** (Safari > Partager > Sur l'écran d'accueil)
3. Active **Mode Avion**
4. Lance l'app depuis l'écran d'accueil ➜ Fonctionne offline !

Voir `public/MODE-AVION-COMPLET.md` pour détails.

---

## 🎵 Pages disponibles

### Player principal
```
http://localhost:8080/
```
Interface complète avec **185+ protéodies** organisées par catégories :
- 🧠 Neuro (dopamine, sérotonine)
- 🦵 Genou (BPC-157, collagène)
- 🦴 Arthrose (lubricine, coxarthrose)
- 👂 Audition (OPG otosclérose, NRG1, AQP4)
- 😴 Sommeil (DSIP)
- ❤️ Tension (apelin, eNOS, BNP)
- 💪 Fibromyalgie
- 🦻 Ménière
- Et 25+ autres catégories...

### Test auditif
```
http://localhost:8080/test-auditif.html
```
Audiogramme interactif 125 Hz - 8000 Hz

### Test samples audio
```
http://localhost:8080/test_audio_samples.html
```
Validation des samples WAV pré-générés

---

## 📂 Structure du projet

```
proteodies/
├── server.js                 # Serveur HTTP Node.js
├── package.json              # Configuration npm
├── README.md                 # Ce fichier
└── public/                   # Fichiers publics
    ├── index.html            # Player principal (287 KB)
    ├── proteody-player.js    # Lecteur WAV
    ├── audio-player.js       # Audio player
    ├── test-auditif.html     # Test auditif
    ├── test_audio_samples.html
    ├── manifest.json         # PWA manifest
    ├── sw.js                 # Service Worker
    ├── MODE-AVION-COMPLET.md
    ├── INSTALL-IPAD.md
    ├── proteodies_audio/     # Packs JSON (160 KB)
    │   ├── packs-index.json
    │   └── packs/            # 34 packs
    │       ├── neuro.json
    │       ├── arthrose.json
    │       ├── meniere.json
    │       └── ...
    └── audio/                # Samples WAV (vide actuellement)
        └── building_blocks/
```

---

## 🎯 Protéodies clés ajoutées récemment

### 1. **Coxarthrose — Hanche Lubrifiant** (PRG4)
- **Séquence** : 68 aa répétitions KEPAPTTP
- **Cible** : Lubrification articulaire hanche
- **Configuration** : Mib Lydien, 7 Hz, Bol tibétain

### 2. **Otosclérose — OPG Ostéoprotégérine**
- **Séquence** : 170 aa domaines liaison RANKL
- **Cible** : Blocage remodelage osseux étrier
- **Effet** : Surdité transmission 125-500 Hz
- **Configuration** : Fa Lydien, 8 Hz, Bol tibétain
- **Usage** : 20-30 min/jour, casque, volume modéré-fort

---

## 🧪 Protocoles thérapeutiques

Le player inclut des **protocoles pré-configurés** :

### Protocol H (sérotonine)
- **Durée** : 20 minutes
- **Séquence** : Signal départ → 5 min silence → 10 min TPH1 → 5 min silence → Signal fin
- **Randomisation** : Mode audio, ordre, diapason

### Rééducation auditive
- Test rapide (15 min)
- Session standard (30 min)
- Protocole intensif (60 min)

### Cicatrisation
- Urgence (5 min)
- Standard (10 min)
- Intensive (15 min)

---

## 🛠️ Personnalisation

### Modifier le port par défaut

Édite `server.js` ligne 11 :
```javascript
const PORT = process.argv[2] || 8080;  // Change 8080
```

### Ajouter des protéodies

Édite `public/index.html` :
1. Ajoute dans le tableau `PROTEODIES` (ligne ~420)
2. Ajoute description dans `DESCRIPTIONS` (ligne ~752)
3. Vérifie catégorie dans `CAT_COLORS` (ligne ~831)

---

## 📊 Statistiques

- **Total protéodies** : 185+
- **Packs organisés** : 34
- **Gammes** : 3 (Fa, Sib, Mib Lydien)
- **Fréquences isochroniques** : 5 (4, 6, 7, 8, 10, 12, 14 Hz)
- **Diapasons** : 2 (440 Hz, 429.62 Hz h3O2)

---

## 🔗 Références

### Théorie
- **Joël Sternheimer** - Théorie des protéodies
- **Marc Henry** - Diapason H2O (429.62 Hz)
- **Jean-Luc Borla** - Gammes Lydiennes

### Technologies
- Web Audio API (synthèse audio temps réel)
- Service Worker (fonctionnement offline)
- PWA (Progressive Web App)

---

## 📝 Notes

- **Taille totale** : ~650 KB (sans samples WAV)
- **Samples WAV** : À générer séparément (non inclus actuellement)
- **Navigateurs supportés** : Chrome, Safari, Firefox, Edge
- **Serveur** : HTTP simple, pas de dépendances externes

---

## 🚦 Commandes utiles

```bash
# Démarrer
npm start

# Arrêter
Ctrl+C

# Vérifier status
lsof -i :8080

# Tuer processus bloqué
kill -9 $(lsof -ti:8080)
```

---

## 📜 Licence

MIT - Libre d'utilisation

---

**Développé avec ❤️ et Claude Code**
