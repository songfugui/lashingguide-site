import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const logPath = path.join(root, 'PUBLISH_LOG.md');
const guidesDir = path.join(root, 'src/content/guides');
const glossaryDir = path.join(root, 'src/content/glossary');

const writeLogMode = process.argv.includes('--write-log');
const eventName = process.env.GITHUB_EVENT_NAME || 'manual';
const now = new Date();

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const fm = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (!m) continue;
    const key = m[1];
    let val = m[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (val === 'true') fm[key] = true;
    else if (val === 'false') fm[key] = false;
    else fm[key] = val;
  }
  return fm;
}

function isDue(draft, publishAt) {
  if (draft) return false;
  const raw = (publishAt || '').trim();
  if (!raw) return true;
  const ts = Date.parse(raw);
  if (Number.isNaN(ts)) return false;
  return ts <= now.getTime();
}

const existingLog = fs.existsSync(logPath) ? fs.readFileSync(logPath, 'utf8') : '';
const newlyPublished = [];

if (fs.existsSync(guidesDir)) {
  for (const file of fs.readdirSync(guidesDir).sort()) {
    if (!file.endsWith('.md')) continue;
    const slug = file.replace(/\.md$/, '');
    const urlPath = `/guides/${slug}/`;
    const fm = parseFrontmatter(fs.readFileSync(path.join(guidesDir, file), 'utf8'));
    if (isDue(Boolean(fm.draft), fm.publishAt) && !existingLog.includes(urlPath)) {
      newlyPublished.push({ type: 'Guide', path: urlPath, publishAt: fm.publishAt || '' });
    }
  }
}

if (fs.existsSync(glossaryDir)) {
  for (const file of fs.readdirSync(glossaryDir).sort()) {
    if (!file.endsWith('.json')) continue;
    const data = JSON.parse(fs.readFileSync(path.join(glossaryDir, file), 'utf8'));
    const urlPath = `/glossary/${data.slug}/`;
    if (isDue(false, data.publishAt) && !existingLog.includes(urlPath)) {
      newlyPublished.push({ type: 'Glossary', path: urlPath, publishAt: data.publishAt || '' });
    }
  }
}

const shouldDeploy = eventName !== 'schedule' || newlyPublished.length > 0;

console.log(`Event: ${eventName}, Newly due: ${newlyPublished.length}, Should deploy: ${shouldDeploy}`);
for (const item of newlyPublished) {
  console.log(` - ${item.type}: ${item.path}${item.publishAt ? ` (scheduled: ${item.publishAt})` : ''}`);
}

if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `should_deploy=${shouldDeploy}\n`);
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `newly_due=${newlyPublished.length}\n`);
}

if (writeLogMode && newlyPublished.length > 0) {
  const cst = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);
  const lines = newlyPublished.map(
    (item) => `- ${cst} (+08:00) | 发布 ${item.type}: \`${item.path}\`${item.publishAt ? ` (定时: ${item.publishAt})` : ''}`
  );
  const prefix = existingLog.endsWith('\n') || existingLog === '' ? '' : '\n';
  fs.appendFileSync(logPath, `${prefix}${lines.join('\n')}\n`);
  console.log(`Appended ${lines.length} line(s) to PUBLISH_LOG.md`);
}
