import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserForm from './UserForm';
import axios from "axios"

function UpdateUser() {

  const [initialUser, setInitialUser] = useState([]);

  // Extract user ID from URL parameters
  const { id } = useParams();

  // Navigation hook for programmatic routing
  const navigate = useNavigate();

  // Handle submit event
  async function handleSubmit(_data) {
    try {
      await axios.put('http://localhost:3001/updateUser/' + id, _data);
      // Show homepage
      navigate('/');
    } catch (error) {
      // Error message
      console.error('Failed to update user:', error);
      alert('Failed to update user. Please check the form.');
    }
  }

  // fetch getUser API and set Value to setInitialUser
  useEffect(() => {
    axios.get('http://localhost:3001/getUser/' + id)
      .then(result => setInitialUser(result.data))
      .catch((err => console.log(err)))
  }, [])

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header text-dark">
              <h2 className="mb-0">
                Edit User
              </h2>
            </div>
            <div className="card-body">
              {/* Make UserForm a reusable component so both the Update page can use it. */}
              <UserForm
                initialUser={initialUser}
                onSubmit={handleSubmit}
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default UpdateUser;
