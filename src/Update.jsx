import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const Update = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
  });

  useEffect(() => {
    axios.get(`http://localhost:3000/student/${id}`)
      .then(response => {
        setFormData({
          name: response.data.name,
          username: response.data.username,
          email: response.data.email,
        });
      })
      .catch(error => {
        console.error('Error fetching student data:', error);
        alert('Failed to fetch student details.');
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:3000/student/${id}`, formData)
      .then(response => {
        alert(`${formData.name} updated successfully`);
        navigate(`/read/${id}`);  // Redirect to the read/details page
      })
      .catch(error => {
        console.error('Error updating student:', error);
        alert('Failed to update student.');
      });
  };

  return (
    <div style={{ background: "#000", minHeight: "100vh", color: "#fff", padding: "40px" }}>
      <h1>Update Student</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input 
            type="text" 
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <button type="submit" className="btn btn-warning">Update</button>
      </form>
    </div>
  );
};

export default Update;
