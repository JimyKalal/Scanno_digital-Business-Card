import { useCallback, useMemo, useReducer, useEffect } from 'react';
import { nanoid } from 'nanoid';
import { arrayMove } from '@dnd-kit/sortable';
import type {
    LayerTemplateConfig,
    Layer,
    TextLayer,
    ImageLayer,
    ShapeLayer,
    QRLayer,
    LinkGroupLayer,
    ContactRowLayer,
    DividerLayer,
    BackgroundLayer,
    IconLayer,
    CanvasConfig,
    LayoutData,
    ShapeType,
    Palette,
    PaletteJson,
    TextFieldType,
    CardData
} from '../types/template';

// ─── Data & Palette Validation ────────────────────────────────────────────────

/**
 * Validates that all active layout layers have corresponding data in the card object.
 */
export function validateCardData(data: CardData, layers: Layer[]) {
    layers.forEach(layer => {
        if ('field' in layer && layer.field && layer.field !== 'custom') {
            if (!(layer.field in data)) {
                console.warn(`[Schema Validation] Layer "${layer.id}" references missing field: "${layer.field}"`);
            }
        }
    });
}

/**
 * Validates that all layout layers have corresponding style definitions in the palette.
 */
export function validatePaletteCoverage(layers: Layer[], palette?: PaletteJson) {
    if (!palette) return;
    layers.forEach(layer => {
        if (!palette.layers?.[layer.id]) {
            console.warn(`[Palette Validation] Layer "${layer.id}" has no style definition in palette: "${palette.colors?.accent || 'unknown'}"`);
        }
    });
}

// ─── Style Resolution Helpers ─────────────────────────────────────────────────

/**
 * Resolves the canvas background color, preferring the palette's global background.
 */
export function resolveCanvasBackground(canvas: CanvasConfig, palette?: PaletteJson): string {
    if (palette?.colors?.bg) return palette.colors.bg;
    return typeof canvas.background === 'string' ? canvas.background : '#ffffff';
}

/**
 * Resolves the final style for a layer by merging the palette's layer-specific style
 * with any inline overrides from the layer itself.
 */
export function resolveLayerStyle(
    layerId: string,
    palette: PaletteJson | undefined,
    inlineStyle?: Record<string, any>
): Record<string, any> {
    const DEFAULT_STYLE = {
        fontSize: 10,
        color: '#000000',
        fontFamily: 'Inter',
        fontWeight: 400,
    };

    const paletteStyle = palette?.layers?.[layerId] || DEFAULT_STYLE;
    const colors = palette?.colors ?? {};

    // Merge palette style + inline overrides (inline wins)
    const merged = { ...paletteStyle, ...(inlineStyle || {}) };

    // Resolve color keys from palette.colors (e.g. "primary" → "#1565C0")
    // NOTE: Strictly strings/hex only. Token object parsing ({token: '..'}) was REMOVED.
    const resolved: Record<string, any> = {};
    for (const [k, v] of Object.entries(merged)) {
        if (typeof v === 'string' && v in colors) {
            resolved[k] = colors[v as keyof typeof colors];
        } else {
            resolved[k] = v;
        }
    }

    return resolved;
}

// ─── Action Types ─────────────────────────────────────────────────────────────

type TemplateAction =
    | { type: 'SET_TEMPLATE'; payload: LayerTemplateConfig }

    | { type: 'UPDATE_CANVAS'; payload: Partial<CanvasConfig> }
    | { type: 'ADD_LAYER'; payload: Layer }
    | { type: 'UPDATE_LAYER'; id: string; patch: Partial<Layer> }
    | { type: 'REMOVE_LAYER'; id: string }
    | { type: 'DUPLICATE_LAYER'; id: string }
    | { type: 'REORDER_LAYERS'; oldIndex: number; newIndex: number }
    | { type: 'MOVE_LAYER'; id: string; direction: 'front' | 'back' | 'forward' | 'backward' }
    | { type: 'TOGGLE_VISIBILITY'; id: string }
    | { type: 'SELECT_LAYER'; payload: string | null }
    | { type: 'SET_LAYOUT'; payload: { id: string; landscape: LayoutData; layout_category?: string } }
    | { type: 'SET_PALETTE'; payload: { id: string } }
    | { type: 'SET_PALETTE_JSON'; payload: PaletteJson }
    | { type: 'COMMIT_STYLES_TO_PALETTE' }
    | { type: 'UNDO' }
    | { type: 'REDO' };

