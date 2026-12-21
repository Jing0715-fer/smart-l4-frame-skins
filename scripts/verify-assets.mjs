#!/usr/bin/env node
/**
 * Verify completeness of all 102 character frame assets, wallpapers, thumbnails,
 * and wallpaper metadata entries in smart-l4-frame-skins.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

const rosterPath = path.join(rootDir, 'src', 'characterRoster.ts')
const metaPath = path.join(rootDir, 'src', 'wallpaperMeta.ts')
const assetsDir = path.join(rootDir, 'assets')

const rosterSrc = fs.readFileSync(rosterPath, 'utf8')
const metaSrc = fs.readFileSync(metaPath, 'utf8')

// Parse makeChar('series', 'slug', 'name', 'nameEn', '#HEX'[, 'idOverride'])
const charRegex = /makeChar\(\s*'([^']+)'\s*,\s*'([^']+)'\s*,\s*'[^']*'\s*,\s*'[^']*'\s*,\s*'[^']+'(?:\s*,\s*'([^']+)')?\s*\)/g
const characters = []
for (const match of rosterSrc.matchAll(charRegex)) {
  const [, series, slug, idOverride] = match
  characters.push({
    id: idOverride ?? `${series}-${slug}`,
    series,
    slug,
  })
}

if (characters.length === 0) {
  console.error('ERROR: No characters parsed from src/characterRoster.ts')
  process.exit(1)
}

const checkFile = (relPath) => {
  const full = path.join(assetsDir, relPath)
  try {
    const stat = fs.statSync(full)
    return stat.isFile() && stat.size > 0
  } catch {
    return false
  }
}

const missingFrames = []
const missingWallpapers = []
const missingThumbs = []
const missingMeta = []

for (const { id, series, slug } of characters) {
  for (const slot of ['latest', 'best-res', 'final-map']) {
    const rel = path.join('characters', series, slug, `${slot}.webp`)
    if (!checkFile(rel)) missingFrames.push(rel)
  }

  const wpRel = path.join('wallpapers', series, `${slug}.webp`)
  if (!checkFile(wpRel)) missingWallpapers.push(wpRel)

  const thumbRel = path.join('wallpapers', 'thumbs', series, `${slug}.webp`)
  if (!checkFile(thumbRel)) missingThumbs.push(thumbRel)

  const metaPattern = new RegExp(`'${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'\\s*:`)
  if (!metaPattern.test(metaSrc)) missingMeta.push(id)
}

const totalChars = characters.length
const totalFrames = totalChars * 3

console.log(`SMART L4 Frame Skins Asset Verification (${totalChars} characters)`)
console.log(`  Animated frames : ${totalFrames - missingFrames.length}/${totalFrames}`)
console.log(`  Wallpapers      : ${totalChars - missingWallpapers.length}/${totalChars}`)
console.log(`  Thumbnails      : ${totalChars - missingThumbs.length}/${totalChars}`)
console.log(`  Wallpaper meta  : ${totalChars - missingMeta.length}/${totalChars}`)

const reportMissing = (label, list) => {
  if (list.length === 0) return
  console.error(`\nMissing ${label} (${list.length}):`)
  for (const item of list.slice(0, 20)) {
    console.error(`  - ${item}`)
  }
  if (list.length > 20) {
    console.error(`  ... and ${list.length - 20} more`)
  }
}

reportMissing('animated frames', missingFrames)
reportMissing('wallpapers', missingWallpapers)
reportMissing('thumbnails', missingThumbs)
reportMissing('wallpaperMeta entries', missingMeta)

const totalMissing =
  missingFrames.length + missingWallpapers.length + missingThumbs.length + missingMeta.length

if (totalMissing > 0) {
  process.exit(1)
}

console.log('\nOK: All character frames, wallpapers, thumbnails, and metadata are complete.')
