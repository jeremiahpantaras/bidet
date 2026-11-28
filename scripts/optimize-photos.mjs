// Usage: node scripts/optimize-photos.mjs <folder-of-original-photos>
// Resizes + compresses every jpg/png into public/photos and writes src/photos.json
import sharp from 'sharp'
import { readdir, mkdir, writeFile, readFile } from 'node:fs/promises'
import { join, parse } from 'node:path'

const src = process.argv[2]
if (!src) throw new Error('Pass the folder with the original photos')

const outDir = 'public/photos'
await mkdir(outDir, { recursive: true })

// Photos without her in them are skipped — see scripts/excluded.json
const excluded = JSON.parse(await readFile('scripts/excluded.json', 'utf8'))
const toId = (f) => parse(f).name.replace(/[^a-z0-9_-]/gi, '_').toLowerCase()
const isExcluded = (f) =>
  excluded.ids.includes(toId(f)) || excluded.prefixes.some((p) => toId(f).startsWith(p))

const files = (await readdir(src))
  .filter((f) => /\.(jpe?g|png|webp|heic)$/i.test(f) && !isExcluded(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))

const manifest = []
let i = 0
const queue = [...files]

async function work() {
  while (queue.length) {
    const file = queue.shift()
    const id = toId(file)
    const img = sharp(join(src, file), { failOn: 'none' }).rotate() // honour EXIF orientation
    const buf = await img.toBuffer({ resolveWithObject: true })
    const { width, height } = buf.info
    const base = sharp(buf.data)
    await base.clone().resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80 }).toFile(join(outDir, `${id}.webp`))
    await base.clone().resize({ width: 720, height: 720, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 72 }).toFile(join(outDir, `${id}-sm.webp`))
    const { dominant } = await base.clone().resize(64).stats()
    manifest.push({
      id,
      src: `/photos/${id}.webp`,
      sm: `/photos/${id}-sm.webp`,
      w: width,
      h: height,
      tint: `rgb(${dominant.r},${dominant.g},${dominant.b})`,
    })
    console.log(`${++i}/${files.length} ${file}`)
  }
}

await Promise.all(Array.from({ length: 6 }, work))
manifest.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))
await writeFile('src/photos.json', JSON.stringify(manifest, null, 2))
console.log(`Wrote ${manifest.length} photos`)
