// اطلاع‌رسانی دیسکورد برای ریپوها/ریلیزهای جدید سازمان گیت‌هاب — روی GitHub Actions اجرا می‌شه (بدون هاست).
import fs from 'node:fs';

const ORG = process.env.ORG || 'UniqueProject-X';
const SITE = (process.env.SITE || '').replace(/\/$/, '');
const HOOK = process.env.DISCORD_WEBHOOK_URL || '';
const ROLE = (process.env.DISCORD_ROLE_ID || '').replace(/\D/g, '');
const TOKEN = process.env.GH_TOKEN || '';
const TEST = process.env.TEST === 'true';
const RESEND = (process.env.RESEND || '').trim();
const BACKFILL = process.env.BACKFILL === 'true';
const USER = process.env.GH_USER || 'ArshiaRahnama';
const PIN = ['unique_inventory', 'unique_reports', 'unique_clothe', 'unique_garage'];
const MAX_PER_RUN = 5;
const GOLD = 0xc9a84c, GREEN = 0x3fb950;
const STATE = new URL('../state.json', import.meta.url);
const overrides = JSON.parse(fs.readFileSync(new URL('../overrides.json', import.meta.url), 'utf8'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (!/^https:\/\/(discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w.-]+$/.test(HOOK)) {
  console.error('DISCORD_WEBHOOK_URL تنظیم نشده یا معتبر نیست (Settings → Secrets → Actions).');
  process.exit(1);
}

async function gh(path) {
  const res = await fetch('https://api.github.com' + path, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'unique-discord-bot', ...(TOKEN && { Authorization: `Bearer ${TOKEN}` }) },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} ${path}`);
  return res.json();
}

async function post(payload, attempt = 0) {
  const res = await fetch(HOOK + '?wait=true', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (res.status === 429 && attempt < 2) {
    const j = await res.json().catch(() => ({}));
    await sleep(Math.min(10, Math.max(1, Number(j.retry_after) || 2)) * 1000);
    return post(payload, attempt + 1);
  }
  if (!res.ok) throw new Error(`Discord ${res.status}`);
}

const trim = (s, n) => ((s = String(s || '').trim()), s.length > n ? s.slice(0, n - 1) + '…' : s);
const base = { username: 'Unique Bot', avatar_url: `https://github.com/${ORG}.png?size=160`, allowed_mentions: ROLE ? { roles: [ROLE] } : { parse: [] }, ...(ROLE && { content: `<@&${ROLE}>` }) };
const thumb = { url: `https://github.com/${ORG}.png?size=160` };

function repoPayload(r, tag, extra = {}) {
  const o = overrides[r.name.toLowerCase()] || {};
  const fa = trim(o.desc || r.description, 600), en = trim(o.desc_en, 400);
  const tags = (r.topics || []).filter((t) => !['open-source', 'free', 'fivem', 'fivem-script', 'fivem-resource', 'lua'].includes(t)).slice(0, 5);
  const page = SITE ? `${SITE}/?repo=${encodeURIComponent(r.name)}` : r.html_url;
  const fields = [];
  if (r.language) fields.push({ name: 'Language', value: r.language, inline: true });
  if (r.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION') fields.push({ name: 'License', value: r.license.spdx_id, inline: true });
  if (tag) fields.push({ name: 'Release', value: tag, inline: true });
  if (extra.stats) {
    fields.push({ name: '⭐ Stars', value: String(r.stars ?? 0), inline: true });
    fields.push({ name: '🍴 Forks', value: String(r.forks ?? 0), inline: true });
    if (r.pushed_at) fields.push({ name: '🕒 Updated', value: `<t:${Math.floor(Date.parse(r.pushed_at) / 1000)}:R>`, inline: true });
  }
  if (tags.length) fields.push({ name: 'Tags', value: tags.map((t) => `\`${t}\``).join(' · '), inline: false });
  fields.push({ name: 'Install', value: '```ensure ' + r.name + '```', inline: false });
  fields.push({ name: 'Links', value: `[GitHub](${r.html_url})${SITE ? ` · [Site](${page})` : ''} · [Download ZIP](${r.html_url}/archive/HEAD.zip)`, inline: false });
  return { ...base, embeds: [{ title: (extra.index ? `#${String(extra.index).padStart(2, '0')}  ` : '🆕 ') + r.name, url: page, description: fa + (en ? `\n\n*${en}*` : ''), color: GOLD, fields, thumbnail: thumb, image: { url: `https://opengraph.githubassets.com/1/${r.full_name}` }, footer: { text: extra.index ? `UniqueProject X · ${extra.index} / ${extra.total}` : 'UniqueProject X · New repository' }, timestamp: new Date().toISOString() }] };
}

function releasePayload(r, rel) {
  const page = SITE ? `${SITE}/?repo=${encodeURIComponent(r.name)}#releases` : rel.html_url;
  const dl = (rel.assets || []).slice(0, 4).map((a) => `[⬇ ${trim(a.name, 40)}](${a.browser_download_url})`).join('\n');
  const fields = [];
  if (dl) fields.push({ name: 'Downloads', value: dl, inline: false });
  fields.push({ name: 'Links', value: `[GitHub Release](${rel.html_url})${SITE ? ` · [Site](${page})` : ''}`, inline: false });
  return { ...base, embeds: [{ title: trim(`🚀 ${r.name} ${rel.tag_name}`, 250), url: page, description: trim(rel.body, 800), color: GREEN, fields, thumbnail: thumb, footer: { text: 'UniqueProject X · New release' + (rel.prerelease ? ' (pre-release)' : '') }, timestamp: new Date().toISOString() }] };
}

if (TEST) {
  await post({ ...base, allowed_mentions: { parse: [] }, content: undefined, embeds: [{ title: '✅ Unique Bot connected', description: 'از این به بعد هر ریپو یا ریلیز جدید سازمان اینجا اعلام می‌شه.', color: GOLD, timestamp: new Date().toISOString() }] });
  console.log('test sent');
  process.exit(0);
}

const list = (await gh(`/orgs/${ORG}/repos?per_page=100&type=public&sort=pushed`)).filter((r) => !r.archived && r.name !== '.github');
let state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : null;
const first = !state;
if (first) state = { repos: {} };

const latest = async (r) => { try { return (await gh(`/repos/${r.full_name}/releases?per_page=5`)).find((x) => !x.draft) || null; } catch { return null; } };


// ── ارسال کامل همه‌ی ریپوهای فعلی (یک‌بار): معرفی → کارت هر ریپو → جمع‌بندی ──
async function backfill(list) {
  let mine = {};
  try { for (const m of await gh(`/users/${USER}/repos?per_page=100&type=owner&sort=pushed`)) mine[m.name.toLowerCase()] = m; } catch {}
  const rank = (r) => { const i = PIN.indexOf(r.name.toLowerCase()); return i < 0 ? 99 : i; };
  const items = list.map((r) => {
    const m = mine[r.name.toLowerCase()];
    return { ...r, stars: Math.max(r.stargazers_count, m?.stargazers_count || 0), forks: Math.max(r.forks_count, m?.forks_count || 0),
      topics: [...new Set([...(m?.topics || []), ...(r.topics || [])])], description: r.description || m?.description || '',
      pushed_at: [r.pushed_at, m?.pushed_at].filter(Boolean).sort().pop() };
  }).sort((a, b) => rank(a) - rank(b) || String(b.pushed_at).localeCompare(String(a.pushed_at)));
  const stars = items.reduce((n, r) => n + r.stars, 0), forks = items.reduce((n, r) => n + r.forks, 0);

  await post({ ...base, content: undefined, allowed_mentions: { parse: [] }, embeds: [{
    title: '✨ UniqueProject X — Project Showcase',
    url: SITE || `https://github.com/${ORG}`,
    description: `همه‌ی پروژه‌های یونیک، یک‌جا.\nاسکریپت‌های اختصاصی FiveM / VMP برای **ESX** و **QBCore**، تمیز، سریع و آماده‌ی اجرا.\n\n**${items.length}** ریپو · ⭐ **${stars}** ستاره · 🍴 **${forks}** فورک\n\n▼ کارت هر پروژه پایینه`,
    color: GOLD, thumbnail: thumb,
    fields: [{ name: 'Links', value: `[GitHub](https://github.com/${ORG})${SITE ? ` · [Website](${SITE}/#unique)` : ''}`, inline: false }],
    footer: { text: 'UniqueProject X' }, timestamp: new Date().toISOString() }] });
  await sleep(1200);

  let i = 0;
  for (const r of items) {
    i++;
    const tag = (await latest(r))?.tag_name || '';
    await post(repoPayload(r, tag, { index: i, total: items.length, stats: true }));
    state.repos[r.name] = { rel: tag };
    console.log(`posted ${i}/${items.length} ${r.name}`);
    await sleep(1500); // زیر سقف ریت‌لیمیت دیسکورد
  }
  await post({ ...base, content: undefined, allowed_mentions: { parse: [] }, embeds: [{
    title: '🎉 همه‌ی پروژه‌ها همین‌جا اعلام شد',
    description: 'از این به بعد هر ریپو یا ریلیز جدید **خودکار** همین‌جا اعلام می‌شه.',
    color: GOLD, footer: { text: 'Unique Bot' }, timestamp: new Date().toISOString() }] });
}

if (BACKFILL) {
  await backfill(list);
  fs.writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');
  console.log(`backfill done: ${list.length} repos`);
  process.exit(0);
}

if (RESEND) {
  const r = list.find((x) => x.name.toLowerCase() === RESEND.toLowerCase());
  if (!r) { console.error('repo not found: ' + RESEND); process.exit(1); }
  await post(repoPayload(r, (await latest(r))?.tag_name));
  console.log('resent ' + r.name);
  process.exit(0);
}

let sent = 0, queued = 0, failed = 0;
for (const r of list) {
  const rel = await latest(r);
  const tag = rel?.tag_name || '';
  const known = state.repos[r.name];
  if (first) { state.repos[r.name] = { rel: tag }; continue; }   // اولین اجرا: فقط ثبت، بدون ارسال
  if (!known || (tag && tag !== known.rel)) {
    if (sent >= MAX_PER_RUN) { queued++; continue; }
    try {
      await post(!known ? repoPayload(r, tag) : releasePayload(r, rel));
      state.repos[r.name] = { rel: tag };
      sent++;
      await sleep(700);
    } catch (e) { failed++; console.error(`${r.name}: ${e.message}`); }       // ثبت نمی‌شه → اجرای بعدی دوباره تلاش می‌کنه
  }
}
fs.writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');
console.log(first ? `seeded ${list.length} repos (nothing sent)` : `sent=${sent} queued=${queued} failed=${failed}`);
if (failed) process.exitCode = 1;
