import { NavLink, Outlet } from "react-router";
import DetailPage from "./Pages/DetailPage";
import HomePage from "./Pages/HomePage";
import RoadmapPage from "./Pages/RoadmapPage";

export default function App() {
  return (
    <div className="min-h-dvh bg-yellow-50 p-4 md:p-8">
      <main>
        <div className='flex justify-between mb-2 bg-olive-100 border-2 font-bold px-4 py-2 rounded-sm shadow-[1px_1px_7px_3px_rgba(0,0,0,0.1)]'>
        <NavLink
          to="/"
          className="" 
          style={({isActive})=>({color:isActive?'black':"blue"})}
        >
          Home Page
        </NavLink>
        <NavLink
          to="/detail"
          className="" 
          style={({isActive})=>({color:isActive?'black':"blue"})}
        >
          Detail
        </NavLink>
        <NavLink
          to="/roadmap"
          className="" 
          style={({isActive})=>({color:isActive?'black':"blue"})}
        >
          Road Map
        </NavLink>
        </div>
        <Outlet />
        
      </main>
    </div>
  );
}
