import { Outlet } from "react-router"
import Navbar from "./navbar"

function UserLayout() {
    return <div>
        <Navbar/>
        <Outlet/>
    </div>
}
export default UserLayout

