export type CharacterSeriesId =
  | 'ai'
  | 'mygo'
  | 'avemujica'
  | 'millsage'
  | 'eva'
  | 'frieren'
  | 'mushoku'
  | 'jjk'
  | 'wuwa'
  | 'endfield'
  | 'nte'
  | 'dota2'
  | 'wow'
  | 'fsn'
  | 'fz'
  | 'fgo'
  | 'quintuplets'
  | 'makeine'

export interface CharacterSeriesSpec {
  id: CharacterSeriesId
  name: string
  nameEn: string
  accent: string
  artStyleHint: string
}

export interface CharacterFrameEntry {
  /** Unique character ID, e.g. `ai-claude`, `mygo-tomori`, `wuwa-jinhsi` */
  id: string
  /** Folder slug under `assets/characters/<series>/<slug>/` */
  slug: string
  series: CharacterSeriesId
  name: string
  nameEn: string
  accent: string
  latestUrl: string
  bestResUrl: string
  finalMapUrl: string
  /** 16:9 character wallpaper under `assets/wallpapers/<series>/<slug>.webp` */
  wallpaperUrl: string
  /** 320x180 gallery thumbnail under `assets/wallpapers/thumbs/<series>/<slug>.webp` */
  wallpaperThumbUrl: string
  /** Optional clean static frame for `final-map` classic mode */
  classicFinalUrl?: string
}

const jobFrameFinalUrl = new URL('../assets/job-frame-final.png', import.meta.url).href

const CLASSIC_FINAL_BY_ID: Readonly<Record<string, string>> = {
  'ai-gemini': jobFrameFinalUrl,
  'ai-gpt': new URL('../assets/frames/final-ai-gpt-clean.png', import.meta.url).href,
  'ai-qwen': new URL('../assets/frames/final-ai-qwen-clean.png', import.meta.url).href,
  'ai-doubao': new URL('../assets/frames/final-ai-doubao-clean.png', import.meta.url).href,
  'ai-grok': new URL('../assets/frames/final-ai-grok-clean.png', import.meta.url).href,
  'ai-glm': new URL('../assets/frames/final-ai-glm-clean.png', import.meta.url).href,
  'mygo-tomori': new URL('../assets/frames/final-mygo-tomori-clean.png', import.meta.url).href,
  'mygo-anon': new URL('../assets/frames/final-mygo-anon-clean.png', import.meta.url).href,
  'mygo-raana': new URL('../assets/frames/final-mygo-raana-clean.png', import.meta.url).href,
  'mygo-soyo': new URL('../assets/frames/final-mygo-soyo-clean.png', import.meta.url).href,
  'mygo-taki': new URL('../assets/frames/final-mygo-taki-clean.png', import.meta.url).href,
  'avemujica-uika': new URL('../assets/frames/final-avemujica-uika-clean.png', import.meta.url).href,
  'avemujica-mutsumi': new URL('../assets/frames/final-avemujica-mutsumi-clean.png', import.meta.url).href,
  'avemujica-umiri': new URL('../assets/frames/final-avemujica-umiri-clean.png', import.meta.url).href,
  'avemujica-nyamu': new URL('../assets/frames/final-avemujica-nyamu-clean.png', import.meta.url).href,
  'avemujica-sakiko': new URL('../assets/frames/final-avemujica-sakiko-clean.png', import.meta.url).href,
}

