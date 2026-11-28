// Static build: the site is plain HTML, so copy the public files into dist/.
import { rmSync, mkdirSync, copyFileSync, cpSync, existsSync } from 'node:fs';

const out = 'dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
copyFileSync('index.html', `${out}/index.html`);
if (existsSync('standalone')) cpSync('standalone', `${out}/standalone`, { recursive: true });
console.log('Static site copied to dist/');
