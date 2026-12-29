import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const json = async name => JSON.parse(await readFile(path.join(root, 'src/data', `${name}.json`), 'utf8'));
const projects = await json('projects');
const documents = await json('documents');
const ids = projects.map(p => p.id);
assert.equal(ids.length, new Set(ids).size, 'Project IDs must be unique');
for (let id = 1; id <= 11; id++) assert(ids.includes(id), `Original project ${id} must remain available`);
async function verifyAsset(url) {
  assert(url.startsWith('/') && !url.includes('..'), `Invalid public asset: ${url}`);
  let directory = path.join(root, 'public');
  for (const segment of url.slice(1).split('/')) {
    assert((await readdir(directory)).includes(segment), `Asset missing or filename case mismatch: ${url}`);
    directory = path.join(directory, segment);
  }
}
for (const p of projects) {
  assert(p.title && p.shortDescription && p.fullDescription && p.category, `Incomplete project ${p.id}`);
  assert(Array.isArray(p.techStack) && Array.isArray(p.metrics), `Invalid project data for ${p.title}`);
  for (const metric of p.metrics) assert(metric.label && typeof metric.value === 'string', 'Metrics must have explicit display values and units');
  for (const href of [p.githubLink, p.demoLink].filter(Boolean)) assert(new URL(href).protocol === 'https:', `Expected HTTPS: ${href}`);
  for (const image of p.images || []) await verifyAsset(image);
  if (p.coverImage) await verifyAsset(p.coverImage);
  for (const asset of Object.values(p.previewAssets || {})) await verifyAsset(asset);
  for (const crop of p.imageCrops || []) {
    assert(crop.x >= 0 && crop.y >= 0 && crop.width > 0 && crop.height > 0, 'Screenshot crops must be positive');
    assert(crop.x + crop.width <= 1920 && crop.y + crop.height <= 1080, 'Crop exceeds source screenshot dimensions');
  }
  assert(p.references?.length > 0, `Missing sources and references for ${p.title}`);
  for (const reference of p.references) {
    assert(reference.label && reference.kind, `Reference needs a label and attribution for ${p.title}`);
    if (reference.url.startsWith('/')) await verifyAsset(reference.url);
    else assert(new URL(reference.url).protocol === 'https:', `Expected HTTPS reference: ${reference.url}`);
  }
}
for (const document of documents) await verifyAsset(document.file);
console.log(`Content verified: ${projects.length} projects, all 11 original works preserved, ${documents.length} document assets checked with exact filename case.`);
