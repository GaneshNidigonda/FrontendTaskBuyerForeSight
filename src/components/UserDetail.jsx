import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { userService } from '../services/api';
import './UserDetail.css';

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);
        const userData = await userService.getUserById(parseInt(id));
        setUser(userData);
      } catch (err) {
        setError('Failed to fetch user details. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <div className="user-detail">
        <div className="loading">Loading user details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-detail">
        <div className="error">{error}</div>
        <Link to="/" className="back-link">Back to Dashboard</Link>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="user-detail">
        <div className="error">User not found.</div>
        <Link to="/" className="back-link">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="user-detail">
      <div className="user-detail-header">
        <Link to="/" className="back-link">← Back to Dashboard</Link>
        <h1>{user.name}</h1>
        <p className="username">@{user.username}</p>
      </div>

      <div className="user-detail-content">
        <div className="user-card">
          <h2>Contact Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Email:</span>
              <a href={`mailto:${user.email}`} className="value link">
                {user.email}
              </a>
            </div>
            <div className="info-item">
              <span className="label">Phone:</span>
              <a href={`tel:${user.phone}`} className="value link">
                {user.phone}
              </a>
            </div>
            <div className="info-item">
              <span className="label">Website:</span>
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="value link"
              >
                {user.website}
              </a>
            </div>
          </div>
        </div>

        <div className="user-card">
          <h2>Address</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Street:</span>
              <span className="value">{user.address.street}</span>
            </div>
            <div className="info-item">
              <span className="label">Suite:</span>
              <span className="value">{user.address.suite}</span>
            </div>
            <div className="info-item">
              <span className="label">City:</span>
              <span className="value">{user.address.city}</span>
            </div>
            <div className="info-item">
              <span className="label">Zipcode:</span>
              <span className="value">{user.address.zipcode}</span>
            </div>
            <div className="info-item">
              <span className="label">Coordinates:</span>
              <span className="value">
                {user.address.geo.lat}, {user.address.geo.lng}
              </span>
            </div>
          </div>
        </div>

        <div className="user-card">
          <h2>Company</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Name:</span>
              <span className="value">{user.company.name}</span>
            </div>
            <div className="info-item">
              <span className="label">Catchphrase:</span>
              <span className="value">{user.company.catchPhrase}</span>
            </div>
            <div className="info-item">
              <span className="label">Business:</span>
              <span className="value">{user.company.bs}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;