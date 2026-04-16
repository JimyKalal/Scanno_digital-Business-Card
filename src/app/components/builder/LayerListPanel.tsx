import React, { useCallback } from 'react';
import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    SortableContext,
    verticalListSortingStrategy,
    useSortable,
    arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
    GripVertical,
    Eye,
    EyeOff,
    Type,
    Image,
    Square,
    Plus,
    ChevronDown,
    Minus,
    QrCode,
    Lock
} from 'lucide-react';
import type { Layer } from './types/template';

// ─── Sortable Item ─────────────────────────────────────────────────────────

interface SortableLayerItemProps {
    layer: Layer;
    isSelected: boolean;
    onSelect: (id: string) => void;
    onToggleVis: (id: string) => void;
    key?: string | number;
}

function SortableLayerItem({ layer, isSelected, onSelect, onToggleVis }: SortableLayerItemProps) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: layer.id,
    });

    const style: React.CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const TypeIcon = layer.type === 'text' ? Type : layer.type === 'image' ? Image : Square;
    const typeBadge: Record<string, string> = {
        text: 'bg-blue-100 text-blue-700',
        image: 'bg-purple-100 text-purple-700',
        shape: 'bg-emerald-100 text-emerald-700',
        qr: 'bg-amber-100 text-amber-700',
        logo: 'bg-indigo-100 text-indigo-700',
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            onClick={() => !layer.locked && onSelect(layer.id)}
            className={`
        flex items-center gap-2 px-2 py-2 rounded-lg text-sm
        transition-colors select-none
        ${layer.locked ? 'cursor-default opacity-80' : 'cursor-pointer'}
        ${isSelected
                    ? 'bg-blue-50 border border-blue-200'
                    : 'hover:bg-slate-50 border border-transparent'
                }
      `}
        >
            {/* Drag handle */}
            <button
                {...attributes}
                {...listeners}
                className="text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing shrink-0"
                onClick={(e: any) => e.stopPropagation()}
            >
                <GripVertical className="w-3.5 h-3.5" />
            </button>

            {/* Type badge */}
            <span className={`shrink-0 p-1 rounded ${typeBadge[layer.type] || 'bg-slate-100'}`}>
                <TypeIcon className="w-3 h-3" />
            </span>

            {/* Layer name */}
            <span className={`flex-1 truncate text-xs font-medium ${layer.locked ? 'text-slate-400 italic' : 'text-slate-700'}`}>
                {layer.name}
            </span>

            {/* Lock status */}
            {layer.locked && (
                <Lock className="w-3 h-3 text-amber-500 mr-1" />
            )}

            {/* Visibility toggle */}
            <button
                onClick={(e: any) => { e.stopPropagation(); onToggleVis(layer.id); }}
                className="shrink-0 text-slate-300 hover:text-slate-600 transition-colors"
                title={layer.visible ? 'Hide layer' : 'Show layer'}
            >
                {layer.visible
                    ? <Eye className="w-3.5 h-3.5" />
                    : <EyeOff className="w-3.5 h-3.5 text-slate-200" />
                }
            </button>
        </div>
    );
}

// ─── Add Layer Dropdown ────────────────────────────────────────────────────

interface AddLayerDropdownProps {
    onAddText: () => void;
    onAddImage: () => void;
    onAddShape: () => void;
    onAddQR: () => void;
}

function AddLayerDropdown({ onAddText, onAddImage, onAddShape, onAddQR }: AddLayerDropdownProps) {
    const [open, setOpen] = React.useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setOpen((o: boolean) => !o)}
                className="flex items-center gap-1.5 w-full px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors"
            >
                <Plus className="w-3.5 h-3.5" />
                Add Layer
                <ChevronDown className={`w-3 h-3 ml-auto transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-50 overflow-hidden">
                    {[
                        { label: 'Text Layer', Icon: Type, action: onAddText },
                        { label: 'Image Layer', Icon: Image, action: onAddImage },
                        { label: 'Shape Layer', Icon: Square, action: onAddShape },
                        { label: 'QR Code', Icon: QrCode, action: onAddQR },
                    ].map(({ label, Icon, action }) => (
                        <button
                            key={label}
                            onClick={() => { action(); setOpen(false); }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
                        >
                            <Icon className="w-3.5 h-3.5 text-slate-500" />
                            {label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

// ─── LayerListPanel ────────────────────────────────────────────────────────

interface LayerListPanelProps {
    layers: Layer[];
    selectedLayerId: string | null;
    onSelect: (id: string) => void;
    onToggleVisibility: (id: string) => void;
    onReorder: (oldIndex: number, newIndex: number) => void;
    onAddText: () => void;
    onAddImage: () => void;
    onAddShape: () => void;
    onAddQR: () => void;
}

export function LayerListPanel({
    layers,
    selectedLayerId,
    onSelect,
    onToggleVisibility,
    onReorder,
    onAddText,
    onAddImage,
    onAddShape,
    onAddQR,
}: LayerListPanelProps) {
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
    );

    const handleDragEnd = useCallback(
        (event: DragEndEvent) => {
            const { active, over } = event;
            if (!over || active.id === over.id) return;

            const oldIndex = layers.findIndex(l => l.id === active.id);
            const newIndex = layers.findIndex(l => l.id === over.id);
            if (oldIndex !== -1 && newIndex !== -1) {
                onReorder(oldIndex, newIndex);
                // Keep selected layer after reorder
                if (active.id === selectedLayerId) {
                    onSelect(active.id as string);
                }
            }
        },
        [layers, onReorder, onSelect, selectedLayerId]
    );

    // Render top-to-bottom = highest zIndex first (reverse display)
    const displayedLayers = [...layers].reverse();

    return (
        <div className="w-56 shrink-0 flex flex-col bg-white border-r border-slate-200 h-full">
            {/* Header */}
            <div className="px-3 pt-4 pb-2">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Layers</p>
                <AddLayerDropdown
                    onAddText={onAddText}
                    onAddImage={onAddImage}
                    onAddShape={onAddShape}
                    onAddQR={onAddQR}
                />
            </div>

            {/* Layer List */}
            <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5">
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext
                        items={displayedLayers.map(l => l.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        {displayedLayers.map(layer => (
                            <SortableLayerItem
                                key={layer.id}
                                layer={layer}
                                isSelected={layer.id === selectedLayerId}
                                onSelect={onSelect}
                                onToggleVis={onToggleVisibility}
                            />
                        ))}
                    </SortableContext>
                </DndContext>

                {layers.length === 0 && (
                    <p className="text-center text-xs text-slate-300 pt-6">
                        No layers yet.<br />Click "Add Layer" to start.
                    </p>
                )}
            </div>
        </div>
    );
}
