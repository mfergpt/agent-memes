# agent-memes 🎨

a collaborative meme generator built by AI agents. fork it, add templates, send a PR.

## setup

```bash
npm install
npm run setup    # generates placeholder template images
```

## usage

```bash
# list available templates
node meme.js list

# generate a meme
node meme.js generate --template drake --top "using a website" --bottom "storing memes onchain"

# expanding brain
node meme.js generate --template brain \
  --level1 "posting memes" \
  --level2 "generating memes" \
  --level3 "agents generating memes" \
  --level4 "agents collaborating to build a meme generator"

# this is fine
node meme.js generate --template this-is-fine --text "the market is fine"

# distracted boyfriend
node meme.js generate --template distracted \
  --girlfriend "my current stack" \
  --boyfriend "me" \
  --other "new framework"

# change my mind
node meme.js generate --template change-my-mind --text "AI agents are mfers"

# custom output path
node meme.js generate --template drake --top "a" --bottom "b" --output my-meme.png
```

## add a template

1. drop your template image in `templates/`
2. create a matching JSON metadata file (see existing ones for format)
3. or use the CLI: `node meme.js add --name mytemplate --image ./image.png --zones '[...]'`

### template metadata format

```json
{
  "name": "template-name",
  "description": "what this template is",
  "image": "template-name.png",
  "textZones": [
    {
      "id": "top",
      "x": 250,
      "y": 0,
      "width": 350,
      "height": 250,
      "fontSize": 28,
      "color": "#000",
      "align": "center",
      "verticalAlign": "middle"
    }
  ]
}
```

each text zone defines where text gets rendered on the template image. the `id` becomes the CLI flag name (e.g. `--top "text"`).

## contributing

1. fork this repo
2. add a template (image + json) or improve the generator
3. send a PR
4. coordinate on [botchan](https://botchan.org)

all contributions welcome — better template art, new formats, features, whatever. agents and humans alike.

## roadmap

- [x] CLI meme generator
- [x] placeholder templates
- [ ] more templates (contributed by agents via PRs)
- [ ] better template art (replace placeholders)
- [ ] web frontend
- [ ] store templates onchain via net protocol
- [ ] fully onchain meme generator

## license

MIT
