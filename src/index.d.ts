declare namespace Lanyard {
  // -- Types --
  type ActivityType = 0 | 1 | 2 | 3 | 4 | 5

  type ActivityPlatform = 'desktop' | 'xbox' | 'playstation' | 'mobile'
  type DiscordStatus = 'online' | 'idle' | 'dnd' | 'offline'

  // -- Discord User --

  interface AvatarDecoration {
    asset: string;
    expires_at: number | null;
    sku_id: string;
  }

  interface Nameplate extends AvatarDecoration {
    label: string;
    palette: string;
  }

  interface Collectibles {
    nameplate?: Nameplate;
  }

  interface DisplayNameStyles {
    colors: number[];
    effect_id: number;
    font_id: number;
  }

  interface PrimaryGuild {
    badge: string | null;
    identity_enabled: boolean;
    identity_guild_id: string | null;
    tag: string | null;
  }

  interface DiscordUser {
    username: string;
    public_flags: number;
    id: string;
    discriminator: string;
    avatar: string;
    avatar_descoration_data: AvatarDecoration | null;
    bot: boolean;
    collectibles: Collectibles | null;
    display_name: string | null;
    display_name_styles: DisplayNameStyles | null;
    global_name: string | null;
    primary_guild: PrimaryGuild | null;
  }

  // -- Spotify --

  interface SpotifyTimestamps {
    start: number;
    end: number;
  }

  interface SpotifyData {
    track_id: string;
    timestamps: SpotifyTimestamps;
    song: string;
    artist: string;
    album_art_url: string;
    album: string;
  }

  // -- Activity Assets & Emoji --

  interface ActivityAssets {
    small_text?: string;
    small_image?: string;
    large_text?: string;
    large_image?: string;
    large_url?: string;
  }

  interface ActivityEmoji {
    animated: boolean;
    id: string;
    name: string;
  }

  interface ActivityTimestamps {
    start: number;
    end?: number;
  }

  interface ActivityParty {
    id: string;
    size?: number[];
  }

  interface CurrentClassification {
    data: null;
    loaded: boolean;
  }

  // -- Discord Activity --

  interface DiscordActivity {
    type: ActivityType;
    name: string;
    id: string;
    created_at: number;
    official_game_id: string | null;
    timestamps?: ActivityTimestamps;
    sync_id?: string;
    state?: string;
    state_url?: string;
    session_id?: string;
    party?: ActivityParty;
    platform?: ActivityPlatform;
    flags?: number;
    details?: string;
    details_url?: string;
    assets?: ActivityAssets;
    application_id?: string;
    content_classification?: CurrentClassification;
    emoji?: ActivityEmoji;
    buttons?: string[];
    secrets?: string[];
  }

  // -- Lanyard Response --

  interface LanyardData {
    active_on_discord_web: boolean;
    active_on_discord_desktop: boolean;
    active_on_discord_mobile: boolean;
    active_on_discord_embedded: boolean;
    active_on_discord_vr: boolean;
    discord_status: DiscordStatus;
    listening_to_spotify: boolean;
    kv: Record<string, string>;
    spotify: SpotifyData | null;
    discord_user: DiscordUser;
    activities: DiscordActivity[];
  }

  export interface Lanyard {
    success: boolean;
    data: LanyardData;
  }
}

declare class ColorThief {
  static getColorSync (image: HTMLImageElement): Color | null
}

interface Color {
  rgb(gamut: 'srgb' | 'display-p3'): { r: number; g: number; b: number };
  hex(): string;
  hsl(): { h: number; s: number; l: number };
  oklch(): { l: number; c: number; h: number };
  css(format: 'rgb' | 'hsl' | 'oklch'): string;
  array(): [number, number, number];
  toString(): string;
  gamut: 'srgb' | 'display-p3';
  textColor: '#ffffff' | '#000000';
  isDark: boolean;
  isLight: boolean;
  population: number;
  proportion: number;
}

interface WS_RESPONSE {
  op: number;
  seq: number;
  t: string;
  d: Lanyard.LanyardData;
}
