import { useState } from "react";

function Register() {
const [formData, setFormData] = useState({
    name: "",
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

    const { name, email, password } = formData;

    if (!name.trim() || !email.trim() || !password.trim()) {
    alert("Please fill all fields!");
    return;
    }

    if (password.length < 8) {
    alert("Password must contain at least 8 characters!");
    return;
    }

    console.log("Registration Details:", {
    name,
    email,
    password: "[hidden]"
    });

    alert("Registration Successful!");

    setFormData({
    name: "",
    email: "",
    password: ""
    });
};

return (
    <div className="register-container">
    <form onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <label htmlFor="name">Name</label>
        <input
        id="name"
        type="text"
        name="name"
        placeholder="Enter your name"
        value={formData.name}
        onChange={handleChange}
        required
        />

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
        minLength={8}
        required
        />

        <button type="submit">Register</button>

        <p>Already have an account? Login</p>
    </form>
    </div>
);
}

export default Register;
