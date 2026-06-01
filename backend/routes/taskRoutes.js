const express = require("express");
const router = express.Router();

let tasks = [];

// CREATE
router.post("/", (req, res) => {
  const task = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description
  };

  tasks.push(task);

  res.status(201).json({
    message: "Task Created",
    task
  });
});

// READ
router.get("/", (req, res) => {
  res.json(tasks);
});

// UPDATE
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Task Not Found"
    });
  }

  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;

  res.json({
    message: "Task Updated",
    task
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.filter(t => t.id !== id);

  res.json({
    message: "Task Deleted"
  });
});

module.exports = router;