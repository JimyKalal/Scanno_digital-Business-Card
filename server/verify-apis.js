/**
 * Scanno Studio - API Verification Script
 * This script tests the backend CRUD operations for Templates.
 */

const API_URL = 'http://localhost:3001/api/templates';
const TEST_ID = `test_temp_${Date.now()}`;

async function runTests() {
    console.log('🚀 Starting API Verification Tests...\n');

    try {
        // 1. Create a template
        console.log('📝 Test 1: POST /api/templates (Create)');
        const createRes = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: TEST_ID,
                name: 'API Test Template',
                layout: 'horizontal',
                canvas: { backgroundColor: '#ffffff' },
                layers: [{ id: 'layer1', type: 'text', content: 'Test Layer' }]
            })
        });

        if (!createRes.ok) throw new Error(`Create failed: ${await createRes.text()}`);
        console.log('✅ Template created successfully');

        // 2. List templates
        console.log('\n🔍 Test 2: GET /api/templates (List)');
        const listRes = await fetch(API_URL);
        const templates = await listRes.json();
        if (!Array.isArray(templates)) throw new Error('List failed: Expected array');
        const found = templates.some(t => t.id === TEST_ID);
        console.log(`✅ List returned ${templates.length} items. Test ID found: ${found}`);

        // 3. Update template
        console.log('\nupdate Test 3: PUT /api/templates/:id (Update)');
        const updateRes = await fetch(`${API_URL}/${TEST_ID}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'API Test Template Updated',
                layout: 'vertical',
                canvas: { backgroundColor: '#eeeeee' },
                layers: [{ id: 'layer1', type: 'text', content: 'Updated Layer' }]
            })
        });
        if (!updateRes.ok) throw new Error(`Update failed: ${await updateRes.text()}`);
        console.log('✅ Template updated successfully');

        // 4. Delete template
        if (process.argv.includes('--keep')) {
            console.log('\n📌 Skipping Test 4 (Delete) as requested.');
        } else {
            console.log('\n🗑️ Test 4: DELETE /api/templates/:id (Delete)');
            const deleteRes = await fetch(`${API_URL}/${TEST_ID}`, { method: 'DELETE' });
            if (!deleteRes.ok) throw new Error(`Delete failed: ${await deleteRes.text()}`);
            console.log('✅ Template deleted successfully');
        }

        console.log('\n✨ All API tests passed successfully!');
    } catch (error) {
        console.error('\n❌ Test failed:', error.message);
        process.exit(1);
    }
}

runTests();
