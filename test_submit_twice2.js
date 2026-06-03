const axios = require('axios');
async function test() {
    try {
        const ts = Date.now();
        const res1 = await axios.post('http://localhost:5000/api/auth/register', { name: 'test', email: `t1_${ts}@t.com`, password: 'password123', location: { area: 'a', city: 'c' }, phone: '1234567890', role: 'citizen' });
        const token = res1.data.token;
        const req = { title: 'Broken Pipe', description: `Pipe is broken at Main St ${ts}`, category: 'water', priority: 'medium', location: 'Main St' };
        const h = { headers: { Authorization: `Bearer ${token}` } };
        console.log("Submitting 1");
        const res2 = await axios.post('http://localhost:5000/api/citizen/complaints', req, h);
        console.log(res2.data);
        console.log("Submitting 2");
        const res3 = await axios.post('http://localhost:5000/api/citizen/complaints', req, h);
        console.log(res3.data);
    } catch (e) {
        console.error('Error:', e.response?.data || e.message);
    }
}
test();
