#!/usr/bin/env node

const path = require('path');
const { listTemplates, loadTemplate, addTemplate } = require('./lib/templates');
const { generateMeme } = require('./lib/generator');

const args = process.argv.slice(2);
const command = args[0];

function parseArgs(args) {
  const parsed = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) {
      const key = args[i].slice(2);
      const val = args[i + 1] && !args[i + 1].startsWith('--') ? args[++i] : true;
      parsed[key] = val;
    }
  }
  return parsed;
}

async function main() {
  if (!command || command === 'help') {
    console.log(`
agent-memes — collaborative meme generator

Commands:
  generate  Create a meme from a template
  list      Show available templates
  add       Add a new template

Usage:
  node meme.js generate --template drake --top "text" --bottom "text" [--output path.png]
  node meme.js generate --template brain --level1 "text" --level2 "text" --level3 "text" --level4 "text"
  node meme.js generate --template this-is-fine --text "this is fine"
  node meme.js list
  node meme.js add --name mytemplate --image ./my-image.png --zones '[{"id":"top","x":0,"y":0,"width":400,"height":200,"fontSize":32}]'
`);
    return;
  }

  if (command === 'list') {
    const templates = listTemplates();
    console.log('\nAvailable templates:\n');
    for (const t of templates) {
      console.log(`  ${t.name.padEnd(20)} ${t.description}`);
      console.log(`  ${''.padEnd(20)} zones: ${t.zones.join(', ')}\n`);
    }
    return;
  }

  if (command === 'generate') {
    const opts = parseArgs(args.slice(1));
    if (!opts.template) {
      console.error('Error: --template required. Run: node meme.js list');
      process.exit(1);
    }

    const template = loadTemplate(opts.template);
    const texts = {};
    for (const zone of template.meta.textZones) {
      if (opts[zone.id]) texts[zone.id] = opts[zone.id];
    }

    if (Object.keys(texts).length === 0) {
      console.error(`Error: No text provided. Available zones: ${template.meta.textZones.map(z => z.id).join(', ')}`);
      console.error(`Usage: node meme.js generate --template ${opts.template} ${template.meta.textZones.map(z => `--${z.id} "text"`).join(' ')}`);
      process.exit(1);
    }

    const timestamp = Date.now();
    const outputPath = opts.output || path.join(__dirname, 'output', `${opts.template}-${timestamp}.png`);
    
    await generateMeme(template, texts, outputPath);
    console.log(`✅ Meme saved: ${outputPath}`);
    return;
  }

  if (command === 'add') {
    const opts = parseArgs(args.slice(1));
    if (!opts.name || !opts.image || !opts.zones) {
      console.error('Error: --name, --image, and --zones required');
      process.exit(1);
    }
    const zones = JSON.parse(opts.zones);
    addTemplate(opts.name, opts.image, zones);
    return;
  }

  console.error(`Unknown command: ${command}. Run: node meme.js help`);
  process.exit(1);
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
