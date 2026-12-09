import { createReadStream, realpathSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSite } from './build.mjs';

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.xml': 'application/xml',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.avif': 'image/avif',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.pdf': 'application/pdf', '.woff2': 'font/woff2',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.vtt': 'text/vtt',
  '.txt': 'text/plain; charset=utf-8',
};
const base = '/MyPortfolio2/';
const port = Number(process.argv[2] || 4173);
buildSite();
const directory = realpathSync(fileURLToPath(new URL('../dist/', import.meta.url)));

createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  let path;
  try {
    pathname = new URL(request.url, 'http://localhost').pathname;
    const route = decodeURIComponent(pathname.startsWith(base) ? pathname.slice(base.length) : pathname.slice(1));
    if (route.includes('\0')) throw new Error('Invalid path');
    path = join(directory, route);
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (pathname === base.slice(0, -1)) {
    response.writeHead(308, { Location: base }).end();
    return;
  }
  if (relative(directory, path).startsWith('..')) {
    response.writeHead(404).end();
    return;
  }
  if (statSync(path, { throwIfNoEntry: false })?.isDirectory()) {
    if (!pathname.endsWith('/')) {
      response.writeHead(308, { Location: `${pathname}/` }).end();
      return;
    }
    path = join(path, 'index.html');
  }
  const info = statSync(path, { throwIfNoEntry: false });
  if (!info?.isFile()) {
    response.writeHead(404).end('Page not found');
    return;
  }

  const headers = { 'Content-Type': types[extname(path).toLowerCase()] || 'application/octet-stream', 'Content-Length': info.size, 'Cache-Control': 'no-cache' };
  const range = request.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  let streamOptions;
  if (range) {
    const start = Number(range[1]);
    const end = range[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1;
    if (start >= info.size || end < start) {
      response.writeHead(416, { 'Content-Range': `bytes */${info.size}` }).end();
      return;
    }
    streamOptions = { start, end };
    headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
    headers['Content-Length'] = end - start + 1;
  }
  headers['Accept-Ranges'] = 'bytes';
  response.writeHead(range ? 206 : 200, headers);
  if (request.method === 'HEAD') {
    response.end();
  } else {
    const stream = createReadStream(path, streamOptions);
    response.on('close', () => stream.destroy());
    stream.on('error', () => response.destroy()).pipe(response);
  }
}).listen(port, '127.0.0.1', () => console.log(`Preview at http://127.0.0.1:${port}${base}`));
