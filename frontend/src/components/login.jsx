import { useState } from "react";
import { Link, useNavigate } from "react-router";
{/*import { useAuth } from "../providers/AuthProvider"; */}
import { findUserByCredentials } from "../services/users";
import { toast } from "react-toastify";

function Login(){

        const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const navigate = useNavigate();
    
    {/* const { setUser } = useAuth(); */}
   
    const handleLogin = async (e) => {
        e.preventDefault(); // prevent submission of html form
        try {
            // login logic here
            const cred = {email: formData.email, passwd: formData.password}
            const user = await findUserByCredentials(cred)
            // store token in sessionStorage
            sessionStorage.setItem("token", user.token)
            // store whole user object in sessionStorage
            sessionStorage.setItem("user", JSON.stringify(user))
            // add logged in user in AuthContext
            setUser(user);
            toast.success("Welcome, " + user.name)
            navigate("/user/dashboard");
        }
        catch(err) {
            toast.error(err.message)
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return(
        <div>
           <div className="container">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="email"
                        className="form-control shadow"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="password"
                        className="form-control shadow"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    Don't have account? <Link to="/register">register here</Link>
                </div>
                <button type="submit" className="btn btn-primary">
                    Login
                </button>
            </form>
        </div>
        </div>
    )
}

export default Login;