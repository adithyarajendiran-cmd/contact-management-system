import { useState } from "react";

function ContactList() {
const [contacts, setContacts] = useState([
    {
    id: 1,
    name: "Arun Kumar",
    mobile: "9876543210",
    email: "arun@gmail.com",
    category: "Friends"
    },
    {
    id: 2,
    name: "Priya",
    mobile: "9876501234",
    email: "priya@gmail.com",
    category: "Family"
    }
]);

const [search, setSearch] = useState("");

const filteredContacts = contacts.filter((contact) =>
    `${contact.name} ${contact.mobile} ${contact.email}`
    .toLowerCase()
    .includes(search.toLowerCase())
);

const handleDelete = (id) => {
    if (window.confirm("Delete this contact?")) {
    setContacts((prev) =>
        prev.filter((contact) => contact.id !== id)
    );
    }
};

return (
    <div className="contact-list-container">
    <h2>Contact List</h2>

    <input
        type="text"
        placeholder="Search contacts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

    <table>
        <thead>
        <tr>
            <th>Name</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Category</th>
            <th>Action</th>
        </tr>
        </thead>

        <tbody>
        {filteredContacts.map((contact) => (
            <tr key={contact.id}>
            <td>{contact.name}</td>
            <td>{contact.mobile}</td>
            <td>{contact.email}</td>
            <td>{contact.category}</td>
            <td>
                <button onClick={() => handleDelete(contact.id)}>
                Delete
                </button>
            </td>
            </tr>
        ))}

        {filteredContacts.length === 0 && (
            <tr>
            <td colSpan="5">No contacts found</td>
            </tr>
        )}
        </tbody>
    </table>
    </div>
);
}

export default ContactList;
