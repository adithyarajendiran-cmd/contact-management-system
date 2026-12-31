
import { useState } from "react";

function ContactDetails() {
  const [image, setImage] = useState("");

  const contact = {
    name: "Arun Kumar",
    mobile: "9876543210",
    email: "arun@gmail.com",
    address: "Puducherry, India",
    company: "ABC Technologies",
    designation: "Software Developer",
    category: "Friends"
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert("Image must be smaller than 2 MB");
        return;
      }

      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="contact-details-container">
      <h2>Contact Information</h2>

      <div className="profile-section">
        <img
          src={image || "https://placehold.co/150x150?text=Profile"}
          alt="Profile"
          width="150"
          height="150"
          style={{ borderRadius: "50%", objectFit: "cover" }}
        />

        <br />

        <label>Upload Profile Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />
      </div>

      <div className="contact-information">
        <p><strong>Name:</strong> {contact.name}</p>
        <p><strong>Mobile:</strong> {contact.mobile}</p>
        <p><strong>Email:</strong> {contact.email}</p>
        <p><strong>Address:</strong> {contact.address}</p>
        <p><strong>Company:</strong> {contact.company}</p>
        <p><strong>Designation:</strong> {contact.designation}</p>
        <p><strong>Category:</strong> {contact.category}</p>
      </div>
    </div>
  );
}

export default ContactDetails;
