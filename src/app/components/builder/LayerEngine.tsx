import React, { useMemo } from 'react';
import type {
    Layer,
    TextLayer,
    ImageLayer,
    ShapeLayer,
    LinkGroupLayer,
    ContactRowLayer,
    DividerLayer,
    BackgroundLayer,
    IconLayer,
    CardData,
    CanvasConfig,
    AvatarLayer,
    PaletteJson,
} from './types/template';
import { resolveLayerStyle } from './hooks/useTemplateState';
import {
    Mail, Phone, Globe, Github, Twitter, Instagram, Linkedin,
    QrCode, MapPin, Briefcase, Building2, User
} from 'lucide-react';

// ─── Props ────────────────────────────────────────────────────────────────────

interface LayerEngineProps {
    layers: Layer[];
    canvas: CanvasConfig;
    data: CardData;
    palette?: PaletteJson;           // New format: { colors: {}, layers: { [id]: style } }
    selectedLayerId?: string | null;
    onLayerClick?: (id: string) => void;
    layerWrapper?: (layer: Layer, content: React.ReactNode, index: number, style: React.CSSProperties) => React.ReactNode;
    scale?: number;
}

// ─── Demo Data ────────────────────────────────────────────────────────────────

const DEMO_DATA: CardData = {
    name: 'Alex Jordan',
    full_name: 'Alex Jordan',
    title: 'Product Designer',
    company: 'TechCorp',
    email: 'alex@techcorp.com',
    phone: '+1 234 567 8900',
    website: 'alexjordan.design',
    address: '123 Design St, San Francisco, CA',
    bio: 'Passionate designer with 10+ years of experience.',
    avatar: 'https://i.pravatar.cc/150?u=123',
    avatar_url: 'https://i.pravatar.cc/150?u=123',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1024px-Google_%22G%22_logo.svg.png',
    logo_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1024px-Google_%22G%22_logo.svg.png',
    qr_code: 'https://scanno.app/u/alex',
    social_links: [
        { platform: 'linkedin', type: 'linkedin', url: 'https://linkedin.com/in/alexjordan' },
        { platform: 'twitter', type: 'twitter', url: 'https://twitter.com/alexjordan' },
    ],
    links: {
        social: [
            { type: 'linkedin', url: 'https://linkedin.com/in/alexjordan' },
            { type: 'twitter',  url: 'https://twitter.com/alexjordan' },
        ],
    },
};

// ─── Icon Helpers ─────────────────────────────────────────────────────────────

const LucideIcons: Record<string, any> = {
    Globe, Linkedin, Github, Instagram, Twitter, Mail, Phone, QrCode, MapPin, Briefcase, Building2, User
};

function getIconForType(type: string) {
    const t = (type || '').toLowerCase();
    if (t.includes('linkedin'))                         return Linkedin;
    if (t.includes('github'))                           return Github;
    if (t.includes('instagram') || t.includes('ig'))   return Instagram;
    if (t.includes('twitter')   || t.includes('x'))    return Twitter;
    if (t.includes('mail')      || t.includes('email'))return Mail;
    if (t.includes('phone')     || t.includes('call')) return Phone;
    if (t.includes('map')       || t.includes('address') || t.includes('location')) return MapPin;
    if (t.includes('job')       || t.includes('title') || t.includes('brief'))      return Briefcase;
    if (t.includes('company')   || t.includes('building'))                          return Building2;
    if (t.includes('name')      || t.includes('user'))  return User;
    return Globe;
}

function getIconByName(name: string) {
    return LucideIcons[name] || getIconForType(name);
}

// ─── Field Resolution ─────────────────────────────────────────────────────────

function resolveField(layer: { field?: string; customValue?: string }, data: CardData): string {
    const field = layer.field;
    if (!field) return '';
    if (field === 'custom') return layer.customValue || '';
    const d = data as any;
    return d[field] || d[field + '_url'] || '';
}

// ─── Layer Renderers ──────────────────────────────────────────────────────────
// Each renderer receives the layer (structure only) + resolved style from palette.

