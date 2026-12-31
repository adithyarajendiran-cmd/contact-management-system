
import { useState } from "react";

function Categories() {
const [formData, setFormData] = useState({
    categoryName: "",
    description: ""
});

const [categories, setCategories] = useState([]);

const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.categoryName.trim()) {
    alert("Please enter category name");
    return;
    }

    const newCategory = {
    id: Date.now(),
    ...formData
    };

    setCategories((prev) => [...prev, newCategory]);

    alert("Category Added Successfully!");

    setFormData({
    categoryName: "",
    description: ""
    });
};

const handleDelete = (id) => {
    setCategories((prev) =>
    prev.filter((category) => category.id !== id)
    );
};

return (
    <div className="categories-container">
    <h2>Manage Categories</h2>

    <form onSubmit={handleSubmit}>
        <label>Category Name</label>
        <input
        type="text"
        placeholder="Enter category name"
        value={formData.categoryName}
        onChange={(e) =>
            setFormData({
            ...formData,
            categoryName: e.target.value
            })
        }
        required
        />

        <label>Description</label>
        <textarea
        placeholder="Enter category description"
        value={formData.description}
        onChange={(e) =>
            setFormData({
            ...formData,
            description: e.target.value
            })
        }
        />

        <button type="submit">Add Category</button>
    </form>

    <h3>Category List</h3>

    <table>
        <thead>
        <tr>
            <th>Category Name</th>
            <th>Description</th>
            <th>Action</th>
        </tr>
        </thead>

        <tbody>
        {categories.map((category) => (
            <tr key={category.id}>
            <td>{category.categoryName}</td>
            <td>{category.description}</td>
            <td>
                <button onClick={() => handleDelete(category.id)}>
                Delete
                </button>
            </td>
            </tr>
        ))}

        {categories.length === 0 && (
            <tr>
            <td colSpan="3">No categories available</td>
            </tr>
        )}
        </tbody>
    </table>
    </div>
);
}

export default Categories;
