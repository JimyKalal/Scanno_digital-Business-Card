import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const canvasPath = path.join(__dirname, '../../src/app/components/builder/KonvaCanvas.tsx');

let content = fs.readFileSync(canvasPath, 'utf8');

const renderLayerMatch = content.match(/const renderLayer = \(\) => \{[\s\S]*?\n    \};\n\n    return \(/);
if (renderLayerMatch) {
    let renderLayerBody = renderLayerMatch[0];
    
    // Safety: we don't want to replace layer.style definition if it already got renamed.
    renderLayerBody = renderLayerBody.replace(/\(layer as any\)\.style\?\./g, 'layerStyle.');
    renderLayerBody = renderLayerBody.replace(/\(layer as any\)\.style/g, 'layerStyle');
    renderLayerBody = renderLayerBody.replace(/layer\.style\?\./g, 'layerStyle.');
    renderLayerBody = renderLayerBody.replace(/layer\.style/g, 'layerStyle');
    renderLayerBody = renderLayerBody.replace(/resolveColor\(/g, '_resolveColorLocal(');

    
    // Put back the definition properly just in case it was mangled
    renderLayerBody = renderLayerBody.replace(
        /const layerStyle = palette\?\.layers\?\.\[layer\.id\] \|\| layerStyle \|\| \{\};/, 
        'const layerStyle = palette?.layers?.[layer.id] || (layer as any).style || {};'
    );
    renderLayerBody = renderLayerBody.replace(
        /const layerStyle = palette\?\.layers\?\.\[layer\.id\] \|\| layerStyle\?\. \|\| \{\};/, 
        'const layerStyle = palette?.layers?.[layer.id] || (layer as any).style || {};'
    );

    content = content.replace(renderLayerMatch[0], renderLayerBody);
    fs.writeFileSync(canvasPath, content, 'utf8');
    console.log('✅ Refactored layer.style in renderLayer successfully.');
} else {
    console.error('❌ Could not find renderLayer body');
}
