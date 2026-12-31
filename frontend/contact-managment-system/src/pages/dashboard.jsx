import React from "react";

function Dashboard() {

  // Sample Dashboard Data
const totalContacts = 100;
const favoriteContacts = 25;

return (
    <div className="dashboard-container">

    <h2>Dashboard</h2>
    <p>Welcome to Contact Management System</p>

    <div className="dashboard-cards">

        {/* Total Contacts */}
        <div className="dashboard-card">
        <h3>Total Contacts</h3>
        <h1>{totalContacts}</h1>
        <p>All saved contacts</p>
        </div>

        {/* Favorite Contacts */}
        <div className="dashboard-card">
        <h3>Favorites</h3>
        <h1>{favoriteContacts}</h1>
        <p>Your favorite contacts</p>
        </div>

    </div>

    </div>
);
}

export default Dashboard;
