import { Link, NavLink } from "react-router-dom";
import "./Menu.css"  
function Menu(props) {
    return ( 
        <ul>
            {props.role==="student" && (
            <li>
            <NavLink to="/students/hello" className={(params) => (params.isActive ? "customActive" : "")}>Hello World</NavLink>

                  {/* <Link to="/hello"> Hello world !</Link> */}
            </li> )}
            {props.role==="teacher" && (

            <li>  
                <NavLink to="/teachers/tasks"className={(params) => (params.isActive ? "customActive" : "")}>My Tasks</NavLink>
                  {/* <Link to="/tasks"> My tasks </Link>  */}
            </li> )}
        </ul>
    );  
  
}
export default Menu ;