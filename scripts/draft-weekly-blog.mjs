import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error('Set the GEMINI_API_KEY repository secret first.');
const week = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(week)) throw new Error('Expected a Monday in YYYY-MM-DD format.');
const date = new Date(week + 'T00:00:00Z');
if (date.getUTCDay() !== 1 || date.toISOString().slice(0, 10) !== week) throw new Error('Invalid Monday.');

const model = process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';
if (!/^[a-zA-Z0-9.-]+$/.test(model)) throw new Error('Invalid model name.');
const angles = ['an unhurried first morning', 'looking closely at art', 'planning a photo walk',
  'a quiet afternoon indoors', 'keeping a travel sketchbook', 'travelling with friends',
  'packing for a walking holiday', 'making time for a solo retreat'];
const angle = angles[Math.floor(date.getTime() / 604800000) % angles.length];
const catalogue = await readFile('src/data/blogData.ts', 'utf8');
const dir = 'src/data/weekly';
await mkdir(dir, { recursive: true });
const titles = Array.from(catalogue.matchAll(/^    title: "([^"]+)"/gm), match => match[1]);
for (const file of (await readdir(dir)).filter(name => name.endsWith('.json')).sort().slice(-30)) {
  titles.push(JSON.parse(await readFile(dir + '/' + file, 'utf8')).title);
}
const prompt = [
  'Draft an original 250–450 word plain-text travel story for Chokling Art House guests.',
  'Property facts: Chokling Art House is in Bir, Himachal Pradesh. It has guest rooms, artwork and a rooftop café.',
  'Use only these facts plus general travel suggestions. Avoid invented quotes, experiences, events, hours, prices or promises.',
  'Write practical, warm prose with 3–5 paragraphs separated by blank lines. Return JSON with title, excerpt and fullContent.',
  'Use a fresh angle around ' + angle + '. Avoid repeating these published titles: ' + JSON.stringify(titles),
].join('\n');
const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
  method: 'POST',
  headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' },
  signal: AbortSignal.timeout(90000),
  body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: {
    responseMimeType: 'application/json',
    responseSchema: { type: 'OBJECT', properties: {
      title: { type: 'STRING' }, excerpt: { type: 'STRING' }, fullContent: { type: 'STRING' },
    }, required: ['title', 'excerpt', 'fullContent'] },
  } }),
});
if (!response.ok) throw new Error('Gemini returned HTTP ' + response.status + '. Check the model, key and free-tier quota.');
const candidate = (await response.json()).candidates?.[0];
if (candidate?.finishReason !== 'STOP') throw new Error('Gemini did not finish the article.');
const draft = JSON.parse(candidate.content.parts.filter(part => !part.thought).map(part => part.text || '').join(''));
function field(name, min, max) {
  const value = draft?.[name];
  if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max) throw new Error('Invalid ' + name);
  return value.trim();
}
const title = field('title', 5, 160);
if (titles.some(existing => existing.toLowerCase() === title.toLowerCase())) throw new Error('Duplicate title.');
const fullContent = field('fullContent', 500, 8000);
const story = { title, excerpt: field('excerpt', 12, 500), author: 'Chokling Art House',
  date: date.toLocaleDateString('en-US', { timeZone: 'UTC', dateStyle: 'long' }),
  readTime: Math.max(1, Math.ceil(fullContent.split(/\s+/).length / 200)) + ' min read',
  category: 'Local guides', content: { fullContent, tags: ['Bir', 'Travel'], relatedPosts: [] } };
await writeFile(dir + '/' + week + '.json', JSON.stringify(story, null, 2) + '\n', { flag: 'wx' });
