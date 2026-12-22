require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');

const User = require('../src/models/Users');
const Task = require('..src/models/Task');

async function seed()
{
    await connectDB();
    await Task.deleteMany({});
    await User.deleteMany({});

    const [asha, ravi] = await User.insertMany([
        {name:'Asha', email:'asha@gmail.com', role: 'admin'},
        {name: 'Ravi', email:'ravi@gmail.com'}
    ]);

    await Task.insertMany(
    [
        { title: 'Design schema', status: 'done', owner: asha._id },
        { title: 'Create GitHub repo', status: 'doing', owner: ravi._id },
        { title: 'Write README', tags: ['docs'], owner: ravi._id }
    ]);

    console.log('Database seeded');
}
    seed().catch((err) => {
            console.error(err);
            process.exitCode = 1;
        })
        .finally(() => mongoose.disconnect());