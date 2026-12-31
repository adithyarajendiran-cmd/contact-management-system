
import { useState } from "react";

function Login() {
const [formData, setFormData] = useState({
    email: "",
    password: ""
});

const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
    ...prevData,
    [name]: value
    }));
};

const handleSubmit = (e) => {
    e.preventDefault();

    const { email, password } = formData;

    if (!email.trim() || !password.trim()) {
    alert("Please fill all fields!");
    return;
    }

    console.log("Login Details:", {
    email,
    password: "[hidden]"
    });

    alert("Login Successful!");

    setFormData({
    email: "",
    password: ""
    });
};

return (
    <div className="login-container">
    <form onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p>Login to your account</p>

        <label htmlFor="email">Email</label>
        <input
        id="email"
        type="email"
        name="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
        required
        />

        <label htmlFor="password">Password</label>
        <input
        id="password"
        type="password"
        name="password"
        placeholder="Enter your password"
        value={formData.password}
        onChange={handleChange}
        required
        />

        <button type="submit">Login</button>

        <p>Don't have an account? Register</p>
    </form>
    </div>
);
}

export default Login;
