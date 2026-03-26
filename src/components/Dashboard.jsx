import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { userService } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const userData = await userService.getUsers();
        setUsers(userData);
      } catch (err) {
        setError('Failed to fetch users. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedAndFilteredUsers = useMemo(() => {
    let filtered = users;

    // Filter by search term
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = users.filter(user =>
        user.name.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower)
      );
    }

    // Sort the filtered results
    return [...filtered].sort((a, b) => {
      let aValue;
      let bValue;

      if (sortField === 'name') {
        aValue = a.name;
        bValue = b.name;
      } else {
        aValue = a.company.name;
        bValue = b.company.name;
      }

      if (sortDirection === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });
  }, [users, searchTerm, sortField, sortDirection]);

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>User Directory</h2>
        <div className="user-count">
          Showing {sortedAndFilteredUsers.length} of {users.length} users
        </div>
      </div>

      <div className="controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>
                <button
                  className="sort-button"
                  onClick={() => handleSort('name')}
                >
                  Name {getSortIcon('name')}
                </button>
              </th>
              <th>Email</th>
              <th>Phone</th>
              <th>
                <button
                  className="sort-button"
                  onClick={() => handleSort('company')}
                >
                  Company {getSortIcon('company')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedAndFilteredUsers.length > 0 ? (
              sortedAndFilteredUsers.map((user) => (
                <tr key={user.id} className="user-row">
                  <td>
                    <Link to={`/user/${user.id}`} className="user-link">
                      {user.name}
                    </Link>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.company.name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="no-results">
                  No users found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;