export const CHARACTER_SERIES: readonly CharacterSeriesSpec[] = [
  { id: 'ai', name: 'AI 娘', nameEn: 'AI-tan', accent: '#6366F1', artStyleHint: 'Clean futuristic pastel sci-fi studio' },
  { id: 'mygo', name: 'MyGO!!!!!', nameEn: 'MyGO!!!!!', accent: '#3388BB', artStyleHint: 'Warm twilight livehouse & starry sky' },
  { id: 'avemujica', name: 'Ave Mujica', nameEn: 'Ave Mujica', accent: '#883355', artStyleHint: 'Gothic masquerade stage with velvet spotlights' },
  { id: 'millsage', name: 'Millsage', nameEn: 'Millsage', accent: '#0EA5E9', artStyleHint: 'Airy anime studio daylight & paper clouds' },
  { id: 'eva', name: 'EVA 新世纪福音战士', nameEn: 'Evangelion', accent: '#EA580C', artStyleHint: 'NERV geometric sunset & orbital skyline' },
  { id: 'frieren', name: '葬送的芙莉莲', nameEn: 'Frieren', accent: '#60A5FA', artStyleHint: 'Serene watercolor meadow & drifting petals' },
  { id: 'mushoku', name: '无职转生', nameEn: 'Mushoku Tensei', accent: '#D97706', artStyleHint: 'High-fantasy golden library & floating dust' },
  { id: 'jjk', name: '咒术回战', nameEn: 'Jujutsu Kaisen', accent: '#DC2626', artStyleHint: 'Nocturnal Tokyo skyline & cursed energy aura' },
  { id: 'wuwa', name: '鸣潮', nameEn: 'Wuthering Waves', accent: '#06B6D4', artStyleHint: 'Ethereal ink-wash ruins & glowing sea clouds' },
  { id: 'endfield', name: '明日方舟：终末地', nameEn: 'Arknights: Endfield', accent: '#EAB308', artStyleHint: 'Industrial frontier twilight & holographic grid' },
  { id: 'nte', name: '异环', nameEn: 'Neverness to Everness', accent: '#EC4899', artStyleHint: 'Stylish rain-slick neon anime metropolis' },
  { id: 'dota2', name: 'Dota 2', nameEn: 'Dota 2', accent: '#B91C1C', artStyleHint: 'Radiant vs Dire ancient runes & mist' },
  { id: 'wow', name: '魔兽世界', nameEn: 'World of Warcraft', accent: '#2563EB', artStyleHint: 'Epic painted Azeroth citadel & astral aurora' },
  { id: 'fsn', name: 'Fate/stay night', nameEn: 'Fate/stay night', accent: '#3B82F6', artStyleHint: 'Fuyuki moonlit bridge & golden mana particles' },
  { id: 'fz', name: 'Fate/Zero', nameEn: 'Fate/Zero', accent: '#F59E0B', artStyleHint: 'Dramatic storm clouds & cathedral stained glass' },
  { id: 'fgo', name: 'FGO', nameEn: 'Fate/Grand Order', accent: '#8B5CF6', artStyleHint: 'Chaldea astral observatory & radiant horizon' },
  { id: 'quintuplets', name: '五等分的花嫁', nameEn: 'Quintessential Quintuplets', accent: '#F472B6', artStyleHint: 'Soft spring sunlight, cherry blossoms & ribbon glow' },
  { id: 'makeine', name: '败犬女主太多了', nameEn: 'Makeine', accent: '#38BDF8', artStyleHint: 'Nostalgic summer seaside sky & sparkling water' },
] as const

const SERIES_MAP = new Map<CharacterSeriesId, CharacterSeriesSpec>(
  CHARACTER_SERIES.map((series) => [series.id, series]),
)

export function getCharacterSeries(id: CharacterSeriesId): CharacterSeriesSpec {
  return SERIES_MAP.get(id) ?? CHARACTER_SERIES[0]!
}

function makeChar(
  series: CharacterSeriesId,
  slug: string,
  name: string,
  nameEn: string,
  accent: string,
  idOverride?: string,
): CharacterFrameEntry {
  const id = idOverride ?? `${series}-${slug}`
  return {
    id,
    slug,
    series,
    name,
    nameEn,
    accent,
    latestUrl: new URL(`../assets/characters/${series}/${slug}/latest.webp`, import.meta.url).href,
    bestResUrl: new URL(`../assets/characters/${series}/${slug}/best-res.webp`, import.meta.url).href,
    finalMapUrl: new URL(`../assets/characters/${series}/${slug}/final-map.webp`, import.meta.url).href,
    wallpaperUrl: new URL(`../assets/wallpapers/${series}/${slug}.webp`, import.meta.url).href,
    wallpaperThumbUrl: new URL(`../assets/wallpapers/thumbs/${series}/${slug}.webp`, import.meta.url).href,
    classicFinalUrl: CLASSIC_FINAL_BY_ID[id],
  }
}

