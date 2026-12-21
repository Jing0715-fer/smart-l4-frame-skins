export type CharacterSeriesId = 'ai' | 'mygo' | 'avemujica' | 'millsage' | 'eva' | 'frieren' | 'mushoku' | 'jjk' | 'wuwa' | 'endfield' | 'nte' | 'dota2' | 'wow' | 'fsn' | 'fz' | 'fgo' | 'quintuplets' | 'makeine';
export interface CharacterSeriesSpec {
    id: CharacterSeriesId;
    name: string;
    nameEn: string;
    accent: string;
    artStyleHint: string;
}
export interface CharacterFrameEntry {
    /** Unique character ID, e.g. `ai-claude`, `mygo-tomori`, `wuwa-jinhsi` */
    id: string;
    /** Folder slug under `assets/characters/<series>/<slug>/` */
    slug: string;
    series: CharacterSeriesId;
    name: string;
    nameEn: string;
    accent: string;
    latestUrl: string;
    bestResUrl: string;
    finalMapUrl: string;
    /** 16:9 character wallpaper under `assets/wallpapers/<series>/<slug>.webp` */
    wallpaperUrl: string;
    /** 320x180 gallery thumbnail under `assets/wallpapers/thumbs/<series>/<slug>.webp` */
    wallpaperThumbUrl: string;
    /** Optional clean static frame for `final-map` classic mode */
    classicFinalUrl?: string;
}
export declare const CHARACTER_SERIES: readonly CharacterSeriesSpec[];
export declare function getCharacterSeries(id: CharacterSeriesId): CharacterSeriesSpec;
export declare const CHARACTER_ROSTER: readonly CharacterFrameEntry[];
export declare const CHARACTER_MAP: Map<string, CharacterFrameEntry>;
export declare function getCharacterById(id: string | undefined): CharacterFrameEntry | undefined;
export declare function getCharacterSlotUrl(char: CharacterFrameEntry, slot: 'latest' | 'best-res' | 'final-map', mode?: 'classic' | 'animated'): string;
