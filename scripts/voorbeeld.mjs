#!/usr/bin/env node
// De site lokaal bekijken én de formulieren uitproberen, zonder één echt ticket te maken.
//
//   node scripts/voorbeeld.mjs            → http://localhost:8788/nl/
//
// Bouwt naar tmp/voorbeeld (niet naar public/), mét de films die nog op toestemming wachten.
// De echte Worker draait mee, maar met een opslag in het geheugen: stopt dit script, dan is
// alles weg. Er gaat niets naar Cloudflare, Zendesk of mail.

import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import worker from '../worker/worker.mjs';

const WORTEL = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAP = join(WORTEL, 'tmp/voorbeeld');
const POORT = Number(process.env.PORT || 8788);

const bouw = () =>
  execFileSync(process.execPath, [join(WORTEL, 'scripts/bouw.mjs')], {
    stdio: 'inherit',
    env: { ...process.env, EPEUROPE_UIT: MAP, EPEUROPE_MET_WACHT: '1', EPEUROPE_API_BASIS: '' },
  });
bouw();

const kluis = new Map();
const AANVRAGEN = {
  async put(k, w, o) { kluis.set(k, { w, metadata: o?.metadata }); },
  async get(k, soort) { const r = kluis.get(k); return r ? (soort === 'json' ? JSON.parse(r.w) : r.w) : null; },
  async list() { return { keys: [...kluis].map(([name, r]) => ({ name, metadata: r.metadata })), list_complete: true }; },
};

const SOORT = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.xml': 'application/xml', '.txt': 'text/plain',
};

createServer(async (req, res) => {
  const u = new URL(req.url, `http://localhost:${POORT}`);
  if (u.pathname.startsWith('/api/')) {
    const stukken = [];
    for await (const s of req) stukken.push(s);
    const antwoord = await worker.fetch(
      new Request(u, { method: req.method, headers: req.headers, body: stukken.length ? Buffer.concat(stukken) : undefined }),
      { AANVRAGEN, BEHEER_SLEUTEL: 'lokaal' }
    );
    if (req.method === 'POST') console.log(`${u.pathname} → ${antwoord.status}`);
    res.writeHead(antwoord.status, Object.fromEntries(antwoord.headers));
    return res.end(Buffer.from(await antwoord.arrayBuffer()));
  }
  let pad = join(MAP, normalize(decodeURIComponent(u.pathname)));
  if (!pad.startsWith(MAP)) return res.writeHead(403).end();
  if (existsSync(pad) && statSync(pad).isDirectory()) pad = join(pad, 'index.html');
  if (!existsSync(pad)) return res.writeHead(404, { 'content-type': 'text/plain' }).end('niet gevonden');
  const { size } = statSync(pad);
  const kop = { 'content-type': SOORT[extname(pad)] || 'application/octet-stream', 'accept-ranges': 'bytes', 'cache-control': 'no-store' };
  const deel = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  if (deel) {
    const van = Number(deel[1]), tot = deel[2] ? Number(deel[2]) : size - 1;
    res.writeHead(206, { ...kop, 'content-range': `bytes ${van}-${tot}/${size}`, 'content-length': tot - van + 1 });
    return createReadStream(pad, { start: van, end: tot }).pipe(res);
  }
  res.writeHead(200, { ...kop, 'content-length': size });
  createReadStream(pad).pipe(res);
}).listen(POORT, '127.0.0.1', () => console.log(`Voorbeeld op http://localhost:${POORT}/nl/`));
