import express from 'express';
const router = express.Router();
import { getTasks, addTask, updateTask, deleteTask } from '../controllers/taskcontroller.js';

router.get("/", getTasks);
router.post("/", addTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;