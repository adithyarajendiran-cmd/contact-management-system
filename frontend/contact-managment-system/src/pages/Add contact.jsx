import { useState } from "react";

function AddContact() {
const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    address: "",
    company: "",
    designation: ""
});

const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
    ...prev,
    [name]: value
    }));
};

const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Details:", formData);
    alert("Contact Added Successfully!");

    setFormData({
    name: "",
    contact: "",
    email: "",
    address: "",
    company: "",
    designation: ""
    });
};

return (
    <div className="add-contact-container">
    <form onSubmit={handleSubmit}>
        <h2>Add New Contact</h2>

        <label>Name</label>
        <input name="name" value={formData.name}
        onChange={handleChange} placeholder="Enter name" required />

        <label>Contact</label>
        <input name="contact" type="tel" value={formData.contact}
        onChange={handleChange} placeholder="Enter mobile number" required />

        <label>Email</label>
        <input name="email" type="email" value={formData.email}
        onChange={handleChange} placeholder="Enter email" required />

        <label>Address</label>
        <textarea name="address" value={formData.address}
        onChange={handleChange} placeholder="Enter address" />

        <label>Company</label>
        <input name="company" value={formData.company}
        onChange={handleChange} placeholder="Enter company name" />

        <label>Designation</label>
        <input name="designation" value={formData.designation}
        onChange={handleChange} placeholder="Enter designation" />

        <button type="submit">Save Contact</button>
    </form>
    </div>
);
}

export default AddContact;
