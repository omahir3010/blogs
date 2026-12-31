// Runs after `npm run build`. LinkedIn does not run JavaScript, so each post needs
// its own HTML file with preview (Open Graph) tags. Writes dist/blogs/<path>.
const fs = require('fs');
const path = require('path');

const SITE = 'https://blog.omahir.com';
const BLOGS_API = 'https://762j5o41sj.execute-api.us-east-1.amazonaws.com/prod/blogs';
const dist = path.join(__dirname, '..', 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const escape = (text) => String(text)
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page({ title, description, url, image, type }) {
  const tags = [
    ['property', 'og:type', type],
    ['property', 'og:site_name', 'OA Blog'],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', url],
    ['property', 'og:image', image],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '627'],
    ['name', 'description', description],
    ['name', 'author', 'Om Ahir'],
    ['name', 'twitter:card', 'summary_large_image'],
  ].map(([key, name, value]) => `<meta ${key}="${name}" content="${escape(value)}">`).join('');

  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace('</head>', () => `${tags}</head>`);
}

function imageFor(id) {
  const file = fs.existsSync(path.join(dist, 'images', 'og', `${id}.png`)) ? id : 'default';
  return `${SITE}/images/og/${file}.png`;
}

async function main() {
  fs.writeFileSync(path.join(dist, 'index.html'), page({
    title: 'Everything about AWS | DevOps',
    description: 'Articles on AWS and DevOps by Om Ahir.',
    url: `${SITE}/`,
    image: imageFor('default'),
    type: 'website',
  }));

  const response = await fetch(BLOGS_API);
  if (!response.ok) throw new Error(`Blog list request failed: HTTP ${response.status}`);
  const { data } = await response.json();

  fs.mkdirSync(path.join(dist, 'blogs'), { recursive: true });
  let count = 0;
  for (const blog of data) {
    if (!/^[\w-]+$/.test(blog.path)) continue;
    fs.writeFileSync(path.join(dist, 'blogs', String(blog.path)), page({
      title: blog.subtitle,
      description: `${blog.services.join(', ')}. An article by Om Ahir.`,
      url: `${SITE}/blogs/${blog.path}`,
      image: imageFor(blog.path),
      type: 'article',
    }));
    count += 1;
  }
  console.log(`Wrote preview pages for ${count} posts`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
