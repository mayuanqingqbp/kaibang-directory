// export-directory-data.mjs —— 从 kaibang.net 唯一数据源 data/tools-data.js 导出社区仓库用的
// 脱水 JSON（tools-data.json）：只保留目录仓库需要的字段 + 站内工具页 URL。
// 用法：node scripts/export-directory-data.mjs <tools-data.js 路径> [输出路径]
// 口径：slug 规则与站点 build-static.ps1 一致（小写、非[a-z0-9汉字]转'-'、64 截断、冲突加 -2/-3）。
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
if (!src) { console.error('用法: node export-directory-data.mjs <tools-data.js> [out.json]'); process.exit(1); }
const out = process.argv[3] || path.join(import.meta.dirname, '..', 'tools-data.json');

const code = fs.readFileSync(src, 'utf8');
const { DATA, NICHE } = new Function(code + '\nreturn { DATA, NICHE };')();
const all = [...DATA, ...NICHE];

function slugify(s) {
  let x = String(s).toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/^-+|-+$/g, '');
  if (x.length > 64) x = x.slice(0, 64);
  if (!x) x = 'tool';
  return x;
}
const used = new Set();
const rows = all.map((d, i) => {
  const base = slugify(d.name);
  let s = base, n = 2;
  while (used.has(s)) { s = `${base}-${n}`; n++; }
  used.add(s);
  return {
    id: i + 1,
    name: d.name,
    cat: d.cat,
    desc: d.desc,
    lang: d.lang || '',
    lic: d.lic || '',
    repo: d.repo || '',
    repo_url: d.repo ? `https://github.com/${d.repo}` : '',
    official: d.official || '',
    tags: d.tags || '',
    page: `https://kaibang.net/tools/${encodeURIComponent(s)}.html`,
  };
});

fs.writeFileSync(out, JSON.stringify(rows, null, 2) + '\n', 'utf8');
const byCat = {};
for (const r of rows) byCat[r.cat] = (byCat[r.cat] || 0) + 1;
console.log(`[export] ${rows.length} 条 (DATA ${DATA.length} + NICHE ${NICHE.length}) -> ${out}`);
console.log('[export] 分类分布:', JSON.stringify(byCat));
console.log('[export] 带 repo:', rows.filter(r => r.repo).length, '| 带 official:', rows.filter(r => r.official).length);
