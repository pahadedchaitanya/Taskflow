const {Schema, model} = require('mongoose');

const userSchema = new Schema(
    {
        name: {type: String, required: true, trim: true},
        email: {type: String, required: true, unique: true, lowaercase: true},
        role: {type: String, enum: ['member', 'admin'], default: 'member'}
    }, {timestamps: true}
);

module.exports = model('User', userSchema);