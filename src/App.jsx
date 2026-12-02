
import TaskList from './components/TaskList.jsx';
import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import NewTaskForm from './components/NewTaskForm.jsx';

const baseURL = 'http://127.0.0.1:5000';

const App = () => {
  const [tasks, setTasks] = useState([]);
  
  // GET: Fetch tasks when the app first loads
  useEffect(() => {
    axios.get(`${baseURL}/tasks`)
      .then((response) => {
        const formattedTasks = response.data.map((task) => ({
          id: task.id,
          title: task.title,
          isComplete: task.is_complete,
        }));

        setTasks(formattedTasks);
      })
      .catch((error) => {
        console.error('error fetching tasks', error);
      });
  }, []);

  // PATCH: Toggle a task between complete and incomplete
  const handleToggleComplete = (id) => {
    const task = tasks.find(
      (currentTask) => currentTask.id === id
    );

    if (!task) return;

    const endpoint = task.isComplete
      ? 'mark_incomplete'
      : 'mark_complete';

    axios.patch(`${baseURL}/tasks/${id}/${endpoint}`)
      .then((response) => {
        const updatedTask = {
          id: response.data.task.id,
          title: response.data.task.title,
          isComplete: response.data.task.is_complete,
        };

        setTasks((previousTasks) =>
          previousTasks.map((currentTask) =>
            currentTask.id === id ? updatedTask : currentTask
          )
        );
      })
      .catch((error) => {
        console.error(`error updating task ${id}`, error);
      });
  };

  // DELETE: Delete a task from the database and the screen
  const handleDeleteTask = (id) => {
    axios.delete(`${baseURL}/tasks/${id}`)
      .then(() => {
        setTasks((previousTasks) =>
          previousTasks.filter((task) => task.id !== id)
        );
      })
      .catch((error) => {
        console.error(`error deleting task ${id}`, error);
      });
  };

// POST: Add a new task to the database
  
  const addTaskAsync = (taskData) => {
    return axios.post(`${baseURL}/tasks`, {
      title: taskData.title,
      is_complete: taskData.isComplete,
    }) 

      .then((response) => {
        console.log('POST response:', response.data);
        console.log('POST task id:', response.data.id);
        console.log('POST task object:', response.data.task);
        const task = response.data.task;

        return {
          id: task.id,
          title: task.title,
          isComplete: task.is_complete,
        };
      });
  };

  const addTask = taskData => {
    return addTaskAsync(taskData)
      .then(task => {
        console.log('Task returned from backend:', task);
        setTasks(oldTasks => [...oldTasks, task]);
      })
      .catch(err => {
        console.log(err.message);
      });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Ada&apos;s Task List</h1>
      </header>

      <main>
        <div>
      <NewTaskForm onAddTaskCallback={addTask} />
        </div>
        <div>
          <TaskList
            tasks={tasks}
            handleToggleComplete={handleToggleComplete}
            handleDeleteTask={handleDeleteTask}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
