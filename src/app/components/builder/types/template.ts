// ─── Color ───────────────────────────────────────────────────────────────────
// Colors are ALWAYS plain hex strings. No token objects. No resolution needed.
// e.g. "#1565C0", "transparent", "rgba(0,0,0,0.5)"
// Optional: a string matching a key in palette.colors (e.g. "primary") will
// be resolved by resolveLayerStyle at render time.

// ─── Roles ───────────────────────────────────────────────────────────────────

// Layer Role was deprecated and removed in favor of direct layer ID + type + field mapping.

// ─── Base Layer ──────────────────────────────────────────────────────────────
// IMPORTANT: Style-free by design. All visual style lives in PaletteJson.layers[layer.id]
// Layout JSON holds ONLY: position, size, field bindings, and structural config.

export interface BaseLayer {
    id: string;
    type: 'text' | 'image' | 'shape' | 'shape_rect' | 'link_group' | 'path' | 'polygon' | 'qr' | 'logo' | 'icon' | 'contact_row' | 'divider' | 'background' | 'avatar' | 'social_group';
    name: string;
    visible: boolean;
    x: number;            // pixels (absolute)
    y: number;            // pixels (absolute)
    width?: number;
    height?: number;
    z_index?: number;
    locked?: boolean;
    scaleX?: number;
    scaleY?: number;
    opacity?: number;     // default 1
    rotation?: number;    // degrees (default 0)
    resizable?: {
        x?: boolean;
        y?: boolean;
        w?: boolean;
        h?: boolean;
    };
    // Optional inline style overrides (used ONLY in builder for live edits)
    // These temporarily override palette.layers[id] until saved back to palette
    style?: Record<string, any>;
}

// ─── Text Layer ──────────────────────────────────────────────────────────────

export type TextFieldType =
    | 'full_name'
    | 'job_title'
    | 'company'
    | 'email'
    | 'phone'
    | 'website'
    | 'address'
    | 'socials'
    | 'qr_code'
    | 'gallery'
    | 'avatar_url'
    | 'custom'
    | 'custom_slot_1'
    | 'custom_slot_2';

export interface TextLayer extends BaseLayer {
    type: 'text';
    field: TextFieldType;
    customValue?: string;
    textAlign?: 'left' | 'center' | 'right';
    // style here is ONLY for builder live-edits; all palette-resolved styles come from PaletteJson
}

// ─── Image Layer ─────────────────────────────────────────────────────────────

export interface ImageLayer extends BaseLayer {
    type: 'image' | 'logo';
    src: string;          // URL or 'avatar' or 'logo'
    field?: TextFieldType;
    borderRadius?: number;
    objectFit?: 'cover' | 'contain' | 'fill';
    fallbackType?: 'initials' | 'placeholder';
}

// ─── Avatar Layer ────────────────────────────────────────────────────────────

export interface AvatarLayer extends BaseLayer {
    type: 'avatar';
    field: 'avatar_url';
    borderRadius?: number;
    objectFit?: 'cover' | 'contain' | 'fill';
    fallbackType?: 'initials' | 'placeholder';
}

// ─── Shape Layer ─────────────────────────────────────────────────────────────

export type ShapeType = 'rect' | 'circle' | 'line' | 'gradient';

export interface ShapeLayer extends BaseLayer {
    type: 'shape';
    shape: ShapeType;
    // No style in layout — style comes from palette.layers[id].backgroundColor etc.
}

// ─── Path Layer ──────────────────────────────────────────────────────────────

export interface PathLayer extends BaseLayer {
    type: 'path';
    data: string;
}

// ─── Polygon Layer ───────────────────────────────────────────────────────────

export interface PolygonLayer extends BaseLayer {
    type: 'polygon';
    points: number[];
}

// ─── QR Layer ────────────────────────────────────────────────────────────────

export interface QRLayer extends BaseLayer {
    type: 'qr';
    field?: 'qr_code';
}

// ─── Link Group Layer ────────────────────────────────────────────────────────

export interface LinkGroupLayer extends BaseLayer {
    type: 'link_group';
    layout?: 'horizontal' | 'vertical';
    gap?: number;
    iconSize?: number;
    maxLinks?: number;
    // iconColor + textColor come from palette.layers[id], but can be overridden here
    iconColor?: string;
    textColor?: string;
    fontSize?: number;
    fontFamily?: string;
    chipStyle?: 'plain' | 'circle' | 'rounded_square' | 'outlined';
    alignment?: 'left' | 'center' | 'right';
    collapsible?: boolean;
}

