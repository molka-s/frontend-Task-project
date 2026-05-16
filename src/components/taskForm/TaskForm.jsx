import { useContext, useEffect, useState } from "react"; 
import "./taskForm.css";
import { RoleContext } from "../../App";

function TaskForm(props) {
  const user=useContext(RoleContext);
    //props.saySomething("world");
    const [title, setTitle] = useState("learn ");
    const [duration,setDuration] = useState("");
    console.log("form");
    function handleTitle(e){
      setTitle(e.target.value)
    }
    function handleDuration(e){
      setDuration(e.target.value)
    }
    function handleAdd(){
      props.addTask(title,duration)
    }
   

    useEffect(()=>{
      document.title=title;
      console.log('useEffect : ' , title);
    });

    return (
        <>
        <div>
            <form  className="form">
              Hello {user.role}

            <input type="text" name="title" value={title} onChange={handleTitle} />
            <input type="number" name="duration" value = {duration} onChange={handleDuration} />
            <button type="button" onClick={handleAdd}>Add a task</button>
            </form>
        </div>
    
    </>
       
    );
}
export default TaskForm;