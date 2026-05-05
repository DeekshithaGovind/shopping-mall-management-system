import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <NavLink to="/" className="nav-logo">
          Mall Manager
        </NavLink>
        <ul className="nav-links">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/create" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Create Shop
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
