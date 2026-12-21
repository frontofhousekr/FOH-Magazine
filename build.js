// Creates one folder per page from magazine.html: /index/ and /FOH001/, /FOH002/ ...
// Run after editing assets/js/posts.js:  node build.js
const fs = require('fs'), vm = require('vm');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('assets/js/posts.js', 'utf8') + ';this.P=P', ctx);
const tpl = fs.readFileSync('magazine.html', 'utf8');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const page = (dir, title, desc, img) => {
  let h = tpl.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
             .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(desc)}">`);
  h = h.replace('</title>', `</title>\n<meta property="og:title" content="${esc(title)}">\n<meta property="og:description" content="${esc(desc)}">` +
    (img ? `\n<meta property="og:image" content="https://frontofhouse.cc/assets/img/${img}.jpg">` : ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/index.html`, h);
  console.log(`/${dir}/`);
};
// remove folders of deleted posts
for (const d of fs.readdirSync('.')) if (/^FOH\d+$/.test(d) && !ctx.P.some(p => p.id === d)) fs.rmSync(d, { recursive: true });
page('index', 'Index — FOH Magazine', 'All FOH articles', null);
for (const p of ctx.P) page(p.id, `${p.title} — FOH Magazine`, p.dek, p.img[0]);
fs.writeFileSync('404.html', tpl.replace('<title>FOH Magazine</title>', '<title>FOH Magazine</title>\n<meta http-equiv="refresh" content="0; url=/">'));
