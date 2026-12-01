//import mongoose
const mongoose = require('mongoose');

//schema for job data entries; automatically generates status, created, and isArchived properties so the user doesn't have to
const jobSchema = mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    priority: { type: Number, required: true},
    status: { type: String, enum: ["submitted", "in-progress", "completed"], required: false, default: 'submitted' },
    created: { type: Date, required: false, default: Date.now },
    isArchived: { type: Boolean, required: false, default: false },
});

module.exports = mongoose.model('Job', jobSchema);