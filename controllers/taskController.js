const Task = require('../models/Task');

// @desc    Create a new task
// @route   POST /api/tasks
exports.createTask = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title) return res.status(400).json({ message: "Title is required" });

        const task = await Task.create({
            user: req.user._id, // Auth middleware se user ki ID mil rahi hai
            title,
            description
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all tasks for logged in user
// @route   GET /api/tasks
exports.getTasks = async (req, res) => {
    try {
        // Sirf login user ke tasks dhoondna
        const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a task (Edit title/description or Mark Complete)
// @route   PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
    try {
        const { title, description, isCompleted } = req.body;
        const task = await Task.findById(req.params.id);

        if (!task) return res.status(404).json({ message: "Task not found" });

        // Check karna ke task isi user ka hai ya nahi
        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized" });
        }

        // Fields update karna
        task.title = title || task.title;
        task.description = description !== undefined ? description : task.description;
        task.isCompleted = isCompleted !== undefined ? isCompleted : task.isCompleted;

        const updatedTask = await task.save();
        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) return res.status(404).json({ message: "Task not found" });

        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized" });
        }

        await task.deleteOne();
        res.json({ message: "Task removed successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};