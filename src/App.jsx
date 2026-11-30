// import TaskList from './components/TaskList.jsx';
import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

const baseURL = "http.//localhost:5000";
const TASKS = [
  {
    id: 1,
    title: 'Mow the lawn',
    isComplete: false,
  },
  {
    id: 2,
    title: 'Cook Pasta',
    isComplete: true,
  },
  {
    id: 3,
    title: 'Go For a Walk',
    isComplete: true,
  },
  {
    id: 4,
    title: 'Go Grocery Shopping',
    isComplete: true,
  },
];

const App = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get(`${baseURL}/tasks`)
      .then((response) => {
        setTasks(response.data)})
      .catch(error => {
        console.error("error", error)
        throw new Error('error fetching tasks');
      });
  },[]);


  
  // Toggle a task

  

  
    
    }

      // anything we throw will skip over any )
    .catch(err => {
      console.log(err);intervening then clauses to become
      // the input to the next catch clause
      throw new Error(`error updating task ${id}`);
    });
};

  const endpoint = markComplete ? 'mark_complete' : 'mark_incomplete';
  return axios.patch(`${baseURL}/tasks/${id}/${endpoint}`)
    .then(response => {
      return taskApiToJson(response.data.task);


  const handleToggleComplete = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, isComplete: !task.isComplete }
          : task
      )
    );
  };
  // Delete a task
  const handleDeleteTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  };
  return (
    <div className="App">
      <header className="App-header">
        <h1>Ada&apos;s Task List</h1>
      </header>
      <main>
        <div>{<TaskList 
          tasks={tasks} 
          handleToggleComplete = {handleToggleComplete} 
          handleDeleteTask = {handleDeleteTask} />}
        </div>
      </main>
    </div>
  );
};

export default App;
