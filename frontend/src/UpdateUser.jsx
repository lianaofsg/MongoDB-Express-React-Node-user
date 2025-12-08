// Lianlian Shen c0945951
// Update User page - Form to edit existing user information
// Allows updating user details and deleting user

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserForm from './UserForm';
import axios from "axios"
import { Button, Pane, Heading, Alert, Dialog } from 'evergreen-ui'
import 'bootstrap/dist/css/bootstrap.min.css'

function UpdateUser() {
  // State management
  const [initialUser, setInitialUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // Get user ID from URL parameters
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch user data on component mount
  useEffect(() => {
    setLoading(true)
    setError(null)
    
    axios.get('http://localhost:3001/getUser/' + id)
      .then(result => {
        setInitialUser(result.data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching user:', err)
        setError('Failed to load user data. Please try again.')
        setLoading(false)
      })
  }, [id])

  // Handle form submission - Update user data
  async function handleSubmit(_data) {
    try {
      // Send PUT request to update user
      await axios.put('http://localhost:3001/updateUser/' + id, _data);
      alert('User updated successfully!')
      // Navigate back to users list
      navigate('/users');
    } catch (error) {
      console.error('Failed to update user:', error);
      alert('Failed to update user. Please check the form and try again.');
    }
  }

  // Show delete confirmation dialog
  const handleDeleteClick = () => {
    setIsDeleteDialogOpen(true)
  }

  // Confirm and execute user deletion
  const confirmDelete = async () => {
    try {
      await axios.delete('http://localhost:3001/deleteUser/' + id)
      alert('User deleted successfully!')
      setIsDeleteDialogOpen(false)
      // Navigate back to users list
      navigate('/users')
    } catch (error) {
      console.error('Failed to delete user:', error)
      alert('Failed to delete user. Please try again.')
      setIsDeleteDialogOpen(false)
    }
  }

  // Loading state - show spinner
  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading user data...</p>
      </div>
    )
  }

  // Error state - show error alert
  if (error) {
    return (
      <div className="container my-5">
        <Alert intent="danger" title="Error">
          {error}
        </Alert>
        <Button 
          marginTop={15} 
          onClick={() => navigate('/users')}
          appearance="primary"
        >
          Back to Users List
        </Button>
      </div>
    )
  }

  // Main page content - User edit form
  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-md-10">
          {/* Card container for the form */}
          <div className="card shadow-lg border-0">
            {/* Card header with title and delete button */}
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <Heading size={600} color="white" marginBottom={0}>
                <i className="bi bi-pencil-square me-2"></i>
                Edit User
              </Heading>
              {/* Delete button in header */}
              <Button
                intent="danger"
                appearance="primary"
                onClick={handleDeleteClick}
                iconBefore="trash"
              >
                Delete User
              </Button>
            </div>
            
            {/* Edit form body */}
            <div className="card-body p-4">
              <UserForm
                initialUser={initialUser}
                onSubmit={handleSubmit}
              />
            </div>
          </div>

          {/* Back button */}
          <div className="mt-3 text-center">
            <Button
              appearance="minimal"
              onClick={() => navigate('/users')}
              iconBefore="arrow-left"
            >
              Back to Users List
            </Button>
          </div>
        </div>
      </div>

      {/* Delete confirmation dialog */}
      <Dialog
        isShown={isDeleteDialogOpen}
        title="Delete User"
        intent="danger"
        onCloseComplete={() => setIsDeleteDialogOpen(false)}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
      >
        <Pane padding={20}>
          <p>
            Are you sure you want to delete this user?
          </p>
        </Pane>
      </Dialog>
    </div>
  );
}

export default UpdateUser;
