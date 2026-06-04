import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    const navigate= useNavigate();
    const [loginData, setLoginData]= useState({
        email:"",
        password:"",
    });

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) =>{
        e.preventDefault();

        const savedUser = JSON.parse(
            localStorage.getItem("user")
        );

        if(savedUser && loginData.email === savedUser.email && loginData.password === savedUser.password){
            alert("Login Successful");
            navigate("/products");
        } else {
            alert("Invalid Email or Password");
        }
    };

    return(
        <div className="form-container">
           <h2>Login</h2> 

           <form onSubmit={handleSubmit}>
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

                <button type="submit">Login</button>
           </form>
        </div>
    );
}


export default Login;