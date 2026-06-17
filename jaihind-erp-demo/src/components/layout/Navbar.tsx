'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getInitials } from '@/lib/utils';

interface NavbarProps {
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const { user } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (!user) return null;

  return (
    <nav className="top-navbar d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-3">
        <button className="navbar-toggle" onClick={onToggleSidebar}>
          <i className="bi bi-list"></i>
        </button>
        <h5 className="mb-0 d-none d-md-block">JaiHind College ERP</h5>
      </div>

      <div className="user-menu position-relative">
        <div
          className="d-flex align-items-center gap-2 cursor-pointer"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          style={{ cursor: 'pointer' }}
        >
          <div className="user-avatar">{getInitials(user.firstName, user.lastName)}</div>
          <div className="user-info d-none d-md-block">
            <span className="user-name">{`${user.firstName} ${user.lastName}`}</span>
            <span className="user-role">{user.role.replace('_', ' ')}</span>
          </div>
          <i className={`bi bi-chevron-${dropdownOpen ? 'up' : 'down'} small`}></i>
        </div>

        {dropdownOpen && (
          <div
            className="position-absolute end-0 mt-2 bg-white rounded shadow-lg border"
            style={{ minWidth: '200px', zIndex: 1000 }}
          >
            <ul className="list-unstyled mb-0 py-2">
              <li>
                <a
                  href="/profile"
                  className="dropdown-item px-3 py-2 text-decoration-none d-block"
                  onClick={() => setDropdownOpen(false)}
                >
                  <i className="bi bi-person me-2"></i> Profile
                </a>
              </li>
              <li>
                <a
                  href="/profile"
                  className="dropdown-item px-3 py-2 text-decoration-none d-block"
                  onClick={() => setDropdownOpen(false)}
                >
                  <i className="bi bi-gear me-2"></i> Settings
                </a>
              </li>
              <li>
                <hr className="my-2" />
              </li>
              <li>
                <a
                  href="#"
                  className="dropdown-item px-3 py-2 text-danger text-decoration-none d-block"
                  onClick={(e) => {
                    e.preventDefault();
                    // Logout handled by context
                  }}
                >
                  <i className="bi bi-box-arrow-right me-2"></i> Logout
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};
