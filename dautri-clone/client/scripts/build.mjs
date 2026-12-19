import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, '..');
const distDir = path.join(clientDir, 'dist');
const publicDir = path.join(clientDir, 'public');
const srcAssetsDir = path.join(clientDir, 'src', 'assets');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

fs.cpSync(publicDir, distDir, { recursive: true });
fs.cpSync(srcAssetsDir, path.join(distDir, 'assets'), { recursive: true });
fs.copyFileSync(path.join(clientDir, 'index.html'), path.join(distDir, 'index.html'));

console.log('Built client dist at:', distDir);
