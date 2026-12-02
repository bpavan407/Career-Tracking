// Vercel build: generates public/config.js from env vars and copies tracker.html to public/index.html.
// The anon key is designed to be public; data is protected by Row Level Security + login.
const fs = require('fs');
const path = require('path');

const url = process.env.SUPABASE_URL || '';
const anonKey = process.env.SUPABASE_ANON_KEY || '';
if (!url || !anonKey) console.warn('WARNING: SUPABASE_URL / SUPABASE_ANON_KEY not set; cloud sync will be disabled.');

const out = path.join(__dirname, 'public');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'config.js'), `window.CS_CONFIG = ${JSON.stringify({ url, anonKey })};\n`);
fs.copyFileSync(path.join(__dirname, 'tracker.html'), path.join(out, 'index.html'));
console.log('Built public/');
