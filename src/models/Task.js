const { Schema, model } = require('mongoose');
const taskSchema = new Schema(
    {
    title: { type: String, required: true, trim: true },
    status: { type: String, enum: ['todo', 'doing', 'done'], default: 'todo' },
    tags: [String],
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true }
    }, { timestamps: true }
);
taskSchema.index({ owner: 1, status: 1 });

module.exports = model('Task', taskSchema);