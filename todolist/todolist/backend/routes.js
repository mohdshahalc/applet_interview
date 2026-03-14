const express = require('express');
const route = express.Router();
const List = require('./model/listmodel');

route.post('/addtask', async (req, res) => {
    try {
        const { title } = req.body;
        const newTask = new List({
            title: title
        });

        await newTask.save();

        res.status(201).json(newTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

route.get('/tasks', async (req, res) => {
    try {
        const tasks = await List.find();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


route.delete('/deletetask/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await List.findByIdAndDelete(id);
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});



module.exports = route;