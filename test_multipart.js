const axios = require('axios');
const FormData = require('form-data');

async function test() {
    try {
        const ts = Date.now();
        // 1. register
        const res1 = await axios.post('http://localhost:5000/api/auth/register', { name: 'test', email: `t_multi_${ts}@t.com`, password: 'password123', location: { area: 'a', city: 'c' }, phone: '1234567890', role: 'citizen' });
        const token = res1.data.token;

        function createForm() {
            const form = new FormData();
            form.append('title', 'Leaking hydrant');
            form.append('description', `The hydrant on West Street is leaking a lot metric ${ts}`);
            form.append('category', 'water');
            form.append('location', JSON.stringify({ area: 'West Street', city: 'c' }));
            form.append('priority', 'high');
            form.append('urgencyLevel', 'emergency');
            return form;
        }

        const form1 = createForm();
        console.log("Submitting 1");
        const res2 = await axios.post('http://localhost:5000/api/citizen/complaints', form1, {
            headers: { ...form1.getHeaders(), Authorization: `Bearer ${token}` }
        });
        console.log(res2.data);

        const form2 = createForm();
        console.log("Submitting 2");
        const res3 = await axios.post('http://localhost:5000/api/citizen/complaints', form2, {
            headers: { ...form2.getHeaders(), Authorization: `Bearer ${token}` }
        });
        console.log(res3.data);

    } catch (e) {
        console.error('Error:', e.response?.data || e.message);
    }
}
test();
