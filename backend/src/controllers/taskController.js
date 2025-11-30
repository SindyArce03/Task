const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.findAll({ where: { UserId: req.user.id } });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createTask = async (req, res) => {
    try {
        const { title, description, dueDate, dueTime, isAllDay, ListId } = req.body;
        const task = await Task.create({
            title,
            description,
            dueDate,
            dueTime,
            isAllDay,
            ListId,
            UserId: req.user.id
        });
        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const task = await Task.findOne({ where: { id, UserId: req.user.id } });

        if (!task) return res.status(404).json({ message: 'Task not found' });

        await task.update(updates);
        res.json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Task.destroy({ where: { id, UserId: req.user.id } });
        if (!deleted) return res.status(404).json({ message: 'Task not found' });

        // Attempt to reset AUTO_INCREMENT
        await Task.sequelize.query('ALTER TABLE Tasks AUTO_INCREMENT = 1;');

        res.json({ message: 'Task deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
