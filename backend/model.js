const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: String
    },
    city: {
        type: String
    },
    image: {
        type: String
    },
    desc: {
        type: String
    },
    type: {
        type: String,
        required: true,
        enum: ['dog', 'cat']
    }
}, { timestamps: true });

const storySchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    pet: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    snippet: {
        type: String,
        required: true
    },
    link: {
        type: String,
        required: true
    }
}, { timestamps: true });

const adviceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    snippet: {
        type: String,
        required: true
    },
    link: {
        type: String,
        required: true
    }
}, { timestamps: true });

const feedbackSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = {
    Pet: mongoose.model('Pet', petSchema),
    Story: mongoose.model('Story', storySchema),
    Advice: mongoose.model('Advice', adviceSchema),
    Feedback: mongoose.model('Feedback', feedbackSchema)
};
