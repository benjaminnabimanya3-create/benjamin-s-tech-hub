import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup(){
    const navigate = useNavigate();
    const [user, setUser] = useState({
        firstName:"",
        lastName:"",
        phone:"",
        email:"",
        password:"",
        confirmPassword:"",
    });

    const [error, setError]= useState("");
    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if(user.password !== user.confirmPassword){
            setError("Passwords do not match");
            return;
        }

        localStorage.setItem("user" ,JSON.stringify(user));

        alert("Signup Successful");
        navigate("/");
    };

    return(
        <div className="form-container">
           <h2>Signup</h2> 
           {error && <p className="error">{error}</p>}

           <form onSubmit={handleSubmit}>
                <input 
                    type="text"
                    name="firstName"
                    placeholder="First Name" 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text"
                    name="lastName"
                    placeholder="Last Name" 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="text"
                    name="phone"
                    placeholder="Phone Number" 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="email"
                    name="email"
                    placeholder="Email" 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="password"
                    name="password"
                    placeholder="Password" 
                    onChange={handleChange}
                    required
                />

                <input 
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password" 
                    onChange={handleChange}
                    required
                />

                <button type="submit">Signup</button>
           </form>
        </div>
    );
}


export default Signup;