const { Pet, Story, Advice, Feedback } = require('./model');

// ===== PET CONTROLLERS (CRUD) =====
exports.getPets = async (req, res) => {
    try {
        const pets = await Pet.find();
        res.json(pets);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getPetById = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);
        if (!pet) return res.status(404).json({ error: 'Pet not found' });
        res.json(pet);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createPet = async (req, res) => {
    try {
        const { name, age, city, image, desc, type } = req.body;
        const newPet = new Pet({ name, age, city, image, desc, type });
        const savedPet = await newPet.save();
        res.status(201).json(savedPet);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.updatePet = async (req, res) => {
    try {
        const updatedPet = await Pet.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!updatedPet) return res.status(404).json({ error: 'Pet not found' });
        res.json(updatedPet);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deletePet = async (req, res) => {
    try {
        const deletedPet = await Pet.findByIdAndDelete(req.params.id);
        if (!deletedPet) return res.status(404).json({ error: 'Pet not found' });
        res.json({ message: 'Pet deleted', pet: deletedPet });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ===== STORY CONTROLLERS (GET) =====
exports.getStories = async (req, res) => {
    try {
        const stories = await Story.find();
        res.json(stories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getStoryById = async (req, res) => {
    try {
        const story = await Story.findById(req.params.id);
        if (!story) return res.status(404).json({ error: 'Story not found' });
        res.json(story);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ===== ADVICE CONTROLLERS (GET) =====
exports.getAdvice = async (req, res) => {
    try {
        const advice = await Advice.find();
        res.json(advice);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAdviceById = async (req, res) => {
    try {
        const advice = await Advice.findById(req.params.id);
        if (!advice) return res.status(404).json({ error: 'Advice not found' });
        res.json(advice);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ===== FEEDBACK CONTROLLERS =====
exports.createFeedback = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const newFeedback = new Feedback({ name, email, message });
        const savedFeedback = await newFeedback.save();
        res.status(201).json(savedFeedback);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.find();
        res.json(feedback);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
