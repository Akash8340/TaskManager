import Task from "../models/tasks.js";

// GET /tasks
async function getTasks(req, res) {
    try {
        const tasks = await Task.find();
        res.status(200).json({
        message: "Successfull",
        data: tasks
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tasks",
            error: error.message
        })  
    }
    
}

// POST /tasks
async function addTask(req, res){
    try {
        const { title } = req.body;

        if (!title || title.trim() === "") {
        return res.status(400).json({ message: "Title is required" });
        }

        const newTask = await Task.create({ title });
        res.status(201).json({
            message: "Task created successfully",
            data: newTask
        });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
}

// PATCH /tasks/:id
async function updateTask(req, res) {
 try {
        const task = await Task.findById(req.params.id);

        if (!task)
        return res.status(404).json({ message: "Task not found" });

        task.completed = !task.completed;
        await task.save();

        res.json({
        message: "Task updated successfully",
        data: task
        });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
}

// DELETE /tasks/:id
async function deleteTask(req, res) {
    try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task)
      return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

export { getTasks, addTask, updateTask, deleteTask };
