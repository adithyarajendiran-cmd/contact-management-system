import { useState } from 'react';
import './App.css';

function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <div className="app">
      <header>
        <h1>Contact Management System</h1>
      </header>

      <nav>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <button onClick={() => setPage('register')}>Register</button>
        <button onClick={() => setPage('login')}>Login</button>
        <button onClick={() => setPage('contacts')}>Contacts</button>
        <button onClick={() => setPage('categories')}>Categories</button>
      </nav>

      <main>
        {page === 'dashboard' && (
          <section>
            <h2>Dashboard</h2>
            <p>Welcome to Contact Management System</p>
          </section>
        )}

        {page === 'register' && (
          <section>
            <h2>Register</h2>
            <input placeholder="Enter Name" />
            <input placeholder="Enter Email" />
            <input type="password" placeholder="Enter Password" />
            <button>Register</button>
          </section>
        )}

        {page === 'login' && (
          <section>
            <h2>Login</h2>
            <input placeholder="Enter Email" />
            <input type="password" placeholder="Enter Password" />
            <button>Login</button>
          </section>
        )}

        {page === 'contacts' && (
          <section>
            <h2>Contact List</h2>
            <p>No contacts available.</p>
          </section>
        )}

        {page === 'categories' && (
          <section>
            <h2>Categories</h2>
            <p>No categories available.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
