import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
let failures = 0;

function fail(msg) {
  console.error('❌ QA FAIL:', msg);
  failures++;
}

// 1. Collect valid slugs
const guideSlugs = new Set([
  'lashing-capacity-vs-wll',
  'how-to-choose-tie-down-strap',
  'en-12195-1-lashing-calculation',
  ...fs.readdirSync(path.join(root, 'src/content/guides'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, '')),
]);
const glossarySlugs = new Set(
  fs.readdirSync(path.join(root, 'src/content/glossary'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''))
);
const specSlugs = new Set([
  'unit-converter',
  ...fs.readdirSync(path.join(root, 'src/content/specs'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, '')),
]);
const stdSlugs = new Set(['en12195-2', 'en12195-1', 'en1492-1', 'fmcsa-393']);

// 2. Scan content sources for broken links, raw LaTeX, or leaked internal terms
for (const dir of ['src/content/guides', 'src/content/glossary', 'src/content/specs']) {
  const fullDir = path.join(root, dir);
  for (const file of fs.readdirSync(fullDir).sort()) {
    const filePath = path.join(fullDir, file);
    const txt = fs.readFileSync(filePath, 'utf8');

    const links = txt.match(/\/(?:guides|glossary|calculators|standards)\/[a-z0-9-]+\/?/g) || [];
    for (const l of links) {
      const m = l.match(/^\/(guides|glossary|calculators|standards)\/([a-z0-9-]+)\/?$/);
      if (!m) continue;
      const [, sec, slug] = m;
      const valid =
        sec === 'guides'
          ? guideSlugs.has(slug)
          : sec === 'glossary'
            ? glossarySlugs.has(slug)
            : sec === 'calculators'
              ? specSlugs.has(slug)
              : stdSlugs.has(slug);
      if (!valid) fail(`Broken internal link in ${dir}/${file}: ${l}`);
    }

    if (/\$[^$\n]+\$|\\(?:frac|text|circ|sin|cos|times|mu|alpha|beta)\b/.test(txt)) {
      fail(`Raw LaTeX expression found in ${dir}/${file}`);
    }

    if (file.endsWith('.md')) {
      const svgs = txt.match(/<svg\b[\s\S]*?<\/svg>/gi) || [];
      for (const svg of svgs) {
        if (/\r?\n[ \t]*\r?\n/.test(svg)) {
          fail(`Blank line inside inline <svg> block in ${dir}/${file} (breaks CommonMark HTML block parsing)`);
        }
      }
    }
  }
}

// 2b. Verify i18n dictionary files exist and stay free of CN characters
for (const i18nFile of ['src/data/i18n/ui.ts', 'src/data/i18n/terms.ts']) {
  const fullPath = path.join(root, i18nFile);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing i18n dictionary file: ${i18nFile}`);
    continue;
  }
  const src = fs.readFileSync(fullPath, 'utf8');
  if (/[\u4e00-\u9fff]/.test(src)) {
    fail(`Unexpected CJK characters found in ${i18nFile}`);
  }
}

// 3. Scan dist/ HTML if already built
const distDir = path.join(root, 'dist');
if (fs.existsSync(distDir)) {
  if (!fs.existsSync(path.join(distDir, '404.html'))) {
    fail('dist/404.html is missing');
  }
  const walk = (d) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, entry.name);
      if (entry.isDirectory()) walk(p);
      else if (entry.name.endsWith('.html')) {
        const html = fs.readFileSync(p, 'utf8');
        if (/\{#[a-z0-9_-]+\}/i.test(html)) {
          fail(`Unparsed heading ID {#...} in ${path.relative(root, p)}`);
        }
        if (/headless wordpress|astro ssg|generative search/i.test(html)) {
          fail(`Internal meta-copy leaked in ${path.relative(root, p)}`);
        }
      }
    }
  };
  walk(distDir);
}

if (failures > 0) {
  console.error(`\nQA check failed with ${failures} issue(s).`);
  process.exit(1);
}
console.log('✅ QA PASS: 0 broken links, 0 raw LaTeX, 0 SVG blank-line breaks, 0 leaked {#id}/meta-copy, 404.html verified.');
