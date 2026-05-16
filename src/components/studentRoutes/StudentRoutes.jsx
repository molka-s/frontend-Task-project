import { Outlet, Route, Routes, useLocation } from "react-router-dom"
import Menu from "../menu/Menu";


function StudentRoutes() {

  return (
    <>
    <Menu role="student"/>

      <Outlet />
    </>
  )
}
export default StudentRoutes ;

