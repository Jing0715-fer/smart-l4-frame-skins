export type WallpaperTone = 'dark' | 'mid' | 'light'

export interface WallpaperBlendMeta {
  /** Perceptual average luminance (Rec. 709), 0..1 */
  luma: number
  /** Classified luminance bucket for light/dark theme adaptation */
  tone: WallpaperTone
  /** Border-averaged hex color for seamless edge feathering */
  edgeColor: string
  /** Recommended CSS background-position anchor to keep character face framed */
  focalPosition: string
}

/**
 * Offline-analyzed luminance, tone bucket, and border color for all 102 character wallpapers.
 * Keys match `CharacterFrameEntry.id` in `characterRoster.ts`.
 */
export const CHARACTER_WALLPAPER_META: Readonly<Record<string, WallpaperBlendMeta>> = {
  'ai-claude': { luma: 0.471, tone: 'mid', edgeColor: '#6f5a4d', focalPosition: '50% 24%' },
  'ai-deepseek': { luma: 0.64, tone: 'light', edgeColor: '#86afcd', focalPosition: '50% 24%' },
  'ai-doubao': { luma: 0.749, tone: 'light', edgeColor: '#a7b6da', focalPosition: '50% 24%' },
  'ai-gemini': { luma: 0.424, tone: 'mid', edgeColor: '#4f4870', focalPosition: '50% 24%' },
  'ai-glm': { luma: 0.318, tone: 'dark', edgeColor: '#38393f', focalPosition: '50% 24%' },
  'ai-gpt': { luma: 0.776, tone: 'light', edgeColor: '#bac0c5', focalPosition: '50% 24%' },
  'ai-grok': { luma: 0.305, tone: 'dark', edgeColor: '#4d4245', focalPosition: '50% 24%' },
  'ai-qwen': { luma: 0.587, tone: 'light', edgeColor: '#858594', focalPosition: '50% 24%' },
  'avemujica-mutsumi': { luma: 0.31, tone: 'dark', edgeColor: '#38383b', focalPosition: '50% 24%' },
  'avemujica-nyamu': { luma: 0.351, tone: 'dark', edgeColor: '#6f4747', focalPosition: '50% 24%' },
  'avemujica-sakiko': { luma: 0.263, tone: 'dark', edgeColor: '#402f32', focalPosition: '50% 24%' },
  'avemujica-uika': { luma: 0.271, tone: 'dark', edgeColor: '#4e3027', focalPosition: '50% 24%' },
  'avemujica-umiri': { luma: 0.311, tone: 'dark', edgeColor: '#3b4451', focalPosition: '50% 24%' },
  'dota2-crystal_maiden': { luma: 0.485, tone: 'mid', edgeColor: '#4c6b88', focalPosition: '50% 24%' },
  'dota2-drow_ranger': { luma: 0.287, tone: 'dark', edgeColor: '#324148', focalPosition: '50% 24%' },
  'dota2-lina': { luma: 0.348, tone: 'dark', edgeColor: '#6b3d34', focalPosition: '50% 24%' },
  'dota2-queen_of_pain': { luma: 0.274, tone: 'dark', edgeColor: '#433d4e', focalPosition: '50% 24%' },
  'dota2-windranger': { luma: 0.478, tone: 'mid', edgeColor: '#566549', focalPosition: '50% 24%' },
  'endfield-argent_flow': { luma: 0.434, tone: 'mid', edgeColor: '#645c57', focalPosition: '50% 24%' },
  'endfield-chen_qianyu': { luma: 0.484, tone: 'mid', edgeColor: '#646b69', focalPosition: '50% 24%' },
  'endfield-gilberta': { luma: 0.547, tone: 'mid', edgeColor: '#929187', focalPosition: '50% 24%' },
  'endfield-laevatain': { luma: 0.302, tone: 'dark', edgeColor: '#4c332f', focalPosition: '50% 24%' },
  'endfield-perlica': { luma: 0.392, tone: 'mid', edgeColor: '#494a5a', focalPosition: '50% 24%' },
  'endfield-rossi': { luma: 0.326, tone: 'dark', edgeColor: '#3a3e42', focalPosition: '50% 24%' },
  'endfield-si': { luma: 0.626, tone: 'light', edgeColor: '#82959f', focalPosition: '50% 24%' },
  'endfield-tangtang': { luma: 0.405, tone: 'mid', edgeColor: '#44505b', focalPosition: '50% 24%' },
  'endfield-yvonne': { luma: 0.42, tone: 'mid', edgeColor: '#495661', focalPosition: '50% 24%' },
  'endfield-zhuang_fangyi': { luma: 0.438, tone: 'mid', edgeColor: '#4e5763', focalPosition: '50% 24%' },
  'eva-asuka_eva02': { luma: 0.376, tone: 'mid', edgeColor: '#64464c', focalPosition: '50% 24%' },
  'eva-kaworu_eva06': { luma: 0.339, tone: 'dark', edgeColor: '#31415c', focalPosition: '50% 24%' },
  'eva-mari_eva08': { luma: 0.592, tone: 'light', edgeColor: '#9f8498', focalPosition: '50% 24%' },
  'eva-rei_eva00': { luma: 0.454, tone: 'mid', edgeColor: '#475a6f', focalPosition: '50% 24%' },
  'eva-shinji_eva01': { luma: 0.399, tone: 'mid', edgeColor: '#744d46', focalPosition: '50% 24%' },
  'fgo-artoria_caster': { luma: 0.588, tone: 'light', edgeColor: '#758b87', focalPosition: '50% 24%' },
  'fgo-jeanne_alter': { luma: 0.291, tone: 'dark', edgeColor: '#623e4b', focalPosition: '50% 24%' },
  'fgo-mash_kyrielight': { luma: 0.499, tone: 'mid', edgeColor: '#67738f', focalPosition: '50% 24%' },
  'fgo-morgan': { luma: 0.415, tone: 'mid', edgeColor: '#465b76', focalPosition: '50% 24%' },
  'fgo-oberon': { luma: 0.38, tone: 'mid', edgeColor: '#3d506b', focalPosition: '50% 24%' },
  'frieren-fern': { luma: 0.363, tone: 'mid', edgeColor: '#41475a', focalPosition: '50% 24%' },
  'frieren-frieren': { luma: 0.418, tone: 'mid', edgeColor: '#39496a', focalPosition: '50% 24%' },
  'frieren-himmel': { luma: 0.659, tone: 'light', edgeColor: '#89a09d', focalPosition: '50% 24%' },
  'frieren-stark': { luma: 0.444, tone: 'mid', edgeColor: '#885b48', focalPosition: '50% 24%' },
  'fsn-archer_emiya': { luma: 0.318, tone: 'dark', edgeColor: '#58362a', focalPosition: '50% 24%' },
  'fsn-illyasviel': { luma: 0.462, tone: 'mid', edgeColor: '#5a6374', focalPosition: '50% 24%' },
  'fsn-rin_tohsaka': { luma: 0.251, tone: 'dark', edgeColor: '#35353f', focalPosition: '50% 24%' },
  'fsn-saber_artoria': { luma: 0.355, tone: 'dark', edgeColor: '#393d45', focalPosition: '50% 24%' },
  'fsn-sakura_matou': { luma: 0.415, tone: 'mid', edgeColor: '#635363', focalPosition: '50% 24%' },
  'fz-gilgamesh': { luma: 0.348, tone: 'dark', edgeColor: '#474644', focalPosition: '50% 24%' },
  'fz-irisviel': { luma: 0.447, tone: 'mid', edgeColor: '#5d6b7a', focalPosition: '50% 24%' },
  'fz-iskandar': { luma: 0.537, tone: 'mid', edgeColor: '#959088', focalPosition: '50% 24%' },
  'fz-kiritsugu': { luma: 0.263, tone: 'dark', edgeColor: '#303840', focalPosition: '50% 24%' },
  'fz-waver_velvet': { luma: 0.335, tone: 'dark', edgeColor: '#604045', focalPosition: '50% 24%' },
  'jjk-gojo': { luma: 0.285, tone: 'dark', edgeColor: '#353c57', focalPosition: '50% 24%' },
  'jjk-megumi': { luma: 0.27, tone: 'dark', edgeColor: '#283639', focalPosition: '50% 24%' },
  'jjk-nobara': { luma: 0.373, tone: 'mid', edgeColor: '#5f4d5e', focalPosition: '50% 24%' },
  'jjk-sukuna': { luma: 0.259, tone: 'dark', edgeColor: '#4c2e2d', focalPosition: '50% 24%' },
  'jjk-yuji': { luma: 0.298, tone: 'dark', edgeColor: '#343743', focalPosition: '50% 24%' },
  'makeine-anna_yanami': { luma: 0.624, tone: 'light', edgeColor: '#749ab4', focalPosition: '50% 24%' },
  'makeine-chika_komari': { luma: 0.571, tone: 'light', edgeColor: '#7b756a', focalPosition: '50% 24%' },
  'makeine-kaju_nukumizu': { luma: 0.524, tone: 'mid', edgeColor: '#7a7558', focalPosition: '50% 24%' },
  'makeine-lemon_yakishio': { luma: 0.574, tone: 'light', edgeColor: '#a57a63', focalPosition: '50% 24%' },
  'makeine-yumeko_shikiya': { luma: 0.614, tone: 'light', edgeColor: '#889196', focalPosition: '50% 24%' },
  'millsage-hotaru': { luma: 0.8, tone: 'light', edgeColor: '#b1cdd0', focalPosition: '50% 24%' },
  'millsage-houka': { luma: 0.55, tone: 'mid', edgeColor: '#7f7587', focalPosition: '50% 24%' },
  'millsage-kanata': { luma: 0.602, tone: 'light', edgeColor: '#8c8587', focalPosition: '50% 24%' },
  'millsage-mahoro': { luma: 0.559, tone: 'mid', edgeColor: '#727490', focalPosition: '50% 24%' },
  'millsage-nagi': { luma: 0.427, tone: 'mid', edgeColor: '#445768', focalPosition: '50% 24%' },
  'millsage-natsume': { luma: 0.487, tone: 'mid', edgeColor: '#8b5852', focalPosition: '50% 24%' },
  'mushoku-eris': { luma: 0.381, tone: 'mid', edgeColor: '#754a42', focalPosition: '50% 24%' },
  'mushoku-roxy': { luma: 0.44, tone: 'mid', edgeColor: '#4d5c73', focalPosition: '50% 24%' },
  'mushoku-rudeus': { luma: 0.522, tone: 'mid', edgeColor: '#76727a', focalPosition: '50% 24%' },
  'mushoku-sylphiette': { luma: 0.608, tone: 'light', edgeColor: '#7d866a', focalPosition: '50% 24%' },
  'mygo-anon': { luma: 0.674, tone: 'light', edgeColor: '#c79d86', focalPosition: '50% 24%' },
  'mygo-raana': { luma: 0.484, tone: 'mid', edgeColor: '#866852', focalPosition: '50% 24%' },
  'mygo-soyo': { luma: 0.54, tone: 'mid', edgeColor: '#797e6a', focalPosition: '50% 24%' },
  'mygo-taki': { luma: 0.275, tone: 'dark', edgeColor: '#3d3a4e', focalPosition: '50% 24%' },
  'mygo-tomori': { luma: 0.412, tone: 'mid', edgeColor: '#4e5062', focalPosition: '50% 24%' },
  'nte-chiz': { luma: 0.563, tone: 'light', edgeColor: '#7a6e83', focalPosition: '50% 24%' },
  'nte-fadia': { luma: 0.305, tone: 'dark', edgeColor: '#393953', focalPosition: '50% 24%' },
  'nte-hathor': { luma: 0.503, tone: 'mid', edgeColor: '#66656b', focalPosition: '50% 24%' },
  'nte-mint': { luma: 0.482, tone: 'mid', edgeColor: '#67646f', focalPosition: '50% 24%' },
  'nte-nanally': { luma: 0.361, tone: 'mid', edgeColor: '#484655', focalPosition: '50% 24%' },
  'quintuplets-ichika_nakano': { luma: 0.6, tone: 'light', edgeColor: '#9d8387', focalPosition: '50% 24%' },
  'quintuplets-itsuki_nakano': { luma: 0.526, tone: 'mid', edgeColor: '#81705a', focalPosition: '50% 24%' },
  'quintuplets-miku_nakano': { luma: 0.585, tone: 'light', edgeColor: '#948e8c', focalPosition: '50% 24%' },
  'quintuplets-nino_nakano': { luma: 0.648, tone: 'light', edgeColor: '#ab989a', focalPosition: '50% 24%' },
  'quintuplets-yotsuba_nakano': { luma: 0.67, tone: 'light', edgeColor: '#859d9d', focalPosition: '50% 24%' },
  'wow-alexstrasza': { luma: 0.494, tone: 'mid', edgeColor: '#94725d', focalPosition: '50% 24%' },
  'wow-jaina': { luma: 0.388, tone: 'mid', edgeColor: '#3d5362', focalPosition: '50% 24%' },
  'wow-sylvanas': { luma: 0.242, tone: 'dark', edgeColor: '#3c333f', focalPosition: '50% 24%' },
  'wow-tyrande': { luma: 0.354, tone: 'dark', edgeColor: '#293946', focalPosition: '50% 24%' },
  'wow-whitemane': { luma: 0.374, tone: 'mid', edgeColor: '#6d4b3d', focalPosition: '50% 24%' },
  'wuwa-camellya': { luma: 0.359, tone: 'dark', edgeColor: '#544244', focalPosition: '50% 24%' },
  'wuwa-cantarella': { luma: 0.483, tone: 'mid', edgeColor: '#476b87', focalPosition: '50% 24%' },
  'wuwa-carlotta': { luma: 0.431, tone: 'mid', edgeColor: '#5d5960', focalPosition: '50% 24%' },
  'wuwa-cartethyia': { luma: 0.635, tone: 'light', edgeColor: '#98887a', focalPosition: '50% 24%' },
  'wuwa-changli': { luma: 0.369, tone: 'mid', edgeColor: '#673835', focalPosition: '50% 24%' },
  'wuwa-iuno': { luma: 0.343, tone: 'dark', edgeColor: '#373f45', focalPosition: '50% 24%' },
  'wuwa-jinhsi': { luma: 0.626, tone: 'light', edgeColor: '#7c8687', focalPosition: '50% 24%' },
  'wuwa-phrolova': { luma: 0.242, tone: 'dark', edgeColor: '#43242b', focalPosition: '50% 24%' },
  'wuwa-shorekeeper': { luma: 0.309, tone: 'dark', edgeColor: '#1e304c', focalPosition: '50% 24%' },
  'wuwa-zani': { luma: 0.507, tone: 'mid', edgeColor: '#7a6a56', focalPosition: '50% 24%' },
}

