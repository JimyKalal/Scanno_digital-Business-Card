import React, { useEffect, useState, useRef } from 'react';
import { Stage, Layer, Rect, Circle, Text, Image, Transformer, Group, FastLayer } from 'react-konva';
import type {
    Layer as TemplateLayer,
    CardData,
    CanvasConfig,
    TextLayer,
    ImageLayer,
    ShapeLayer,
    QRLayer,
    LinkGroupLayer,
    ContactRowLayer,
    DividerLayer,
    BackgroundLayer,
    IconLayer,
    PaletteJson
} from './types/template';
import {
    resolveLayerStyle,
    resolveCanvasBackground
} from './hooks/useTemplateState';

// ─── Demo Data for Placeholder Resolution ──────────────────────────────────
const DEMO_DATA: CardData = {
    full_name: "Alex Jordan",
    job_title: "Product Designer",
    company: "TechCorp",
    email: "alex@techcorp.com",
    phone: "+1 234 567 8900",
    website: "alexjordan.design",
    address: "123 Design St, San Francisco, CA",
    bio: "Passionate product designer with 10+ years of experience in creating beautiful user interfaces.",
    gallery: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=500&q=80",
    avatar_url: "https://i.pravatar.cc/150?u=123",
    logo_url: "https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg",
    qr_code: "https://scanno.app/u/alex",
    socials: [
        { type: "linkedin", url: "linkedin.com/in/alexjordan", platform: "linkedin" },
        { type: "twitter", url: "twitter.com/alexjordan", platform: "twitter" }
    ]
};

function resolveValue(layer: any, data: CardData = DEMO_DATA): string {
    const field = layer.field;
    if (!field) return "";
    if (field === 'custom') return (layer as any).customValue || "";

    // Direct read from data[layer.field]
    const val = (data as any)[field] || (DEMO_DATA as any)[field];
    
    if (val) return val;
    return `[${field}]`;
}

interface KonvaCanvasProps {
    layers: TemplateLayer[];
    canvas: CanvasConfig;
    data: CardData;
    palette?: PaletteJson;
    selectedLayerId?: string | null;
    onSelectLayer: (id: string | null) => void;
    onUpdateLayer: (id: string, patch: Partial<TemplateLayer>) => void;
    isBuilderMode?: boolean;
    isPreview?: boolean;
    scale?: number;
}

interface KonvaLayerProps {
    key?: string | number;
    layer: TemplateLayer;
    data: CardData;
    canvas: CanvasConfig;
    palette?: PaletteJson;
    isSelected: boolean;
    onSelect: () => void;
    onUpdate: (patch: Partial<TemplateLayer>) => void;
    isBuilderMode?: boolean;
    isPreview?: boolean;
}

