const axios = require('axios');

const API_URL = 'http://localhost:5000/api';
const STAFF_EMAIL = 'staff@health.com';
const STAFF_PASSWORD = 'staff123';

const citizenData = {
    name: 'Integration Tester',
    email: `tester_${Date.now()}@example.com`,
    password: 'Password123!',
    phone: '03009999999',
    address: 'Test Street, Test City',
    cnic: '12345-1234567-9',
    role: 'citizen'
};

const complaintData = {
    title: 'Severe hospital overcrowding',
    description: 'The emergency ward is fully packed and patients are waiting outside for hours without any medical attention.',
    category: 'Health',
    urgency: 'high',
    location: {
        area: 'Downtown',
        street: 'Main St',
        city: 'Test City',
        landmark: 'City Hospital'
    }
};

async function runTest() {
    try {
        console.log('--- SCSM END-TO-END FLOW TEST ---');

        console.log(`\n[1] Registering Citizen: ${citizenData.email}`);
        let res = await axios.post(`${API_URL}/auth/register`, citizenData, { timeout: 10000 });
        const citizenToken = res.data.token;
        console.log('✓ Citizen registered successfully.');

        console.log(`\n[2] Citizen submitting complaint: ${complaintData.title}`);
        res = await axios.post(`${API_URL}/citizen/complaints`, complaintData, {
            headers: { Authorization: `Bearer ${citizenToken}` },
            timeout: 15000
        });

        const publicId = res.data.complaintId;
        const complaintId = res.data._id;
        console.log('✓ Complaint submitted successfully. Public ID:', publicId);
        console.log('✓ MongoDB _id:', complaintId);

        console.log(`\n[3] Logging in as Staff: ${STAFF_EMAIL}`);
        res = await axios.post(`${API_URL}/auth/login`, {
            email: STAFF_EMAIL,
            password: STAFF_PASSWORD
        }, { timeout: 10000 });
        const staffToken = res.data.token;
        console.log('✓ Staff logged in successfully.');

        // Note: Staff gets complaint by ObjectID in this app structure
        console.log(`\n[4] Staff retrieving complaint ${complaintId}`);
        res = await axios.get(`${API_URL}/staff/complaints/${complaintId}`, {
            headers: { Authorization: `Bearer ${staffToken}` },
            timeout: 10000
        });
        console.log(`✓ Complaint retrieved. Status: ${res.data.status}`);

        console.log(`\n[5] Staff requesting AI Smart Draft for case.`);
        res = await axios.get(`${API_URL}/staff/complaints/${complaintId}/suggest`, {
            headers: { Authorization: `Bearer ${staffToken}` },
            timeout: 15000
        });
        const suggestion = res.data.suggestion;
        console.log(`✓ AI Suggestion received:\n   "${suggestion}"`);

        console.log(`\n[6] Staff accepting the complaint.`);
        res = await axios.post(`${API_URL}/staff/complaints/${complaintId}/accept`, {
            notes: suggestion || 'Accepted based on AI suggestion'
        }, {
            headers: { Authorization: `Bearer ${staffToken}` },
            timeout: 10000
        });
        console.log(`✓ Complaint accepted. New Status: ${res.data.complaint.status}`);

        console.log('\n--- TEST PASSED SUCCESSFULLY ---');

    } catch (err) {
        console.error('\n❌ TEST FAILED');
        if (err.response) {
            console.error(err.response.status, err.response.data);
        } else {
            console.error(err.message, err.code);
        }
    }
}

runTest();
