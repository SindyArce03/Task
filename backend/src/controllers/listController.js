const List = require('../models/List');

exports.getLists = async (req, res) => {
    try {
        const lists = await List.findAll({ where: { UserId: req.user.id } });
        res.json(lists);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createList = async (req, res) => {
    try {
        const { name } = req.body;
        const list = await List.create({ name, UserId: req.user.id });
        res.status(201).json(list);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteList = async (req, res) => {
    try {
        const { id } = req.params;
        const list = await List.findOne({ where: { id, UserId: req.user.id } });
        if (!list) return res.status(404).json({ message: 'List not found' });
        await list.destroy();
        res.json({ message: 'List deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
