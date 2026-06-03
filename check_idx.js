const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/scsm')
    .then(() => mongoose.connection.db.collection('complaints').indexes())
    .then(idx => console.log(JSON.stringify(idx, null, 2)))
    .catch(e => console.log(e))
    .finally(() => process.exit(0));