const KonvaImageLayer = ({ layer, data, commonProps, actual_width, actual_height, palette }: { layer: any, data: CardData, commonProps: any, actual_width: number, actual_height: number, palette?: any }) => {
    const [img, setImg] = useState<HTMLImageElement | null>(null);

    useEffect(() => {
        const field = layer.field || (layer.type === 'avatar' ? 'avatar_url' as const : layer.type === 'logo' ? 'logo_url' as const : undefined);
        const src = field ? (data as any)[field] || (DEMO_DATA as any)[field] : layer.src;

        if (src && (src.startsWith('http') || src.startsWith('data:'))) {
            const image = new window.Image();
            image.crossOrigin = "Anonymous";
            image.src = src;
            image.onload = () => setImg(image);
            image.onerror = () => setImg(null);
        } else {
            setImg(null);
        }
    }, [layer.src, layer.field, layer.type, data.avatar_url, data.logo_url, data.gallery]);

    const layerStyle = resolveLayerStyle(layer.id, palette, layer.style);

    if (!img) {
        if (layer.fallbackType === "initials") {
            const fullName = data.full_name || "User";
            const initials = fullName.split(" ").slice(0, 2).map((w: string) => w[0]?.toUpperCase() ?? "").join("");
            
            const bgColor = layerStyle.fallbackBg || (palette?.colors?.accent || "#3b82f6");
            const txtColor = layerStyle.fallbackTextColor || (palette?.colors?.text_on_accent || "#ffffff");

            return (
                <Group {...commonProps}>
                    <Circle
                        radius={actual_width / 2}
                        x={actual_width / 2}
                        y={actual_height / 2}
                        fill={bgColor}
                    />
                    <Text
                        text={initials}
                        width={actual_width}
                        height={actual_height}
                        align="center"
                        verticalAlign="middle"
                        fontSize={actual_width * 0.35}
                        fontStyle="bold"
                        fill={txtColor}
                    />
                </Group>
            );
        }

        return (
            <Rect
                {...commonProps}
                width={actual_width > 0 ? actual_width : 100}
                height={actual_height > 0 ? actual_height : 100}
                fill="#cbd5e1"
                cornerRadius={layer.borderRadius || layerStyle.borderRadius || 0}
            />
        );
    }


    const objectFit = layer.objectFit || 'cover';

    if (objectFit === 'contain') {
        const imageRatio = img.width / img.height;
        const containerRatio = actual_width / actual_height;

        let renderWidth, renderHeight;
        if (imageRatio > containerRatio) {
            renderWidth = actual_width;
            renderHeight = actual_width / imageRatio;
        } else {
            renderHeight = actual_height;
            renderWidth = actual_height * imageRatio;
        }

        return (
            <Image
                {...commonProps}
                image={img}
                width={renderWidth}
                height={renderHeight}
                x={commonProps.x + (actual_width - renderWidth) / 2}
                y={commonProps.y + (actual_height - renderHeight) / 2}
                cornerRadius={layer.borderRadius}
            />
        );
    }

    return (
        <Image
            {...commonProps}
            image={img}
            width={actual_width}
            height={actual_height}
            cornerRadius={layer.borderRadius}
        />
    );
};