interface TemplateEditorState {
    template: LayerTemplateConfig;
    selectedLayerId: string | null;
    history: LayerTemplateConfig[];
    historyIndex: number;
}

// ─── Default Canvases ─────────────────────────────────────────────────────────

const DEFAULT_CANVAS_LANDSCAPE: CanvasConfig = {
    width: 340,
    height: 200,
    background: '#ffffff',
};

// ─── History Helper ───────────────────────────────────────────────────────────

function pushHistory(
    history: LayerTemplateConfig[],
    index: number,
    current: LayerTemplateConfig
): { history: LayerTemplateConfig[]; historyIndex: number } {
    const newHistory = [...history.slice(0, index + 1), JSON.parse(JSON.stringify(current))].slice(-50);
    return { history: newHistory, historyIndex: newHistory.length - 1 };
}

// ─── Normalization Helpers ──────────────────────────────────────────────────

function normalizeLayout(payload: any): { canvas: CanvasConfig; layers: Layer[] } {
    // Normalize layout data (could be raw layout_json or wrapped in landscape/front)
    let layoutSource = payload.landscape || payload.front || payload;
    
    // If it's a layout/template record, it might have layout_json directly
    if (payload.layout_json) {
        const lj = payload.layout_json;
        layoutSource = lj.landscape || lj.front || lj;
    }

    // Handle case where layoutSource is an array (flat layers)
    const layers = Array.isArray(layoutSource) 
        ? layoutSource 
        : (layoutSource.layers || []);

    const canvas = (!Array.isArray(layoutSource) && layoutSource.canvas)
        ? { ...DEFAULT_CANVAS_LANDSCAPE, ...layoutSource.canvas }
        : DEFAULT_CANVAS_LANDSCAPE;

    return { canvas, layers };
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state: TemplateEditorState, action: TemplateAction): TemplateEditorState {
    const { template, history, historyIndex } = state;
    const orientation = template.orientation;
    const currentData = template[orientation];

    switch (action.type) {
        case 'SET_TEMPLATE': {
            const cleanPayload = JSON.parse(JSON.stringify(action.payload));
            const { canvas, layers } = normalizeLayout(cleanPayload);

            const nextPayload: LayerTemplateConfig = {
                ...cleanPayload,
                orientation: 'landscape',
                landscape: { canvas, layers },
                layoutId: cleanPayload.layout_id || cleanPayload.layoutId,
                paletteId: cleanPayload.palette_id || cleanPayload.paletteId
            };
            return {
                ...state,
                template: nextPayload,
                history: [nextPayload],
                historyIndex: 0,
            };
        }

        case 'SET_LAYOUT': {
            const cleanPayload = JSON.parse(JSON.stringify(action.payload));
            const { canvas, layers } = normalizeLayout(cleanPayload.landscape || cleanPayload);
            
            const next: LayerTemplateConfig = {
                ...template,
                landscape: { canvas, layers },
                layoutId: cleanPayload.id,
                layout_category: cleanPayload.layout_category,
                orientation: 'landscape'
            };
            return { ...state, template: next, selectedLayerId: null, ...pushHistory(history, historyIndex, next) };
        }


        case 'UPDATE_CANVAS': {
            const next: LayerTemplateConfig = {
                ...template,
                landscape: {
                    ...(template.landscape || { canvas: DEFAULT_CANVAS_LANDSCAPE, layers: [] }),
                    canvas: { ...(template.landscape?.canvas || DEFAULT_CANVAS_LANDSCAPE), ...action.payload },
                },
            };
            return { ...state, template: next, ...pushHistory(history, historyIndex, next) };
        }

        case 'ADD_LAYER': {
            const next: LayerTemplateConfig = {
                ...template,
                landscape: currentData
                    ? { ...currentData, layers: [...currentData.layers, action.payload] }
                    : { canvas: DEFAULT_CANVAS_LANDSCAPE, layers: [action.payload] },
            };
            return {
                ...state,
                template: next,
                selectedLayerId: action.payload.id,
                ...pushHistory(history, historyIndex, next),
            };
        }

        case 'UPDATE_LAYER': {
            if (!currentData) return state;
            // All properties go directly onto the layer (x, y, width, height, style overrides, etc.)
            const next: LayerTemplateConfig = {
                ...template,
                landscape: {
                    ...currentData,
                    layers: (currentData.layers as any[]).map(l =>
                        l.id === action.id ? { ...l, ...action.patch } as Layer : l as Layer
                    ),
                },
            };
            return { ...state, template: next, ...pushHistory(history, historyIndex, next) };
        }

        case 'REMOVE_LAYER': {
            if (!currentData) return state;
            const next: LayerTemplateConfig = {
                ...template,
                landscape: {
                    ...currentData,
                    layers: currentData.layers.filter((l: Layer) => l.id !== action.id),
                },
            };
            return {
                ...state,
                template: next,
                selectedLayerId: state.selectedLayerId === action.id ? null : state.selectedLayerId,
                ...pushHistory(history, historyIndex, next),
            };
        }

        case 'DUPLICATE_LAYER': {
            if (!currentData) return state;
            const source = currentData.layers.find((l: Layer) => l.id === action.id);
            if (!source) return state;
            const dupe: Layer = {
                ...JSON.parse(JSON.stringify(source)),
                id: nanoid(),
                name: `${source.name} (copy)`,
                x: source.x + 20,
                y: source.y + 20,
            };
            const sourceIdx = currentData.layers.findIndex((l: Layer) => l.id === action.id);
            const next: LayerTemplateConfig = {
                ...template,
                landscape: {
                    ...currentData,
                    layers: [
                        ...currentData.layers.slice(0, sourceIdx + 1),
                        dupe,
                        ...currentData.layers.slice(sourceIdx + 1),
                    ],
                },
            };
            return { ...state, template: next, selectedLayerId: dupe.id, ...pushHistory(history, historyIndex, next) };
        }

        case 'REORDER_LAYERS': {
            if (!currentData) return state;
            const reordered = arrayMove(currentData.layers, action.oldIndex, action.newIndex);
            const next: LayerTemplateConfig = {
                ...template,
                landscape: { ...currentData, layers: reordered },
            };
            return { ...state, template: next, ...pushHistory(history, historyIndex, next) };
        }

        case 'MOVE_LAYER': {
            if (!currentData) return state;
            const index = currentData.layers.findIndex((l: Layer) => l.id === action.id);
            if (index === -1) return state;
            const newLayers = [...currentData.layers];
            const layer = newLayers.splice(index, 1)[0];
            if (action.direction === 'front') {
                newLayers.push(layer);
            } else if (action.direction === 'back') {
                newLayers.unshift(layer);
            } else if (action.direction === 'forward') {
                newLayers.splice(Math.min(index + 1, newLayers.length), 0, layer);
            } else {
                newLayers.splice(Math.max(index - 1, 0), 0, layer);
            }
            const next: LayerTemplateConfig = {
                ...template,
                landscape: { ...currentData, layers: newLayers },
            };
            return { ...state, template: next, ...pushHistory(history, historyIndex, next) };
        }

        case 'TOGGLE_VISIBILITY': {
            if (!currentData) return state;
            const next: LayerTemplateConfig = {
                ...template,
                landscape: {
                    ...currentData,
                    layers: currentData.layers.map(l =>
                        l.id === action.id ? { ...l, visible: !l.visible } : l
                    ),
                },
            };
            return { ...state, template: next, ...pushHistory(history, historyIndex, next) };
        }

        case 'SELECT_LAYER':
            return { ...state, selectedLayerId: action.payload };


        case 'SET_LAYOUT': {
            const cleanPayload = JSON.parse(JSON.stringify(action.payload));
            const lLayout = cleanPayload.landscape || cleanPayload.front || cleanPayload;
            const next: LayerTemplateConfig = {
                ...template,
                landscape: {
                    canvas: { ...DEFAULT_CANVAS_LANDSCAPE, ...(lLayout.canvas || {}) },
                    layers: lLayout.layers || []
                },
                layoutId: cleanPayload.id,
                layout_category: cleanPayload.layout_category,
                orientation: 'landscape'
            };
            return { ...state, template: next, selectedLayerId: null, ...pushHistory(history, historyIndex, next) };
        }

        case 'SET_PALETTE': {
            const next = { ...template, paletteId: action.payload.id };
            return { ...state, template: next, ...pushHistory(history, historyIndex, next) };
        }

        case 'SET_PALETTE_JSON': {
            const next = { ...template, palette: action.payload };
            return { ...state, template: next, ...pushHistory(history, historyIndex, next) };
        }

        case 'COMMIT_STYLES_TO_PALETTE': {
            const newPalette = JSON.parse(JSON.stringify(template.palette || { colors: {}, layers: {} }));
            if (!newPalette.layers) newPalette.layers = {};

            const stripStyles = (layers: Layer[]) => {
                return layers.map(l => {
                    const typedL = l as any;
                    if (typedL.style && Object.keys(typedL.style).length > 0) {
                        newPalette.layers[l.id] = { ...(newPalette.layers[l.id] || {}), ...typedL.style };
                        const { style, ...rest } = typedL;
                        return rest as Layer;
                    }
                    return l;
                });
            };

            const next: LayerTemplateConfig = {
                ...template,
                palette: newPalette,
                landscape: { ...template.landscape, layers: stripStyles(template.landscape.layers) },
            };

            return {
                ...state,
                template: next,
                ...pushHistory(history, historyIndex, next),
            };
        }

        case 'UNDO': {
            if (historyIndex <= 0) return state;
            return { ...state, template: history[historyIndex - 1], historyIndex: historyIndex - 1 };
        }

        case 'REDO': {
            if (historyIndex >= history.length - 1) return state;
            return { ...state, template: history[historyIndex + 1], historyIndex: historyIndex + 1 };
        }

        default:
            return state;
    }
}

