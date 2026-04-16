import React from 'react';
import { KonvaCanvas } from './KonvaCanvas';
import type { LayerTemplateConfig, Layer, CardData, CanvasConfig, PaletteJson } from './types/template';

interface CanvasPreviewProps {
    template: LayerTemplateConfig;
    activeSideData: { layers: Layer[], canvas: CanvasConfig };
    data: CardData;
    layers?: Layer[];
    palette?: PaletteJson;
    selectedLayerId: string | null;
    viewMode: 'desktop' | 'mobile';
    onLayerClick: (id: string | null) => void;
    onLayerMove: (id: string, x: number, y: number) => void;
    onLayerUpdate?: (id: string, patch: Partial<Layer>) => void;
    isBuilderMode?: boolean;
}

export function CanvasPreview({
    activeSideData,
    data,
    layers: propLayers,
    palette,
    selectedLayerId,
    onLayerClick,
    onLayerUpdate,
    isBuilderMode,
}: CanvasPreviewProps) {
    const { canvas = { width: 340, height: 200, background: '#fff' }, layers: dataLayers = [] } = activeSideData || {};
    const layersToRender = propLayers || dataLayers;

    return (
        <div className="flex items-center justify-center flex-1 bg-slate-100 overflow-auto p-8">
            <KonvaCanvas
                layers={layersToRender}
                canvas={canvas}
                data={data}
                palette={palette}
                selectedLayerId={selectedLayerId}
                onSelectLayer={onLayerClick}
                onUpdateLayer={onLayerUpdate || (() => { })}
                isBuilderMode={isBuilderMode}
            />
        </div>
    );
}
