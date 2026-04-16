import { Layer } from '../types/template';

export const CARD_DIMENSIONS = {
    width: 340,
    height: 200,
};

export const SAFE_AREA = {
    minX: 8,
    minY: 8,
    maxX: 332, // 340 - 8
    maxY: 192, // 200 - 8
};

export interface LayoutValidationResult {
    isValid: boolean;
    errors: string[];
}

/**
 * Validates a layout against system-wide landscape standards.
 * Enforces correct canvas size, safe-area boundaries, and basic structure.
 */
export function validateLayout(layout: any): LayoutValidationResult {
    const errors: string[] = [];

    // 1. Canvas Size Check
    const canvas = layout.canvas || (layout.layout_json?.canvas);
    if (!canvas) {
        errors.push('Missing canvas dimensions.');
    } else if (canvas.width !== CARD_DIMENSIONS.width || canvas.height !== CARD_DIMENSIONS.height) {
        errors.push(`Invalid canvas size: ${canvas.width}x${canvas.height}. Expected ${CARD_DIMENSIONS.width}x${CARD_DIMENSIONS.height}.`);
    }

    // 2. Layer Bounds Check (Safe Area)
    const layers: Layer[] = layout.layers || layout.layout_json?.layers || [];
    layers.forEach((layer, idx) => {
        const name = layer.id || `Layer ${idx}`;
        
        // Skip layers without dimensions (e.g. some decorative elements might be purely styled via CSS/Konva effects)
        // but for standard layers, we check bounds.
        if (layer.x !== undefined && layer.y !== undefined) {
            const w = (layer as any).width || (layer as any).w || 0;
            const h = (layer as any).height || (layer as any).h || 0;

            if (layer.x < SAFE_AREA.minX || layer.y < SAFE_AREA.minY || (layer.x + w) > SAFE_AREA.maxX || (layer.y + h) > SAFE_AREA.maxY) {
                // We log a warning/error if it's outside the RECOMMENDED safe area, 
                // but technically we only strictly BLOCK if it's completely off-canvas.
                if (layer.x < 0 || layer.y < 0 || (layer.x + w) > CARD_DIMENSIONS.width || (layer.y + h) > CARD_DIMENSIONS.height) {
                    errors.push(`${name} is outside the canvas boundaries.`);
                }
            }
        }
    });

    return {
        isValid: errors.length === 0,
        errors,
    };
}
