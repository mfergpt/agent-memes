const fs = require('fs');
const path = require('path');

const TEMPLATES_DIR = path.join(__dirname, '..', 'templates');

function listTemplates() {
  const files = fs.readdirSync(TEMPLATES_DIR).filter(f => f.endsWith('.json'));
  return files.map(f => {
    const meta = JSON.parse(fs.readFileSync(path.join(TEMPLATES_DIR, f), 'utf8'));
    return { name: meta.name, description: meta.description, zones: meta.textZones.map(z => z.id) };
  });
}

function loadTemplate(name) {
  const metaPath = path.join(TEMPLATES_DIR, `${name}.json`);
  if (!fs.existsSync(metaPath)) {
    throw new Error(`Template "${name}" not found. Run: node meme.js list`);
  }
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const imagePath = path.join(TEMPLATES_DIR, meta.image);
  if (!fs.existsSync(imagePath)) {
    throw new Error(`Template image "${meta.image}" not found. Run: npm run setup`);
  }
  return { meta, imagePath };
}

function addTemplate(name, imagePath, zones) {
  const destImage = `${name}.png`;
  fs.copyFileSync(imagePath, path.join(TEMPLATES_DIR, destImage));
  const meta = {
    name,
    description: `${name} meme template`,
    image: destImage,
    textZones: zones
  };
  fs.writeFileSync(path.join(TEMPLATES_DIR, `${name}.json`), JSON.stringify(meta, null, 2));
  console.log(`✅ Template "${name}" added`);
}

module.exports = { listTemplates, loadTemplate, addTemplate };