// ─── Contact Row Layer ───────────────────────────────────────────────────────

export interface ContactRowLayer extends BaseLayer {
    type: 'contact_row';
    field: TextFieldType;
    icon?: string;
}

// ─── Divider Layer ───────────────────────────────────────────────────────────

export interface DividerLayer extends BaseLayer {
    type: 'divider';
}

// ─── Background Layer ────────────────────────────────────────────────────────

export interface BackgroundLayer extends BaseLayer {
    type: 'background';
    style?: {
        fill?: string;
        gradient?: string[];
    };
}

// ─── Icon Layer ──────────────────────────────────────────────────────────────

export interface IconLayer extends BaseLayer {
    type: 'icon';
    icon: string;
    size: number;
}

// ─── Union ───────────────────────────────────────────────────────────────────

export type Layer =
    | TextLayer
    | ImageLayer
    | ShapeLayer
    | PathLayer
    | PolygonLayer
    | QRLayer
    | LinkGroupLayer
    | ContactRowLayer
    | DividerLayer
    | BackgroundLayer
    | IconLayer
    | AvatarLayer;

// ─── Palette (NEW FORMAT) ─────────────────────────────────────────────────────
// palette.colors = theme-level color map (for UI swatches / general refs)
// palette.layers = per-layer-id style map (the actual rendering source of truth)
// palette.layers[layer.id] is what LayerEngine reads for every layer.

export interface PaletteColors {
    primary?:        string;
    secondary?:      string;
    bg?:             string;
    text_primary?:   string;
    text_secondary?: string;
    border?:         string;
    accent?:         string;
    [key: string]: string | undefined;
}

export interface PaletteLayerStyle {
    // Text
    color?:          string;
    fontFamily?:     string;
    fontWeight?:     number | string;
    fontSize?:       number;
    letterSpacing?:  number;
    textAlign?:      'left' | 'center' | 'right';
    textTransform?:  string;
    italic?:         boolean;
    // Shape / Background
    backgroundColor?: string;
    fill?:            string;
    stroke?:          string;
    strokeWidth?:     number;
    borderRadius?:    number;
    opacity?:         number;
    // Link Group
    iconColor?:  string;
    textColor?:  string;
    chipBg?:     string;
    chipBorder?: string;
    // Misc
    [key: string]: any;
}

export interface PaletteJson {
    colors: PaletteColors;
    layers: Record<string, PaletteLayerStyle>;  // key = layer.id
    compatible_categories?: string[];
}

export interface Palette {
    id: string;
    name: string;
    preview_color?: string;
    mood_tag?: string;
    compatible_categories?: string[];
    palette_json: PaletteJson;
    [key: string]: any;
}

// ─── Canvas ──────────────────────────────────────────────────────────────────

export interface CanvasConfig {
    width: number;
    height: number;
    background: string;          // Always plain hex e.g. "#ffffff"
    backgroundImage?: string;
}

// ─── Template Config (JSON source of truth) ──────────────────────────────────

export interface LayoutData {
    canvas: CanvasConfig;
    layers: Layer[];
    // No overrides here — full palette handles all styling
}

export interface LayerTemplateConfig {
    id: string;
    name: string;
    description?: string;
    paletteId?: string;
    layoutId?: string;
    layout_category?: string;
    orientation: 'landscape';
    landscape: LayoutData;
    // Active palette (resolved from DB, not stored in layout JSON)
    palette?: PaletteJson;
    createdAt?: string;
    updatedAt?: string;
}

// ─── Card Data (resolved at render time) ─────────────────────────────────────

export interface CardData {
    full_name: string;
    job_title: string;
    company: string;
    email: string;
    phone: string;
    website?: string;
    initials?: string;
    address?: string;
    bio?: string;
    avatar_url?: string;
    logo_url?: string;
    gallery?: string;
    qr_code?: string;
    socials?: { platform?: string; type?: string; url: string; icon?: string }[];
    custom_slot_1?: string;
    custom_slot_2?: string;
    links?: {
        professional?: { type: string; url: string; icon?: string }[];
        social?: { type: string; url: string; icon?: string }[];
        media?: { type: string; url: string; icon?: string }[];
    };
    [key: string]: any;
}

// ─── Deprecated (kept for reference only, do not use) ────────────────────────
// export type ColorValue = { token: string } | { type: "token"; value: string } | string;
// export const STANDARD_TOKENS = ['BG', 'PRIMARY', ...] as const;
// export type StandardToken = ...
// These were removed as part of the token → hex migration.