// ─── Default Template ─────────────────────────────────────────────────────────

function makeDefaultLayout(): LayoutData {
    return {
        canvas: DEFAULT_CANVAS_LANDSCAPE,
        layers: [
            {
                id: 'name',
                type: 'text',
                name: 'Name',
                visible: true,
                field: 'full_name',
                x: 20,
                y: 40,
                rotation: 0,
                opacity: 1,
                textAlign: 'left',
                // No style here — style comes from palette.layers['name']
            } as TextLayer,
        ],
    };
}

function makeDefaultTemplate(): LayerTemplateConfig {
    return {
        id: nanoid(),
        name: 'New Template',
        orientation: 'landscape',
        landscape: makeDefaultLayout(),
    };
}

const INITIAL_TEMPLATE = makeDefaultTemplate();
const INITIAL_STATE: TemplateEditorState = {
    template: INITIAL_TEMPLATE,
    selectedLayerId: null,
    history: [INITIAL_TEMPLATE],
    historyIndex: 0,
};

// ─── Hook ─────────────────────────────────────────────────────────────────────


export function useTemplateState(palettes?: Palette[]) {
    const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

    const activePalette = useMemo(
        () => palettes?.find(p => p.id === state.template.paletteId) || palettes?.[0],
        [palettes, state.template.paletteId]
    );

    // Resolve the palette_json from the active palette
    const activePaletteJson: PaletteJson | undefined = useMemo(() => {
        // Preference: template's internal palette (for live edits) > actual Palette library item
        if (state.template.palette) return state.template.palette;
        if (!activePalette) return undefined;
        return activePalette.palette_json;
    }, [state.template.palette, activePalette]);

    const activeOrientationData = state.template.landscape;
    const canvas = activeOrientationData?.canvas ?? DEFAULT_CANVAS_LANDSCAPE;
    const layers = activeOrientationData?.layers ?? [];

    // Layers with z_index defaulting to array index for renderer
    const indexedLayers = useMemo(
        () => layers.map((l: Layer, idx: number) => ({
            ...l,
            z_index: l.z_index ?? idx,
        })),
        [layers]
    );

    const selectedLayer = useMemo(
        () => indexedLayers.find((l: Layer) => l.id === state.selectedLayerId) ?? null,
        [indexedLayers, state.selectedLayerId]
    );

    const canUndo = state.historyIndex > 0;
    const canRedo = state.historyIndex < state.history.length - 1;

    // ─── Validation ─────────────────────────────────────────────────────────
    useEffect(() => {
        if (activeOrientationData && palettes) {
            validateCardData({} as CardData, layers); // Note: data is usually passed from parent
            validatePaletteCoverage(layers, activePaletteJson);
        }
    }, [layers, activePaletteJson, palettes]);

    // ─── Actions ─────────────────────────────────────────────────────────────

    const setTemplate = useCallback((t: LayerTemplateConfig) => dispatch({ type: 'SET_TEMPLATE', payload: t }), []);
    const updateCanvas = useCallback((patch: Partial<CanvasConfig>) => dispatch({ type: 'UPDATE_CANVAS', payload: patch }), []);
    const updateLayer = useCallback((id: string, patch: Partial<Layer>) => dispatch({ type: 'UPDATE_LAYER', id, patch }), []);
    const removeLayer = useCallback((id: string) => dispatch({ type: 'REMOVE_LAYER', id }), []);
    const duplicateLayer = useCallback((id: string) => dispatch({ type: 'DUPLICATE_LAYER', id }), []);
    const reorderLayers = useCallback((activeId: string, overId: string) => {
        const oldIndex = layers.findIndex((l: Layer) => l.id === activeId);
        const newIndex = layers.findIndex((l: Layer) => l.id === overId);
        if (oldIndex !== -1 && newIndex !== -1) {
            dispatch({ type: 'REORDER_LAYERS', oldIndex, newIndex });
        }
    }, [layers]);
    const toggleVisibility = useCallback((id: string) => dispatch({ type: 'TOGGLE_VISIBILITY', id }), []);
    const selectLayer = useCallback((id: string | null) => dispatch({ type: 'SELECT_LAYER', payload: id }), []);
    const undo = useCallback(() => dispatch({ type: 'UNDO' }), []);
    const redo = useCallback(() => dispatch({ type: 'REDO' }), []);
    const moveLayer = useCallback((id: string, direction: 'front' | 'back' | 'forward' | 'backward') =>
        dispatch({ type: 'MOVE_LAYER', id, direction }), []);

    // ─── Add Layer Helpers ────────────────────────────────────────────────────

    const addTextLayer = useCallback(() => {
        const id = `text-${nanoid(6)}`;
        const layer: TextLayer = {
            id,
            type: 'text',
            name: 'Text Layer',
            visible: true,
            field: 'custom',
            customValue: 'New Text',
            x: canvas.width / 2 - 50,
            y: canvas.height / 2 - 10,
            rotation: 0,
            opacity: 1,
            textAlign: 'left',
            resizable: { w: true }
        };
        dispatch({ type: 'ADD_LAYER', payload: layer });
    }, [canvas.width, canvas.height]);

    const addImageLayer = useCallback((src: string = 'avatar') => {
        const id = `${src}-${nanoid(6)}`;
        const layer: ImageLayer = {
            id,
            type: src === 'logo' ? 'logo' as any : 'image',
            name: src === 'avatar' ? 'Avatar' : src === 'logo' ? 'Logo' : 'Image',
            visible: true,
            src,
            x: canvas.width / 2 - 50,
            y: canvas.height / 2 - 50,
            width: 100,
            height: 100,
            rotation: 0,
            opacity: 1,
            borderRadius: src === 'avatar' ? 50 : 0,
            objectFit: 'cover',
            resizable: { w: true, h: true }
        };
        dispatch({ type: 'ADD_LAYER', payload: layer });
    }, [canvas.width, canvas.height]);

    const addShapeLayer = useCallback((shape: ShapeType = 'rect') => {
        const id = `shape-${nanoid(6)}`;
        const width = shape === 'line' ? canvas.width - 40 : 100;
        const height = shape === 'line' ? 2 : 100;
        const layer: ShapeLayer = {
            id,
            type: 'shape',
            name: `Shape (${shape})`,
            visible: true,
            shape,
            x: canvas.width / 2 - width / 2,
            y: canvas.height / 2 - height / 2,
            width,
            height,
            rotation: 0,
            opacity: 1,
            resizable: { w: true, h: true }
        };
        dispatch({ type: 'ADD_LAYER', payload: layer });
    }, [canvas.width, canvas.height]);

    const addQRLayer = useCallback(() => {
        const layer: QRLayer = {
            id: `qr-${nanoid(6)}`,
            type: 'qr',
            name: 'QR Code',
            visible: true,
            x: canvas.width - 120,
            y: 20,
            width: 80,
            height: 80,
            rotation: 0,
            opacity: 1,
            resizable: { w: true, h: true }
        };
        dispatch({ type: 'ADD_LAYER', payload: layer });
    }, [canvas.width]);

    const addLinkGroupLayer = useCallback(() => {
        const id = `links-${nanoid(6)}`;
        const layer: LinkGroupLayer = {
            id,
            type: 'link_group',
            name: 'Link Group',
            visible: true,
            x: 20,
            y: canvas.height - 60,
            rotation: 0,
            opacity: 1,
            layout: 'horizontal',
            gap: 12,
            iconSize: 24,
            maxLinks: 4,
            resizable: { w: true }
        };
        dispatch({ type: 'ADD_LAYER', payload: layer });
    }, [canvas.height]);

    const addContactRowLayer = useCallback((field: TextFieldType = 'email') => {
        const id = `contact-${field}-${nanoid(6)}`;
        const layer: ContactRowLayer = {
            id,
            type: 'contact_row',
            name: `Contact (${field})`,
            visible: true,
            x: 20,
            y: canvas.height / 2 + 40,
            rotation: 0,
            opacity: 1,
            field,
            icon: 'auto',
            resizable: { w: true }
        };
        dispatch({ type: 'ADD_LAYER', payload: layer });
    }, [canvas.height]);

    const addDividerLayer = useCallback(() => {
        const id = `divider-${nanoid(6)}`;
        const layer: DividerLayer = {
            id,
            type: 'divider',
            name: 'Divider',
            visible: true,
            x: 20,
            y: canvas.height / 2,
            width: canvas.width - 40,
            height: 1,
            rotation: 0,
            opacity: 1,
            resizable: { w: true }
        };
        dispatch({ type: 'ADD_LAYER', payload: layer });
    }, [canvas.width, canvas.height]);

    const addBackgroundLayer = useCallback(() => {
        const layer: BackgroundLayer = {
            id: 'background',
            type: 'background',
            name: 'Background',
            visible: true,
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            style: { fill: '#ffffff' },
        };
        dispatch({ type: 'ADD_LAYER', payload: layer });
    }, []);

    const addIconLayer = useCallback((iconName: string = 'Globe') => {
        const id = `icon-${nanoid(6)}`;
        const layer: IconLayer = {
            id,
            type: 'icon',
            name: `Icon (${iconName})`,
            visible: true,
            x: canvas.width / 2 - 12,
            y: canvas.height / 2 - 12,
            rotation: 0,
            opacity: 1,
            icon: iconName,
            size: 24,
        };
        dispatch({ type: 'ADD_LAYER', payload: layer });
    }, [canvas.width, canvas.height]);

    return {
        template: state.template,
        activeOrientation: 'landscape' as const,
        activeOrientationData,
        activePalette,
        activePaletteJson,
        layers,
        mergedLayers: indexedLayers, // kept as alias for consumers
        selectedLayerId: state.selectedLayerId,
        selectedLayer,
        canvas,
        canUndo,
        canRedo,
        // Actions
        updateCanvas,
        addTextLayer,
        addImageLayer,
        addShapeLayer,
        addQRLayer,
        addLinkGroupLayer,
        addContactRowLayer,
        addDividerLayer,
        addBackgroundLayer,
        addIconLayer,
        updateLayer,
        setTemplate,
        removeLayer,
        duplicateLayer,
        reorderLayers,
        moveLayer,
        toggleVisibility,
        selectLayer,
        undo,
        redo,
        commitStylesToPalette: () => dispatch({ type: 'COMMIT_STYLES_TO_PALETTE' }),
        setPaletteJson: (pj: PaletteJson) => dispatch({ type: 'SET_PALETTE_JSON', payload: pj }),
        setLayout: (id: string, landscape: LayoutData, layout_category?: string) =>
            dispatch({ type: 'SET_LAYOUT', payload: { id, landscape, layout_category } }),
        setPalette: (id: string) =>
            dispatch({ type: 'SET_PALETTE', payload: { id } }),
    };
}