const KonvaLayer = (props: KonvaLayerProps) => {
    const { layer, data, canvas, palette, isSelected, onSelect, onUpdate, isBuilderMode, isPreview } = props;
    const shapeRef = useRef<any>(null);
    const trRef = useRef<any>(null);

    // ─── Style Resolution ────────────────────────────────────────────────────
    const layerStyle = resolveLayerStyle(layer.id, palette, layer.style);

    const PLACEHOLDER_LINKS: any[] = [
        { type: "website", platform: "website", url: "#" },
        { type: "linkedin", platform: "linkedin", url: "#" },
        { type: "twitter", platform: "twitter", url: "#" },
        { type: "instagram", platform: "instagram", url: "#" }
    ];

    const getSocialSymbol = (platform: string) => {
        const symbols: Record<string, string> = {
            linkedin: "in",
            twitter: "🐦",
            instagram: "📷",
            facebook: "f",
            youtube: "y",
            website: "🌐",
            github: "gh"
        };
        return symbols[platform.toLowerCase()] || "🔗";
    };

    useEffect(() => {
        if (isSelected && trRef.current && shapeRef.current) {
            trRef.current.nodes([shapeRef.current]);
            trRef.current.getLayer()?.batchDraw();
        }
    }, [isSelected]);

    const handleDragEnd = (e: any) => {
        onUpdate({
            x: e.target.x(),
            y: e.target.y()
        });
    };

    const handleTransformEnd = () => {
        const node = shapeRef.current;
        const scaleX = node.scaleX();
        const scaleY = node.scaleY();

        const finalPixelWidth = node.width() * scaleX;
        const finalPixelHeight = node.height() * scaleY;

        node.scaleX(1);
        node.scaleY(1);

        const patch: any = {
            x: node.x(),
            y: node.y(),
            rotation: Math.round(node.rotation()),
            width: finalPixelWidth,
            height: finalPixelHeight
        };

        if (layer.type === 'text') {
            patch.style = {
                ...layer.style,
                fontSize: (layerStyle.fontSize || 12) * scaleX
            };
        }

        onUpdate(patch);
    };

    const renderLayer = () => {
        const LAYER_TYPE_MAP: Record<string, string> = {
            "icon_row": "contact_row",
            "contact_row": "contact_row",
            "divider": "divider",
            "link_group": "socials",
            "social_group": "socials",
            "shape_rect": "shape",
            "shape": "shape",
            "image": "logo",
            "avatar": "logo"
        };
        const resolvedType = LAYER_TYPE_MAP[layer.type] || layer.type;

        let actual_x = (layer.x || 0);
        let actual_y = (layer.y || 0);
        let actual_width = layer.width ?? 0;
        let actual_height = 0;

        const rawHeight = layer.height;
        if (typeof rawHeight === 'number') {
            actual_height = rawHeight;
        } else if (rawHeight === "auto") {
            actual_height = 0;
        } else if (actual_width > 0) {
            // For many layers, default to square if height is missing but width exists
            actual_height = actual_width;
        }

        if ((layer as any).aspect_ratio === '1:1' && actual_width > 0) {
            actual_height = actual_width;
        }

        const commonProps = {
            id: layer.id,
            x: actual_x,
            y: actual_y,
            rotation: layer.rotation || 0,
            opacity: layer.opacity !== undefined ? layer.opacity : 1,
            draggable: !layer.locked && !isPreview,
            listening: (!layer.locked || isSelected) && !isPreview,
            dragDistance: 3,
            onClick: (layer.locked || isPreview) ? undefined : onSelect,
            onTap: (layer.locked || isPreview) ? undefined : onSelect,
            onDragEnd: handleDragEnd,
            dragBoundFunc: (pos: any) => {
                const resizable = layer.resizable || {};
                return {
                    x: resizable.x !== false ? pos.x : actual_x,
                    y: resizable.y !== false ? pos.y : actual_y
                };
            },
            onTransformEnd: handleTransformEnd,
            ref: isPreview ? undefined : shapeRef
        };

        if (layer.locked) {
            commonProps.listening = false;
        }

        switch (resolvedType) {
            case 'decoration': {
                const decType = layerStyle.type;
                if (!decType) return null;

                let fillProps: any = { fill: layerStyle.color || "#000000" };
                if (layerStyle.gradient && layerStyle.gradient.length >= 2) {
                    fillProps = {
                        fillLinearGradientStartPoint: { x: 0, y: 0 },
                        fillLinearGradientEndPoint: { x: canvas.width, y: canvas.height },
                        fillLinearGradientColorStops: [0, layerStyle.gradient[0], 1, layerStyle.gradient[1]]
                    };
                }

                if (decType === 'left_bar') {
                    return <Rect {...commonProps} x={0} y={0} width={layerStyle.width || 5} height={canvas.height} {...fillProps} draggable={false} />;
                }
                if (decType === 'top_block' || decType === 'top_line') {
                    return <Rect {...commonProps} x={0} y={0} width={canvas.width} height={layerStyle.height || 50} {...fillProps} draggable={false} />;
                }
                if (decType === 'top_bottom_line') {
                    return (
                        <Group {...commonProps} draggable={false}>
                            <Rect x={0} y={0} width={canvas.width} height={layerStyle.height || 2} {...fillProps} />
                            <Rect x={0} y={canvas.height - (layerStyle.height || 2)} width={canvas.width} height={layerStyle.height || 2} {...fillProps} />
                        </Group>
                    );
                }
                if (decType === 'gradient_bg') {
                    return <Rect {...commonProps} x={0} y={0} width={canvas.width} height={canvas.height} {...fillProps} draggable={false} />;
                }
                return <Rect {...commonProps} width={0} height={0} />;
            }
            case 'divider': {
                const color = layerStyle.color || "#e2e8f0";
                return <Rect {...commonProps} width={actual_width} height={actual_height || layerStyle.height || 1} fill={color} />;
            }
            case 'text': {
                const textValue = resolveValue(layer, data);
                const getFontStyle = () => {
                    let styleStr = '';
                    if (layerStyle.italic) styleStr += 'italic ';
                    const weight = Number(layerStyle.fontWeight);
                    if (weight && !isNaN(weight)) {
                        if (weight >= 600) styleStr += 'bold ';
                        else if (weight === 500) styleStr += '500 ';
                        else styleStr += 'normal ';
                    }
                    return styleStr.trim() || 'normal';
                };

                return (
                    <Text
                        {...commonProps}
                        text={textValue}
                        fontFamily={layerStyle.fontFamily || 'Inter'}
                        fontSize={layerStyle.fontSize || 14}
                        fill={layerStyle.color || "#000000"}
                        fontStyle={getFontStyle()}
                        align={layerStyle.textAlign || 'left'}
                        letterSpacing={layerStyle.letterSpacing}
                        width={actual_width || undefined}
                    />
                );
            }
            case 'shape': {
                const shape = (layer as any).shape || 'rect';
                let fillProps: any = {};
                const resolvedFill = layerStyle.fill || layerStyle.backgroundColor || layerStyle.background || "#cccccc";
                
                if (shape === 'gradient') {
                    fillProps = {
                        fillLinearGradientStartPoint: { x: 0, y: 0 },
                        fillLinearGradientEndPoint: { x: actual_width || 100, y: actual_height || 100 },
                        fillLinearGradientColorStops: [0, resolvedFill, 1, 'rgba(255,255,255,0)']
                    };
                } else {
                    fillProps = { fill: resolvedFill };
                }

                if (shape === 'rect' || shape === 'line' || shape === 'gradient') {
                    return (
                        <Rect
                            {...commonProps}
                            width={actual_width}
                            height={actual_height}
                            {...fillProps}
                            stroke={layerStyle.stroke}
                            strokeWidth={layerStyle.strokeWidth || 0}
                            cornerRadius={layerStyle.borderRadius || 0}
                        />
                    );
                } else if (shape === 'circle') {
                    return (
                        <Circle
                            {...commonProps}
                            radius={(actual_width || 0) / 2}
                            {...fillProps}
                            stroke={layerStyle.stroke}
                            strokeWidth={layerStyle.strokeWidth || 0}
                        />
                    );
                }
                return null;
            }
            case 'image':
            case 'logo':
            case 'avatar': {
                return <KonvaImageLayer
                    layer={layer}
                    data={data}
                    commonProps={commonProps}
                    actual_width={actual_width}
                    actual_height={actual_height}
                    palette={palette}
                />;
            }
            case 'qr': {
                return (
                    <Group {...commonProps}>
                        <Rect
                            x={0}
                            y={0}
                            width={actual_width}
                            height={actual_height}
                            fill="#f8fafc"
                            stroke="#e2e8f0"
                            strokeWidth={1}
                            cornerRadius={4}
                        />
                        <Text
                            x={0}
                            y={0}
                            width={actual_width}
                            height={actual_height}
                            text="QR"
                            align="center"
                            verticalAlign="middle"
                            fontSize={Math.max(10, (actual_width || 0) / 4)}
                            fill="#94a3b8"
                        />
                    </Group>
                );
            }
            case 'background': {
                let fillProps: any = { fill: layerStyle.fill || layerStyle.backgroundColor || "#ffffff" };
                if (layerStyle.gradient && layerStyle.gradient.length >= 2) {
                    fillProps = {
                        fillLinearGradientStartPoint: { x: 0, y: 0 },
                        fillLinearGradientEndPoint: { x: canvas.width, y: canvas.height },
                        fillLinearGradientColorStops: [0, layerStyle.gradient[0], 1, layerStyle.gradient[1]]
                    };
                }
                return (
                    <Rect
                        {...commonProps}
                        x={0}
                        y={0}
                        width={canvas.width}
                        height={canvas.height}
                        {...fillProps}
                        draggable={false}
                    />
                );
            }
            case 'icon': {
                const iconSize = layerStyle.size || (layer as any).size || 24;
                return (
                    <Circle
                        {...commonProps}
                        radius={iconSize / 2}
                        fill={layerStyle.color || "#000000"}
                    />
                );
            }
            case 'contact_row': {
                const layoutDirection = layerStyle.layout || "vertical";
                const gap = layerStyle.gap ?? 8;
                const fields = (layer as any).fields || [(layer as any).field || "phone"];
                const fontSize = layerStyle.fontSize || 14;
                const textColor = layerStyle.color || layerStyle.text_color || "#000000";
                const iconColor = layerStyle.iconColor || layerStyle.icon_color || textColor;
                const iconBgColor = layerStyle.iconBg || null;
                const iconSize = layerStyle.iconSize || fontSize;
                const showIcons = layerStyle.showIcons !== false;

                const FIELD_ICONS: Record<string, string> = {
                    phone: "📞",
                    mobile: "📱",
                    email: "✉",
                    website: "🌐",
                    linkedin_url: "in",
                    address: "📍"
                };

                const rows = fields
                    .filter((f: string) => isBuilderMode || (data as any)[f] || (DEMO_DATA as any)[f])
                    .map((field: string, index: number) => {
                        const offset = index * (fontSize + gap + (iconBgColor ? 8 : 0));
                        const xOffset = layoutDirection === "horizontal" ? index * (canvas.width * 0.45) : 0;
                        const yOffset = layoutDirection === "vertical" ? offset : 0;

                        let textValue = resolveValue({ field } as any, data);
                        if (isBuilderMode && (!textValue || textValue.includes("{{"))) {
                            textValue = `[${field}]`;
                        }

                        const textX = showIcons ? (iconBgColor ? iconSize + 12 : iconSize + 8) : 0;
                        const textY = iconBgColor ? (iconSize + 8 - fontSize) / 2 : 0;
                        
                        return (
                            <Group key={`${field}-${index}`} x={xOffset} y={yOffset}>
                                {showIcons && iconBgColor && (
                                    <Rect width={iconSize + 8} height={iconSize + 8} fill={iconBgColor} cornerRadius={4} />
                                )}
                                {showIcons && (
                                    <Text
                                        x={iconBgColor ? 4 : 0}
                                        y={iconBgColor ? 4 : 0}
                                        text={FIELD_ICONS[field] ?? "•"}
                                        fontSize={iconSize}
                                        fill={iconColor}
                                        width={iconSize}
                                        align="center"
                                    />
                                )}
                                <Text
                                    x={textX}
                                    y={textY}
                                    text={textValue}
                                    fontSize={fontSize}
                                    fontFamily={layerStyle.fontFamily || "Inter"}
                                    fill={textColor}
                                    width={Math.max(0, actual_width - textX)}
                                />
                            </Group>
                        );
                    });

                return <Group {...commonProps}>{rows}</Group>;
            }
            case 'socials': {
                const links = [
                    ...(data.socials || []),
                    ...(data.links?.professional || []),
                    ...(data.links?.social || []),
                ];
                const activeLinks = (isBuilderMode && links.length === 0) ? PLACEHOLDER_LINKS : links;
                const maxL = layerStyle.maxLinks || 4;
                const finalLinks = activeLinks.slice(0, maxL);

                const sLayout = layerStyle.layout || 'horizontal';
                const chipSize = layerStyle.chipSize || 30;
                const gap = layerStyle.gap ?? 8;
                const chipRadius = layerStyle.chipRadius || 4;
                const chipBgColor = layerStyle.chipBg || null;
                const iconColor = layerStyle.iconColor || "#000000";

                return (
                    <Group {...commonProps}>
                        {finalLinks.map((link: any, i: number) => (
                            <Group
                                key={i}
                                x={sLayout === 'horizontal' ? i * (chipSize + gap) : 0}
                                y={sLayout === 'vertical' ? i * (chipSize + gap) : 0}
                            >
                                <Rect
                                    width={chipSize}
                                    height={chipSize}
                                    fill={chipBgColor || iconColor}
                                    cornerRadius={chipRadius}
                                />
                                <Text
                                    width={chipSize}
                                    height={chipSize}
                                    text={getSocialSymbol(link.platform || "website")}
                                    fontSize={chipSize * 0.5}
                                    fill={chipBgColor ? iconColor : "#ffffff"}
                                    align="center"
                                    verticalAlign="middle"
                                />
                            </Group>
                        ))}
                    </Group>
                );
            }
            default:
                return null;
        }
    };

    return (
        <>
            {renderLayer()}
            {isSelected && !layer.locked && !isPreview && (
                <Transformer
                    ref={trRef}
                    keepRatio={
                        layer.type === 'image' ||
                        layer.type === 'logo' ||
                        layer.type === 'avatar' ||
                        (layer.type === 'shape' && (layer as any).shape === 'circle')
                    }
                    enabledAnchors={(() => {
                        const r = layer.resizable;
                        if (!r) return undefined;
                        const anchors = [];
                        if (r.w) anchors.push('middle-left', 'middle-right');
                        if (r.h) anchors.push('top-center', 'bottom-center');
                        if (r.w && r.h) anchors.push('top-left', 'top-right', 'bottom-left', 'bottom-right');
                        return anchors;
                    })()}
                    visible={true}
                    boundBoxFunc={(oldBox: any, newBox: any) => {
                        if (newBox.width < 5 || newBox.height < 5) return oldBox;
                        return newBox;
                    }}
                />
            )}
        </>
    );
};

