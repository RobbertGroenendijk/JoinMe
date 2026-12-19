// Bundles the React app into docs/ so GitHub Pages can serve it straight from the main branch.
import * as esbuild from 'esbuild';
import { copyFileSync, mkdirSync } from 'node:fs';

const watch = process.argv.includes('--watch');
mkdirSync('docs', { recursive: true });
copyFileSync('index.html', 'docs/index.html');
copyFileSync('public/icon.svg', 'docs/icon.svg');
copyFileSync('public/manifest.webmanifest', 'docs/manifest.webmanifest');

const options = {
  entryPoints: { app: 'src/main.jsx' },
  bundle: true,
  outdir: 'docs',
  format: 'esm',
  jsx: 'automatic',
  minify: !watch,
  sourcemap: watch,
  target: ['es2020'],
  define: { 'process.env.NODE_ENV': watch ? '"development"' : '"production"' },
  loader: { '.css': 'css' },
  logLevel: 'info',
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  const { host, port } = await ctx.serve({ servedir: 'docs', port: 5173 });
  console.log(`Dev server: http://${host === '0.0.0.0' ? 'localhost' : host}:${port}`);
} else {
  await esbuild.build(options);
}