function renderTextLayer(layer: TextLayer, data: CardData, style: Record<string, any>) {
    const text = resolveField(layer, data) || (layer as any).customValue || '';
    if (!text.trim()) return null;

    return (
        <span
            style={{
                fontFamily:    style.fontFamily   || 'Inter',
                fontWeight:    style.fontWeight   || 400,
                color:         style.color        || '#222222',
                letterSpacing: style.letterSpacing !== undefined ? `${style.letterSpacing}px` : undefined,
                fontSize:      style.fontSize     ? `${style.fontSize}px` : '14px',
                textAlign:     style.textAlign    || (layer as any).textAlign || 'left',
                textTransform: style.textTransform,
                fontStyle:     style.italic ? 'italic' : undefined,
                whiteSpace:    'nowrap',
                display:       'block',
                lineHeight:    1.2,
                userSelect:    'none',
            }}
        >
            {text}
        </span>
    );
}

function renderImageLayer(layer: ImageLayer | AvatarLayer, data: CardData) {
    let src = (layer as ImageLayer).src || '';
    if (src === 'avatar')  src = data.avatar  || data.avatar_url || '';
    if (src === 'logo')    src = data.logo    || data.logo_url   || '';
    if (layer.field === 'avatar')   src = data.avatar  || data.avatar_url || '';
    if (layer.field === 'gallery')  src = data.gallery  || '';
    if (layer.field === 'qr_code')  src = data.qr_code  || '';

    const w = layer.width;
    const h = layer.height;
    const br = layer.borderRadius;

    return (
        <img
            src={src}
            alt=""
            style={{
                width:        w ? `${w}px` : '100%',
                height:       h ? `${h}px` : '100%',
                objectFit:    layer.objectFit || 'cover',
                borderRadius: br !== undefined ? `${br}px` : '0px',
                display:      'block',
                opacity:      layer.opacity ?? 1,
            }}
            onError={(e: any) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
        />
    );
}

function renderShapeLayer(layer: ShapeLayer, style: Record<string, any>) {
    const w = layer.width;
    const h = layer.height;
    const shape = layer.shape || 'rect';

    // Shape fill comes exclusively from palette.layers[id].backgroundColor (or fill)
    const bg = style.backgroundColor || style.fill || 'transparent';

    let background = bg;
    if (shape === 'gradient' && bg && !bg.startsWith('linear-gradient')) {
        background = `linear-gradient(135deg, ${bg} 0%, rgba(255,255,255,0) 100%)`;
    }
    if (Array.isArray(style.gradient) && style.gradient.length >= 2) {
        background = `linear-gradient(135deg, ${style.gradient.join(', ')})`;
    }

    return (
        <div
            style={{
                width:        w !== undefined ? `${w}px` : '100%',
                height:       h !== undefined ? `${h}px` : '100%',
                background,
                borderRadius: shape === 'circle' ? '9999px' : `${style.borderRadius || 0}px`,
                border:       (style.strokeWidth || 0) > 0
                    ? `${style.strokeWidth}px solid ${style.stroke || style.borderColor || 'transparent'}`
                    : 'none',
                opacity:      layer.opacity ?? 1,
            }}
        />
    );
}

function renderLinkGroupLayer(layer: LinkGroupLayer, data: CardData, style: Record<string, any>) {
    const allLinks = [
        ...(data.social_links || []),
        ...(data.links?.professional || []),
        ...(data.links?.social || []),
        ...(data.links?.media || []),
    ].filter(l => (l.type || (l as any).platform) && l.url);

    if (allLinks.length === 0) {
        // Demo links for builder
        allLinks.push(
            { type: 'linkedin', url: '#' },
            { type: 'twitter',  url: '#' },
        );
    }

    const limit = layer.maxLinks || 4;
    const linksToShow = allLinks.slice(0, limit);
    const isVertical = layer.layout === 'vertical';
    const gap = layer.gap ?? style.gap ?? 8;
    const iconSize = layer.iconSize ?? style.iconSize ?? 20;
    const iconColor = style.iconColor || layer.iconColor || '#1565C0';
    const textColor = style.textColor || layer.textColor || '#546e7a';
    const fontSize = style.fontSize || layer.fontSize || 11;
    const fontFamily = style.fontFamily || layer.fontFamily || 'Inter';

    return (
        <div
            style={{
                display:       'flex',
                flexDirection: isVertical ? 'column' : 'row',
                gap:           `${gap}px`,
                flexWrap:      'wrap',
            }}
        >
            {linksToShow.map((link, idx) => {
                const type = link.type || (link as any).platform || 'website';
                const Icon = getIconForType(type) as any;
                return (
                    <div
                        key={idx}
                        style={{
                            display:    'flex',
                            alignItems: 'center',
                            gap:        `${gap}px`,
                            minWidth:   isVertical ? '100%' : 'auto',
                        }}
                    >
                        <div
                            style={{
                                width:           `${iconSize}px`,
                                height:          `${iconSize}px`,
                                backgroundColor: style.chipBg || iconColor,
                                border:          style.chipBorder ? `1px solid ${style.chipBorder}` : 'none',
                                borderRadius:    '4px',
                                display:         'flex',
                                alignItems:      'center',
                                justifyContent:  'center',
                                flexShrink:      0,
                            }}
                        >
                            <Icon style={{ width: `${iconSize * 0.6}px`, height: `${iconSize * 0.6}px`, color: style.chipBg ? iconColor : '#ffffff' }} />
                        </div>
                        {isVertical && (
                            <span
                                style={{
                                    color:      textColor,
                                    fontSize:   `${fontSize}px`,
                                    fontFamily,
                                    whiteSpace: 'nowrap',
                                    overflow:   'hidden',
                                    textOverflow: 'ellipsis',
                                }}
                            >
                                {type}
                            </span>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

function renderContactRowLayer(layer: ContactRowLayer, data: CardData, style: Record<string, any>) {
    const textValue = resolveField(layer, data);
    if (!textValue || textValue.trim() === '') return null;

    const Icon = (layer.icon && layer.icon !== 'auto')
        ? getIconByName(layer.icon) as any
        : getIconForType(layer.field) as any;

    const fontSize  = style.fontSize  || 12;
    const iconSize  = style.iconSize  || fontSize;
    const iconColor = style.iconColor || style.color || '#333';
    const gap       = style.gap || 8;

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: `${gap}px`, width: '100%' }}>
            <Icon style={{ width: `${iconSize}px`, height: `${iconSize}px`, color: iconColor, flexShrink: 0 }} />
            <span
                style={{
                    fontFamily:  style.fontFamily || 'Inter',
                    fontWeight:  style.fontWeight || 400,
                    color:       style.color      || '#333',
                    fontSize:    `${fontSize}px`,
                    whiteSpace:  'nowrap',
                    overflow:    'hidden',
                    textOverflow: 'ellipsis',
                }}
            >
                {textValue}
            </span>
        </div>
    );
}

function renderDividerLayer(layer: DividerLayer, style: Record<string, any>) {
    return (
        <div
            style={{
                width:           layer.width  !== undefined ? `${layer.width}px`  : '100%',
                height:          layer.height !== undefined ? `${layer.height}px` : '1px',
                backgroundColor: style.backgroundColor || style.color || style.fill || '#e0e7f0',
                opacity:         layer.opacity ?? 1,
            }}
        />
    );
}

function renderBackgroundLayer(layer: BackgroundLayer, canvas: CanvasConfig) {
    const s = layer.style || {};
    const fill = s.fill || '#ffffff';
    let background = fill;
    if (Array.isArray(s.gradient) && s.gradient.length >= 2) {
        background = `linear-gradient(135deg, ${s.gradient.join(', ')})`;
    }
    return (
        <div
            style={{
                width:    `${canvas.width}px`,
                height:   `${canvas.height}px`,
                background,
                opacity:  layer.opacity ?? 1,
            }}
        />
    );
}

function renderIconLayer(layer: IconLayer, style: Record<string, any>) {
    const Icon = getIconByName(layer.icon);
    const color = style.color || style.iconColor || '#333';
    return (
        <div style={{ width: `${layer.size}px`, height: `${layer.size}px`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon style={{ width: '100%', height: '100%', color }} />
        </div>
    );
}

// ─── LayerEngine ──────────────────────────────────────────────────────────────

export const LayerEngine = React.memo(function LayerEngine({
    layers: rawLayers,
    canvas,
    data,
    palette,
    selectedLayerId,
    onLayerClick,
    layerWrapper,
    scale = 1,
}: LayerEngineProps) {
    if (!canvas) return null;

    const effectiveData = (data && (data.name || data.email)) ? data : DEMO_DATA;

    // Sort by z_index so layers render in correct order
    const sortedLayers = useMemo(
        () => [...(rawLayers || [])].sort((a, b) => (a.z_index ?? 0) - (b.z_index ?? 0)),
        [rawLayers]
    );

    const visibleLayers = useMemo(
        () => sortedLayers.filter(l => l.visible !== false),
        [sortedLayers]
    );

    const bg = canvas.background || '#ffffff';

    return (
        <div
            style={{
                position:         'relative',
                width:            canvas.width * scale,
                height:           canvas.height * scale,
                backgroundColor:  bg,
                backgroundImage:  canvas.backgroundImage ? `url(${canvas.backgroundImage})` : 'none',
                backgroundSize:   'cover',
                backgroundPosition: 'center',
                overflow:         'hidden',
                flexShrink:       0,
            }}
        >
            <div 
                style={{ 
                    transform: `scale(${scale})`, 
                    transformOrigin: 'top left',
                    width: canvas.width,
                    height: canvas.height,
                    position: 'absolute',
                    top: 0,
                    left: 0
                }}
            >
                {visibleLayers.map((layer: Layer, index: number) => {
                    // ... resolution logic ...
                    const style = resolveLayerStyle(layer.id, palette, (layer as any).style);
                    const isSelected = layer.id === selectedLayerId;

                    const layerStyle: React.CSSProperties = {
                        position:  'absolute',
                        left:      `${layer.x}px`,
                        top:       `${layer.y}px`,
                        width:     layer.width  !== undefined ? `${layer.width}px`  : undefined,
                        height:    layer.height !== undefined ? `${layer.height}px` : undefined,
                        zIndex:    layer.z_index ?? index,
                        cursor:    onLayerClick ? 'pointer' : 'default',
                        outline:   isSelected ? '2px solid #3b82f6' : 'none',
                        outlineOffset: '2px',
                        opacity:   layer.opacity ?? 1,
                        transform: `rotate(${layer.rotation || 0}deg)`,
                    };

                let content: React.ReactNode = null;

                switch (layer.type) {
                    case 'text':
                        content = renderTextLayer(layer as TextLayer, effectiveData, style);
                        break;
                    case 'image':
                    case 'logo':
                    case 'avatar':
                        content = renderImageLayer(layer as ImageLayer, effectiveData);
                        break;
                    case 'shape':
                        content = renderShapeLayer(layer as ShapeLayer, style);
                        break;
                    case 'link_group':
                        content = renderLinkGroupLayer(layer as LinkGroupLayer, effectiveData, style);
                        break;
                    case 'contact_row':
                        content = renderContactRowLayer(layer as ContactRowLayer, effectiveData, style);
                        break;
                    case 'divider':
                        content = renderDividerLayer(layer as DividerLayer, style);
                        break;
                    case 'background':
                        content = renderBackgroundLayer(layer as BackgroundLayer, canvas);
                        break;
                    case 'icon':
                        content = renderIconLayer(layer as IconLayer, style);
                        break;
                    case 'qr':
                        content = (
                            <div style={{ width: '100%', height: '100%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}>
                                <QrCode style={{ width: '60%', height: '60%', color: '#94a3b8' }} />
                            </div>
                        );
                        break;
                    default:
                        content = null;
                }

                if (!content) return null;

                if (layerWrapper) {
                    return layerWrapper(layer, content, index, layerStyle);
                }

                return (
                    <div
                        key={layer.id}
                        data-layer-id={layer.id}
                        onClick={onLayerClick ? () => onLayerClick(layer.id) : undefined}
                        style={layerStyle}
                    >
                        {content}
                    </div>
                );
            })}
            </div>
        </div>
    );
});
