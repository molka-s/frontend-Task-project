import { Outlet, Route, Routes, useLocation } from "react-router-dom"
import Menu from "../menu/Menu"


function TeacherRoutes() {

  return (
    <>
    <Menu role="teacher"/>

      <Outlet />
    </>
  )
}
export default TeacherRoutes

