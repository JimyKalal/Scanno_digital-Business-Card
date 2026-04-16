import React from 'react';
import { Mail, Phone, Linkedin, Globe, Github, Instagram, Twitter, ArrowUpRight } from 'lucide-react';
import { TEMPLATE_REGISTRY, horizontalTemplates } from '../../data/templates';
import { KonvaCanvas } from '../builder/KonvaCanvas';
import type { CardData } from '../builder/types/template';

import { BusinessCardData, SocialLink } from '../../types/card';

interface DynamicCardProps {
    templateId: string;
    template?: any; // Optional full template object from DB
    data: BusinessCardData;
    onViewProfile?: () => void;
    scale?: number;
}

const getLinkIcon = (type: string) => {
    const icons: Record<string, any> = {
        linkedin: Linkedin,
        github: Github,
        website: Globe,
        instagram: Instagram,
        twitter: Twitter,
    };
    return icons[type.toLowerCase()] || Globe;
};

export function DynamicCard({ templateId, template: passedTemplate, data, onViewProfile, scale = 1 }: DynamicCardProps) {
    // ─── 1. Architecture B: Full Layout + Palette from DB ────────────────────
    // This is the primary path for new templates
    if (passedTemplate?.layout?.json && passedTemplate?.palette?.json) {
        const layout = passedTemplate.layout.json;
        // architecture_b structure: force landscape
        const front = layout.landscape || layout.front || layout;
        return (
            <div className="rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 hover:shadow-2xl transition-shadow duration-300">
                <KonvaCanvas
                    layers={front.layers}
                    canvas={front.canvas}
                    data={data as CardData}
                    palette={passedTemplate.palette.json}
                    isPreview={true}
                    scale={scale}
                    onSelectLayer={() => { }}
                    onUpdateLayer={() => { }}
                />
            </div>
        );
    }

    // ─── 2. Canvas-based template (from local arrays or DB) ──────────────────
    // Template has canvas + layers → render via LayerEngine
    // resolveColor in LayerEngine handles both token objects AND raw hex strings
    const canvasTemplate = passedTemplate?.canvas
        ? passedTemplate
        : [...horizontalTemplates].find(
            (t: any) => t.canvas && (t.id === templateId || t.templateId === templateId)
        );

    if (canvasTemplate?.canvas && canvasTemplate?.layers) {
        // palette_json comes from passed template (DB) or is undefined (local data)
        const palette = passedTemplate?.palette_json || passedTemplate?.palette || undefined;

        return (
            <div className="rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 hover:shadow-2xl transition-shadow duration-300">
                <KonvaCanvas
                    layers={canvasTemplate.layers}
                    canvas={canvasTemplate.canvas}
                    data={data as CardData}
                    palette={palette}
                    isPreview={true}
                    scale={scale}
                    onSelectLayer={() => { }}
                    onUpdateLayer={() => { }}
                />
            </div>
        );
    }

    // ─── 3. Legacy CSS-based template (TEMPLATE_REGISTRY) ────────────────────
    // Old-style templates with Tailwind className strings
    const legacyTemplate = TEMPLATE_REGISTRY[templateId] as any;

    if (!legacyTemplate || !legacyTemplate.styles) {
        return (
            <div className="p-4 border border-red-200 text-slate-400 font-medium rounded-xl bg-slate-50/50 text-[10px] flex flex-col items-center justify-center text-center gap-1">
                <div className="font-bold text-slate-300 uppercase tracking-widest">Template Not Found</div>
                <div className="opacity-50 break-all">{templateId}</div>
            </div>
        );
    }

    // Legacy rendering — structure is defined entirely by CSS classes, no orientation conditionals
    const { styles, config } = legacyTemplate;
    const initials = data.name.split(' ').map(n => n[0]).join('').toUpperCase();

    const allLinks = [
        ...(data.social_links || []),
        ...(data.links?.professional || []),
        ...(data.links?.social || []),
        ...(data.links?.media || []),
    ].slice(0, config?.maxLinks || 4);

    return (
        <div 
            style={{ 
                width: `${340 * scale}px`, 
                height: `${200 * scale}px`, 
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            <div 
                className={styles.container}
                style={{ 
                    transform: `scale(${scale})`, 
                    transformOrigin: 'top left',
                    width: '340px',
                    height: '200px',
                    position: 'absolute',
                    top: 0,
                    left: 0
                }}
            >
                {/* Header Area */}
                <div className={styles.header}>
                {config?.showAvatar !== false && (
                    <div className={styles.avatarWrapper}>
                        {data.avatar ? (
                            <img src={data.avatar} alt={data.name} className={styles.avatarImage} />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center font-bold text-xl uppercase">
                                {initials}
                            </div>
                        )}
                    </div>
                )}

                <div className="flex-1 min-w-0">
                    <h2 className={styles.name + " truncate"}>{data.name}</h2>
                    <p className={styles.title + " truncate"}>{data.title}</p>
                    <p className={styles.company + " truncate"}>{data.company}</p>
                </div>
            </div>

            {/* Main Content */}
            <div className={`${styles.content} flex-1 flex flex-col min-h-0`}>
                {config?.divider && (allLinks.length > 0 || data.phone || data.email) && (
                    <div className="w-10 h-px bg-gray-200 my-2.5 opacity-40 shrink-0" />
                )}

                {/* Links / Contact Info */}
                {(allLinks.length > 0 || data.email || data.phone) && (
                    <div className={styles.linkContainer}>
                        <a href={`tel:${data.phone}`} className={styles.linkItem}>
                            <Phone className={styles.linkIcon} />
                            <span className="text-[9px] font-medium truncate">{data.phone}</span>
                        </a>
                        <a href={`mailto:${data.email}`} className={styles.linkItem}>
                            <Mail className={styles.linkIcon} />
                            <span className="text-[9px] font-medium truncate">{data.email}</span>
                        </a>

                        {allLinks.map((link, i) => {
                            const type = link.type || (link as any).platform || 'website';
                            const Icon = getLinkIcon(type);
                            return (
                                <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                                    <Icon className={styles.linkIcon} />
                                    <span className="text-[9px] font-medium truncate">{type}</span>
                                </a>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Action Button */}
            {onViewProfile && (
                <button onClick={onViewProfile} className={styles.button}>
                    <span>View Profile</span>
                    <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
            )}
            </div>
        </div>
    );
}
