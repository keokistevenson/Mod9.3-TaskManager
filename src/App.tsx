import TaskList from './components/TaskList/TaskList'
import TaskFilter from './components/TaskFilter/TaskFilter'
import type { Task, Filter, TaskStatus } from "./types";
import { useState } from 'react'

import './App.css'


function App() {

  // Example tasks
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Buy Food", description: "Get food from Kroger's", status: "pending", priority: "low", dueDate: "05/27/2027" },
    { id: "2", title: "Cut Grass", description: "It's a jungle out there. Get rid of it.", status: "pending", priority: "high", dueDate: "05/12/2026" },
    { id: "3", title: "Get Paul or Quinn to cut my grass", description: "It's their fault the grass is so tall.", status: "pending", priority: "high", dueDate: "05/12/2026" },
    { id: "4", title: "Prepare for upcoming in-person meetings and group projects", description: "We have only a week left to decide if we will meet in person for group projects or meet Mother's Day weekend.", status: "in-progress", priority: "high", dueDate: "05/04/2026" },
    { id: "5", title: "Call friends from out of town", description: "I need to call the twins.", status: "in-progress", priority: "medium", dueDate: "05/04/2027" },
    { id: "6", title: "Mop the floor", description: "Floor is dirty from having too many guests.", status: "completed", priority: "low", dueDate: "06/04/2027" },
  ]);

  const [filters, setFilters] = useState<Filter>({});

  // Update filter state while preserving previously selected filters. (Otherwise it will overwrite.)
  // Spread merges the new filter change (status or priority) into existing filters.
  const handleFilterChange = (newFilters: Filter) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      ...newFilters,
    }));
  };

  const handleDelete = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.filter(task => task.id !== taskId)
    );
  };

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  // Filter tasks based on selected status and priority.
  // If no filter is selected, allow all tasks.
  const filteredTasks = tasks.filter(task => {
    const statusPasses = !filters.status || task.status === filters.status;
    const priorityPasses = !filters.priority || task.priority === filters.priority;

    // Include only tasks that satisfy both filters.
    return statusPasses && priorityPasses;
  });


  return (
    <>
      {/* I guess it made more sense to put the header and section containers here than put them in their files. */}
      <TaskFilter onFilterChange={handleFilterChange} />

      <TaskList tasks={filteredTasks} onStatusChange={handleStatusChange} onDelete={handleDelete} />

    </>
  )
}

export default App
