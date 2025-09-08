import './Login.css'
import { useState } from "react";
import data from "./data.json";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState(""); 
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const handlelogin = () => {
    const user = data.users.find(
      (u) => u.name === username && u.password === password
    );

    if (user) {
      setMessage(`✅ Welcome, ${user.name}!`);
      setTimeout(() => {
        navigate("/todo");  // redirect after 0.5 sec
      }, 500);
    } else {
      setMessage("❌ Invalid Username or Password");
    }
  };

  return (
    <div className="login-wrapper">
      <form className="login-container" onSubmit={(e) => e.preventDefault()}>
        <h2>Login Page</h2>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
        />

        <button type="button" onClick={handlelogin}>Login</button>

        <p>{message}</p>
      </form>
    </div>
  );
}

export default Login;