export const KonvaCanvas = (props: KonvaCanvasProps) => {
    const { layers, canvas, data, palette, selectedLayerId, onSelectLayer, onUpdateLayer, isBuilderMode, isPreview, scale } = props;
    const stageRef = useRef<any>(null);

    const handleStageClick = (e: any) => {
        if (!isBuilderMode || isPreview) return;
        if (e.target === e.target.getStage()) {
            onSelectLayer(null);
        }
    };

    const bgColor = resolveCanvasBackground(canvas, palette);
    const stageScale = scale || 1;
    const ActiveLayer = isPreview ? FastLayer : Layer;

    const CanvasBackgroundImage = () => {
        const [bgImg, setBgImg] = useState<HTMLImageElement | null>(null);

        useEffect(() => {
            if (canvas.backgroundImage) {
                const img = new window.Image();
                img.src = canvas.backgroundImage;
                img.onload = () => setBgImg(img);
            } else {
                setBgImg(null);
            }
        }, [canvas.backgroundImage]);

        if (!bgImg) return null;

        return (
            <Image
                image={bgImg}
                x={0}
                y={0}
                width={canvas.width}
                height={canvas.height}
                opacity={1}
            />
        );
    };

    return (
        <div 
            className={`bg-white rounded-lg overflow-hidden transition-all duration-300 ${isPreview ? 'shadow-none ring-0' : 'shadow-2xl ring-1 ring-black/5'}`}
            style={{
                width: isPreview ? canvas.width * stageScale : undefined,
                height: isPreview ? canvas.height * stageScale : undefined,
            }}
        >
            <Stage
                width={canvas.width}
                height={canvas.height}
                scaleX={stageScale}
                scaleY={stageScale}
                pixelRatio={isPreview ? 1 : (typeof window !== 'undefined' ? window.devicePixelRatio : 1)}
                ref={stageRef}
                onMouseDown={handleStageClick}
                onTouchStart={handleStageClick}
                style={{ backgroundColor: bgColor }}
                listening={!isPreview}
                clip={{ x: 0, y: 0, width: canvas.width, height: canvas.height }}
            >
                <ActiveLayer>
                    <Rect
                        x={0}
                        y={0}
                        width={canvas.width}
                        height={canvas.height}
                        fill={bgColor}
                    />
                    <CanvasBackgroundImage />
                    {[...layers]
                        .sort((a, b) => ((a as any).z_index ?? 0) - ((b as any).z_index ?? 0))
                        .map((l: TemplateLayer) =>
                            <KonvaLayer
                                key={l.id}
                                layer={l}
                                data={data}
                                canvas={canvas}
                                palette={palette}
                                isSelected={l.id === selectedLayerId}
                                isBuilderMode={isBuilderMode}
                                isPreview={isPreview}
                                onSelect={() => onSelectLayer(l.id)}
                                onUpdate={(patch: Partial<TemplateLayer>) => onUpdateLayer(l.id, patch)}
                            />
                        )}
                </ActiveLayer>
            </Stage>
        </div>
    );
};

