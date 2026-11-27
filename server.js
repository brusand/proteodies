#!/usr/bin/env node

/**
 * Serveur HTTP autonome pour Protéodies
 * Lancé avec: node server.js [port]
 * Par défaut: port 8080
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const PORT = process.argv[2] || 8080;
const PUBLIC_DIR = path.join(__dirname, 'public');

// MIME types
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.md': 'text/markdown',
  '.txt': 'text/plain'
};

const server = http.createServer((req, res) => {
  // Parse URL
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  let pathname = parsedUrl.pathname;

  // Log request
  console.log(`${new Date().toISOString()} - ${req.method} ${pathname}`);

  // Default to index.html
  if (pathname === '/') {
    pathname = '/index.html';
  }

  // Security: prevent directory traversal
  const safePath = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, safePath);

  // Check if file is within PUBLIC_DIR
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  // Check if file exists
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    // Get file extension and MIME type
    const ext = path.extname(filePath).toLowerCase();
    const mimeType = MIME_TYPES[ext] || 'application/octet-stream';

    // Set headers
    res.writeHead(200, {
      'Content-Type': mimeType,
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*'
    });

    // Stream file
    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);

    fileStream.on('error', (error) => {
      console.error(`Error streaming file: ${error.message}`);
      res.end();
    });
  });
});

server.listen(PORT, () => {
  console.log('');
  console.log('🧬 ═══════════════════════════════════════════════════════');
  console.log('   PROTÉODIES - Serveur Autonome');
  console.log('═══════════════════════════════════════════════════════');
  console.log('');
  console.log(`✅ Serveur démarré sur le port ${PORT}`);
  console.log('');
  console.log('📱 Accès depuis ce Mac:');
  console.log(`   → http://localhost:${PORT}/`);
  console.log('');
  console.log('📱 Accès depuis iPad/iPhone (réseau local):');

  // Get local IP addresses
  const os = require('os');
  const interfaces = os.networkInterfaces();
  const addresses = [];

  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        addresses.push(iface.address);
      }
    }
  }

  if (addresses.length > 0) {
    addresses.forEach(addr => {
      console.log(`   → http://${addr}:${PORT}/`);
    });
  } else {
    console.log('   → (Aucune adresse réseau détectée)');
  }

  console.log('');
  console.log('📄 Pages disponibles:');
  console.log(`   → http://localhost:${PORT}/                     (Player principal)`);
  console.log(`   → http://localhost:${PORT}/test-auditif.html    (Test auditif)`);
  console.log(`   → http://localhost:${PORT}/test_audio_samples.html (Test samples)`);
  console.log('');
  console.log('⏹  Pour arrêter: Ctrl+C');
  console.log('═══════════════════════════════════════════════════════');
  console.log('');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n🛑 Arrêt du serveur...');
  server.close(() => {
    console.log('✅ Serveur arrêté proprement\n');
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  console.log('\n\n🛑 Arrêt du serveur...');
  server.close(() => {
    console.log('✅ Serveur arrêté proprement\n');
    process.exit(0);
  });
});
