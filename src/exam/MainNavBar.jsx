import React from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Registration from './Registration';
import AddEmploye from './AddEmploye';
import Apidemo from './Apidemo';

const MainNavBar = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">
            <Link to="/" className="logo-link">
              LAB IN SEM
            </Link>
          </div>

          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>

            <li className="nav-item">
              <Link to="/registration" className="nav-link">Registration</Link>
            </li>

            <li className="nav-item">
              <Link to="/addemploye" className="nav-link">AddEmploye</Link>
            </li>

            <li className="nav-item">
              <Link to="/apidemo" className="nav-link">Apidemo</Link>
            </li>
          </ul>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/addemploye" element={<AddEmploye />} />
        <Route path="/apidemo" element={<Apidemo />} />
      </Routes>
    </div>
  );
};

export default MainNavBar;