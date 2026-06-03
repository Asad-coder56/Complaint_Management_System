const axios = require('axios');

const ML_SERVICE_URL = 'http://localhost:8000';

const testCases = {
    fake: [
        {
            label: 'Normal Complaint (Low Risk)',
            text: 'The street lights on Main Road have been broken for three days. It is very dark at night and unsafe for children.'
        },
        {
            label: 'Spam/All Caps (High Risk)',
            text: 'CONGRATULATIONS!!! YOU WON A FREE PRIZE!! CLICK HERE NOW http://scam-link.com/win-free-money !!!!!'
        },
        {
            label: 'Too Short (High Risk)',
            text: 'test'
        },
        {
            label: 'Structural Anomaly (Medium/High Risk)',
            text: 'I am writing to report an issue!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! PLEASE HELP!!!!!!!!!!!!!!!!'
        }
    ],
    duplicate: [
        {
            label: 'Seed Complaint',
            text: 'There is a large pothole near the city hospital on the main intersection.'
        },
        {
            label: 'Exact Duplicate',
            text: 'There is a large pothole near the city hospital on the main intersection.'
        },
        {
            label: 'Semantic Duplicate (Different phrasing)',
            text: 'A massive hole in the road exists close to the medical center at the crossroad.'
        }
    ]
};

async function testFake() {
    console.log('\n--- TESTING FAKE DETECTION (Pipeline + Feature Extraction) ---');
    for (const tc of testCases.fake) {
        try {
            const res = await axios.post(`${ML_SERVICE_URL}/fake/detect`, { text: tc.text });
            console.log(`[${tc.label}]`);
            console.log(`  - Risk: ${res.data.risk}`);
            console.log(`  - Score: ${res.data.score}%`);
        } catch (err) {
            console.error(`Error testing ${tc.label}:`, err.message);
        }
    }
}

async function testDuplicate() {
    console.log('\n--- TESTING DUPLICATE DETECTION (FAISS + Sentence Transformers) ---');
    // First, we'd need to ensure the seed complaint is in the index.
    // In a real system, submitting a complaint adds it.
    // For this test, we just check how the model responds to similarity.

    for (const tc of testCases.duplicate) {
        try {
            const res = await axios.post(`${ML_SERVICE_URL}/duplicate/find`, { text: tc.text, top_k: 2 });
            console.log(`[${tc.label}]`);
            if (res.data.similar.length > 0) {
                res.data.similar.forEach((match, i) => {
                    console.log(`  Match ${i + 1}: "${match.text.substring(0, 50)}..."`);
                    console.log(`  Similarity: ${match.similarity}%`);
                });
            } else {
                console.log('  - No duplicates found.');
            }
        } catch (err) {
            console.error(`Error testing duplicate ${tc.label}:`, err.message);
        }
    }
}

async function run() {
    await testFake();
    await testDuplicate();
}

run();
