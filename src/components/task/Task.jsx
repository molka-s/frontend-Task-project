import { useState } from "react";
import "./Task.css";
import { Link, useNavigate } from "react-router-dom";
function Task(props) {
  function handleDelete() {
    props.removeTask(props.id);
  }
  const [isEditing, setIsEditable] = useState(false);
  const [updatedTitle, setToUpdateTitle] = useState(props.title);
  const [updatedDuration, setToUpdatedDuration] = useState(props.duration);
  function handleTitle(e) {
    setToUpdateTitle(e.target.value);
  }

  function handleDuration(e) {
    setToUpdatedDuration(e.target.value);
  }
  function validate(){
    props.updateTask(props.id,updatedTitle,updatedDuration);
    setIsEditable(false);

  }
const navigate=useNavigate()
  function handleLink(){
    if (props.duration >= 50){
      navigate(""+props.id);
    }
  }
  return (
    <div className="task" style={{ backgroundColor: "red" }}>
      {!isEditing && (
        <>
        {/* <Link to={"/tasks/"+ props.id}> */}
          <div className="title" onClick={handleLink} >{ props.title} </div>
          {/* </Link> */}
          <div className="duration">{props.duration}</div>
          <div className="details">{props.details?.level}</div>
          <div className="actions">
            <button onClick={handleDelete}>delete</button>
            <button onClick={() => setIsEditable(true)}>update</button>
          </div>
        </>
      )}
      {isEditing && (
        <form className="form">
          <input
            type="text"
            name="title"
            value={updatedTitle}
            onChange={handleTitle}
          />
          <input
            type="number"
            name="duration"
            value={updatedDuration}
            onChange={handleDuration}
          />
          <button type="button" onClick={validate}>
            validate
          </button>
        </form>
      )}
    </div>
  );
}
export default Task;