import { useState } from "react";
import Task from "../../components/task/Task";
import TaskForm from "../../components/taskForm/TaskForm";
import TaskList from "../../components/tasksList/TasksList";
import { useEffect } from "react";
import * as api from "../../services/tasks.service"
function TaskPage() {
  const steps = ["Entrer a title ", "click on add button"];
  const [loading , setLoading] = useState(false);
  const [error , setError]=useState(false);
  const [isVisible, setIsVisible] = useState(true);
const [tasks ,setTasks] = useState([

  ]);
// 2eme forme 
useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(false);
        const result = await api.fetchTasks();
        setTasks(result);
        setLoading(false);
      } catch (e) {
        setLoading(false);
        setError(true);
      }
    }
 
    fetchData();
  }, []);
const [searchValue, setSearchValue] = useState("")

  // 3ème forme de useEffect
  // useEffect(() => {
  //   const fetchData = async () => {
  //     setLoading(true)
  //     if (searchValue.length === 0) {
  //       console.log("tasks empty")
  //       setTasks([])
  //       setLoading(false)
  //     } else {
  //       const result = await api.fetchTasksByFilter(searchValue)
  //       console.log("tasks form api : " + searchValue)
  //       setTasks(result)
  //       setLoading(false)
  //     }
  //   }
  //   console.log("searchValue", searchValue)
  //   fetchData()
  // }, [searchValue])

  // 4ème forme de useEffect
  // useEffect(() => {
  //   let didCancel = false
  //   const fetchData = async () => {
  //     setLoading(true)
  //     if (!searchValue) {
  //       setTasks([])
  //       setLoading(false)
  //     } else {
  //       const result = await api.fetchTasksByFilter(searchValue)
  //       if (!didCancel) {
  //         console.log("result: ", searchValue)

  //         setTasks(result)
  //         setLoading(false)
  //       }
  //     }
  //   }
  //   // console.log("useEffect:", searchValue)
  //   fetchData()

  //   return () => {
  //     console.log("cleanup: ", searchValue)
  //     didCancel = true
  //   }
  // }, [searchValue])

  function toggleVisibility() {
    setIsVisible(!isVisible);
  }
 async function addTask(title, duration) {
const newTask= await api.addTask({title , duration});
const newTasks = [...tasks, newTask];
    setTasks
    (newTasks);
  }


   async function deleteTask(id) {
    await api.deleteTask(id);
    const filteredTasks = tasks.filter((task) => task._id !== id);
    setTasks(filteredTasks);
  }



   async function updateTask(id, title, duration) {
    //chercher l'element
    //le modifier
    //mettre a jour le state
    const updatedTask= await api.updateTask (id , {title , duration})
    const updatedTasks = tasks.map((task) => {
      if (task._id === id) {
        return updatedTask ;
      }
      return task;
    });
    setTasks(updatedTasks);
  }



  return (
    <div className="taskPage">
      <ul>
        {steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ul>
      <input
        type="text"
        name="title"
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value)
        }}
      />
      <button onClick={toggleVisibility}>ToggleVisibility</button>
      <TaskForm addTask={addTask} />
      {/*loading ? <p>Loading...</p> : 
        <>
        <Task />
        <Task />
        <Task />
        </>
      
        */}

        {error && <div>error...</div>}

      {loading && <div>Loading...</div>}
      {
        !loading && isVisible && (
          <TaskList
            myTasks={tasks}
            deleteTask={deleteTask}
            updateTask={updateTask}
          />
        )
        //<>
        //<Task title="Task 1" duration = {30} details={{level: "Beginner"}}/>
        //</><Task title="Task 2"  details={{level: "Intermediate"}}/>
        //</div><Task title="Task 3" duration = {60} />
        //</>
      }
    </div>
  );
}
export default TaskPage;