require('dotenv').config();
const mongoose = require('mongoose');
const app = require('/app');

for (const key of ['MONGODB_URI', 'JWT_SECRET', 'INTERNAL_KEY'])
{
    if (!process.env[key]) 
        throw new Error(`${key} is not set`);
}

mongoose.connect(process.env.MONGODB_URI)
    .then(() => app.listen(process.env.PORT || 3000,
        () => console.log('API running'))).catch((err) => { 
            console.error(err); process.exit(1); 
        });