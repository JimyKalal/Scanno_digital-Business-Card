import fetch from 'node-fetch';

async function verify() {
    try {
        const res = await fetch('http://localhost:3001/api/templates');
        if (!res.ok) throw new Error(`Status: ${res.status}`);
        const data = await res.json();
        console.log('✅ /api/templates OK:', data.length, 'items');

        if (data.length > 0) {
            const firstIdOrSlug = data[0].id || data[0].slug;
            const detailRes = await fetch(`http://localhost:3001/api/templates/${firstIdOrSlug}`);
            if (!detailRes.ok) throw new Error(`Detail Status: ${detailRes.status}`);
            const detailData = await detailRes.json();
            console.log('✅ /api/templates/:id OK');
        }
    } catch (err) {
        console.error('❌ API Verification failed:', err.message);
    }
}

verify();
