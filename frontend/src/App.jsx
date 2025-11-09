import { Route, Routes } from "react-router"
import AuthProvider from "./providers/AuthProvider"
import Login from "./components/login"
import Register from "./components/register"
import NotFound from "./components/notFound"
import UserLayout from "./components/userLayout"
import Home from "./components/home"
import ProtectedRoute from "./components/protectedRoute"
import MyQuotes from "./components/myQuotes"
import Logout from "./components/logout"
import Profile from "./components/profile"


function App() {
 
  return <div>
      <AuthProvider>
          <div className="d-flex justify-content-center">
            <h1>Project</h1>
          </div>
          <Routes>
            <Route index element=<Login/> />
            <Route path="/login" element=<Login/> />
            <Route path="/register" element=<Register/> />
            <Route path="/logout" element=<Logout/> />
            <Route path="/user" element=<UserLayout/> >
              <Route index element=
                <Home/>
               />
              <Route path="home" element=
                <Home/>
              />
              <Route path="myQuotes" element=
                <MyQuotes/>
               />
              <Route path="profile" element=
                <Profile/>
               />
            </Route>
            <Route path="*" element=<NotFound/> />
          </Routes>
      </AuthProvider>
    </div>
}

export default App
