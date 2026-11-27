#!/bin/bash

# Script de démarrage simplifié pour Protéodies
# Usage: ./start.sh [port]

PORT=${1:-8080}

echo ""
echo "🧬 Démarrage du serveur Protéodies sur le port $PORT..."
echo ""

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé"
    echo "   Installez Node.js depuis https://nodejs.org/"
    exit 1
fi

# Vérifier si le port est déjà utilisé
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Le port $PORT est déjà utilisé"
    echo ""
    read -p "   Voulez-vous tuer le processus existant ? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        kill -9 $(lsof -ti:$PORT)
        echo "   ✅ Processus tué"
        sleep 1
    else
        echo "   ❌ Annulation"
        exit 1
    fi
fi

# Lancer le serveur
node server.js $PORT