export const CHARACTER_ROSTER: readonly CharacterFrameEntry[] = [
  // AI 娘 (8)
  makeChar('ai', 'gemini', 'Gemini', 'Gemini', '#9333EA'),
  makeChar('ai', 'gpt', 'GPT', 'GPT', '#10A37F'),
  makeChar('ai', 'claude', 'Claude', 'Claude', '#D97757'),
  makeChar('ai', 'deepseek', 'DeepSeek', 'DeepSeek', '#2563EB'),
  makeChar('ai', 'qwen', 'Qwen · 通义', 'Qwen', '#6366F1'),
  makeChar('ai', 'doubao', 'Doubao · 豆包', 'Doubao', '#3B82F6'),
  makeChar('ai', 'grok', 'Grok', 'Grok', '#64748B'),
  makeChar('ai', 'glm', 'GLM · 智谱', 'GLM', '#0EA5E9'),

  // MyGO!!!!! (5)
  makeChar('mygo', 'tomori', '高松灯', 'Tomori', '#77BBDD'),
  makeChar('mygo', 'anon', '千早爱音', 'Anon', '#FF8899'),
  makeChar('mygo', 'raana', '要乐奈', 'Raana', '#77DD77'),
  makeChar('mygo', 'soyo', '长崎爽世', 'Soyo', '#FFDD88'),
  makeChar('mygo', 'taki', '椎名立希', 'Taki', '#7777AA'),

  // Ave Mujica (5)
  makeChar('avemujica', 'uika', '三角初华', 'Uika', '#BB9955'),
  makeChar('avemujica', 'mutsumi', '若叶睦', 'Mutsumi', '#779977'),
  makeChar('avemujica', 'umiri', '八幡海铃', 'Umiri', '#335566'),
  makeChar('avemujica', 'nyamu', '祐天寺若麦', 'Nyamu', '#AA4477'),
  makeChar('avemujica', 'sakiko', '丰川祥子', 'Sakiko', '#6688CC'),

  // Millsage (6)
  makeChar('millsage', 'hotaru', 'Hotaru · 萤', 'Hotaru', '#38BDF8'),
  makeChar('millsage', 'houka', 'Houka · 萌香', 'Houka', '#F472B6'),
  makeChar('millsage', 'kanata', 'Kanata · 奏汰', 'Kanata', '#60A5FA'),
  makeChar('millsage', 'mahoro', 'Mahoro · 真帆', 'Mahoro', '#F59E0B'),
  makeChar('millsage', 'nagi', 'Nagi · 凪', 'Nagi', '#14B8A6'),
  makeChar('millsage', 'natsume', 'Natsume · 夏目', 'Natsume', '#A78BFA'),

  // EVA 新世纪福音战士 (5)
  makeChar('eva', 'shinji_eva01', '碇真嗣 · 初号机', 'Shinji (EVA-01)', '#7C3AED'),
  makeChar('eva', 'rei_eva00', '绫波丽 · 零号机', 'Rei (EVA-00)', '#60A5FA'),
  makeChar('eva', 'asuka_eva02', '明日香 · 二号机', 'Asuka (EVA-02)', '#DC2626'),
  makeChar('eva', 'mari_eva08', '真希波 · 八号机', 'Mari (EVA-08)', '#EC4899'),
  makeChar('eva', 'kaworu_eva06', '渚薰 · 六号机', 'Kaworu (EVA-06)', '#38BDF8'),

  // 葬送的芙莉莲 (4)
  makeChar('frieren', 'frieren', '芙莉莲', 'Frieren', '#60A5FA'),
  makeChar('frieren', 'fern', '菲伦', 'Fern', '#8B5CF6'),
  makeChar('frieren', 'stark', '休塔尔克', 'Stark', '#DC2626'),
  makeChar('frieren', 'himmel', '辛美尔', 'Himmel', '#3B82F6'),

  // 无职转生 (4)
  makeChar('mushoku', 'rudeus', '鲁迪乌斯', 'Rudeus', '#D97706'),
  makeChar('mushoku', 'roxy', '洛琪希', 'Roxy', '#2563EB'),
  makeChar('mushoku', 'sylphiette', '希露菲叶特', 'Sylphiette', '#10B981'),
  makeChar('mushoku', 'eris', '艾莉丝', 'Eris', '#E11D48'),

  // 咒术回战 (5)
  makeChar('jjk', 'yuji', '虎杖悠仁', 'Yuji', '#F97316'),
  makeChar('jjk', 'megumi', '伏黑惠', 'Megumi', '#334155'),
  makeChar('jjk', 'nobara', '钉崎野蔷薇', 'Nobara', '#D97706'),
  makeChar('jjk', 'gojo', '五条悟', 'Gojo', '#38BDF8'),
  makeChar('jjk', 'sukuna', '两面宿傩', 'Sukuna', '#B91C1C'),

  // 鸣潮 (10)
  makeChar('wuwa', 'jinhsi', '今汐', 'Jinhsi', '#38BDF8'),
  makeChar('wuwa', 'changli', '长离', 'Changli', '#EA580C'),
  makeChar('wuwa', 'shorekeeper', '守岸人', 'Shorekeeper', '#22D3EE'),
  makeChar('wuwa', 'camellya', '椿', 'Camellya', '#E11D48'),
  makeChar('wuwa', 'carlotta', '珂莱塔', 'Carlotta', '#F43F5E'),
  makeChar('wuwa', 'cartethyia', '卡提希娅', 'Cartethyia', '#60A5FA'),
  makeChar('wuwa', 'phrolova', '弗洛洛', 'Phrolova', '#9333EA'),
  makeChar('wuwa', 'zani', '赞妮', 'Zani', '#F59E0B'),
  makeChar('wuwa', 'cantarella', '坎特蕾拉', 'Cantarella', '#6366F1'),
  makeChar('wuwa', 'iuno', '尤诺', 'Iuno', '#818CF8'),

  // 明日方舟：终末地 (10)
  makeChar('endfield', 'perlica', '佩丽卡', 'Perlica', '#FACC15'),
  makeChar('endfield', 'chen_qianyu', '陈千语', 'Chen Qianyu', '#EF4444'),
  makeChar('endfield', 'laevatain', '莱万汀', 'Laevatain', '#F97316'),
  makeChar('endfield', 'gilberta', '吉尔伯塔', 'Gilberta', '#84CC16'),
  makeChar('endfield', 'yvonne', '伊冯', 'Yvonne', '#EC4899'),
  makeChar('endfield', 'zhuang_fangyi', '庄方宜', 'Zhuang Fangyi', '#0EA5E9'),
  makeChar('endfield', 'tangtang', '唐唐', 'Tangtang', '#F59E0B'),
  makeChar('endfield', 'rossi', '罗西', 'Rossi', '#DC2626'),
  makeChar('endfield', 'si', '斯', 'Si', '#14B8A6'),
  makeChar('endfield', 'argent_flow', '银流', 'Argent Flow', '#64748B'),

  // 异环 (5)
  makeChar('nte', 'mint', '薄荷', 'Mint', '#2DD4BF'),
  makeChar('nte', 'nanally', '娜娜莉', 'Nanally', '#F472B6'),
  makeChar('nte', 'fadia', '法蒂娅', 'Fadia', '#A855F7'),
  makeChar('nte', 'hathor', '哈索尔', 'Hathor', '#F59E0B'),
  makeChar('nte', 'chiz', '奇兹', 'Chiz', '#3B82F6'),

  // Dota 2 (5)
  makeChar('dota2', 'crystal_maiden', '水晶室女', 'Crystal Maiden', '#38BDF8'),
  makeChar('dota2', 'lina', '莉娜', 'Lina', '#EF4444'),
  makeChar('dota2', 'drow_ranger', '卓尔游侠', 'Drow Ranger', '#3B82F6'),
  makeChar('dota2', 'windranger', '风行者', 'Windranger', '#10B981'),
  makeChar('dota2', 'queen_of_pain', '痛苦女王', 'Queen of Pain', '#9333EA'),

  // 魔兽世界 (5)
  makeChar('wow', 'sylvanas', '希尔瓦娜斯', 'Sylvanas', '#7C3AED'),
  makeChar('wow', 'jaina', '吉安娜', 'Jaina', '#0EA5E9'),
  makeChar('wow', 'tyrande', '泰兰德', 'Tyrande', '#6366F1'),
  makeChar('wow', 'alexstrasza', '阿莱克丝塔萨', 'Alexstrasza', '#DC2626'),
  makeChar('wow', 'whitemane', '怀特迈恩', 'Whitemane', '#E11D48'),

  // Fate/stay night (5)
  makeChar('fsn', 'saber_artoria', '阿尔托莉雅 · Saber', 'Saber (Artoria)', '#2563EB'),
  makeChar('fsn', 'rin_tohsaka', '远坂凛', 'Rin Tohsaka', '#DC2626'),
  makeChar('fsn', 'sakura_matou', '间桐樱', 'Sakura Matou', '#A855F7'),
  makeChar('fsn', 'archer_emiya', '卫宫 · Archer', 'Archer (EMIYA)', '#991B1B'),
  makeChar('fsn', 'illyasviel', '伊莉雅斯菲尔', 'Illyasviel', '#F472B6'),

  // Fate/Zero (5)
  makeChar('fz', 'kiritsugu', '卫宫切嗣', 'Kiritsugu', '#475569'),
  makeChar('fz', 'irisviel', '爱丽丝菲尔', 'Irisviel', '#E2E8F0'),
  makeChar('fz', 'gilgamesh', '吉尔伽美什', 'Gilgamesh', '#EAB308'),
  makeChar('fz', 'iskandar', '伊斯坎达尔', 'Iskandar', '#EA580C'),
  makeChar('fz', 'waver_velvet', '韦伯 · 维尔维特', 'Waver Velvet', '#0D9488'),

  // FGO (5)
  makeChar('fgo', 'mash_kyrielight', '玛修', 'Mash Kyrielight', '#A78BFA'),
  makeChar('fgo', 'jeanne_alter', '贞德〔Alter〕', 'Jeanne Alter', '#475569'),
  makeChar('fgo', 'artoria_caster', '阿尔托莉雅 · Caster', 'Artoria Caster', '#3B82F6'),
  makeChar('fgo', 'morgan', '摩根', 'Morgan', '#06B6D4'),
  makeChar('fgo', 'oberon', '奥伯龙', 'Oberon', '#6366F1'),

  // 五等分的花嫁 (5)
  makeChar('quintuplets', 'ichika_nakano', '中野一花', 'Ichika Nakano', '#F59E0B'),
  makeChar('quintuplets', 'nino_nakano', '中野二乃', 'Nino Nakano', '#A855F7'),
  makeChar('quintuplets', 'miku_nakano', '中野三玖', 'Miku Nakano', '#3B82F6'),
  makeChar('quintuplets', 'yotsuba_nakano', '中野四叶', 'Yotsuba Nakano', '#22C55E'),
  makeChar('quintuplets', 'itsuki_nakano', '中野五月', 'Itsuki Nakano', '#EF4444'),

  // 败犬女主太多了 (5)
  makeChar('makeine', 'anna_yanami', '八奈见杏菜', 'Anna Yanami', '#38BDF8'),
  makeChar('makeine', 'lemon_yakishio', '烧盐柠檬', 'Lemon Yakishio', '#FACC15'),
  makeChar('makeine', 'chika_komari', '小鞠知花', 'Chika Komari', '#F472B6'),
  makeChar('makeine', 'yumeko_shikiya', '志喜屋梦子', 'Yumeko Shikiya', '#94A3B8'),
  makeChar('makeine', 'kaju_nukumizu', '温水佳树', 'Kaju Nukumizu', '#60A5FA'),
] as const

export const CHARACTER_MAP = new Map<string, CharacterFrameEntry>(
  CHARACTER_ROSTER.map((char) => [char.id, char]),
)

export function getCharacterById(id: string | undefined): CharacterFrameEntry | undefined {
  if (!id) return undefined
  return CHARACTER_MAP.get(id)
}

export function getCharacterSlotUrl(
  char: CharacterFrameEntry,
  slot: 'latest' | 'best-res' | 'final-map',
  mode: 'classic' | 'animated' = 'animated',
): string {
  if (slot === 'latest') return char.latestUrl
  if (slot === 'best-res') return char.bestResUrl
  if (mode === 'classic') return char.classicFinalUrl ?? jobFrameFinalUrl
  return char.finalMapUrl
}