export function classifyWallpaperTone(luma: number): WallpaperTone {
  if (luma < 0.36) return 'dark'
  if (luma > 0.56) return 'light'
  return 'mid'
}

export function getCharacterWallpaperMeta(characterId: string): WallpaperBlendMeta | undefined {
  return CHARACTER_WALLPAPER_META[characterId]
}

/**
 * Best-effort metadata lookup when a user pastes a URL or uploads a file
 * whose path/name contains a known character ID or slug (e.g. `09_wuwa/jinhsi.jpg`).
 */
export function inferWallpaperMetaFromPath(pathOrUrl: string): WallpaperBlendMeta | undefined {
  const normalized = pathOrUrl.trim().toLowerCase()
  if (!normalized || normalized.startsWith('data:')) return undefined
  const clean = normalized.split(/[?#]/)[0] ?? normalized
  const segments = clean.split('/').filter(Boolean)
  const file = segments[segments.length - 1] ?? ''
  const stem = file.replace(/\.[a-z0-9]+$/i, '').replace(/^\d+_/, '')
  const parent = (segments[segments.length - 2] ?? '').replace(/^\d+_/, '')

  if (parent && stem) {
    const exact = CHARACTER_WALLPAPER_META[`${parent}-${stem}`]
    if (exact) return exact
  }
  if (stem === 'doubao_seed') return CHARACTER_WALLPAPER_META['ai-doubao']

  const candidates = Object.entries(CHARACTER_WALLPAPER_META).filter(
    ([id]) => id === stem || id.endsWith(`-${stem}`),
  )
  return candidates.length === 1 ? candidates[0]![1] : undefined
}
