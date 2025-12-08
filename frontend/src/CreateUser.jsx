// Lianlian Shen c0945951
// Create User page - Form to add a new user to the system

import React from 'react'
import { useNavigate } from 'react-router-dom'
import UserForm from './UserForm'
import axios from "axios"
import { Pane, Heading, Button } from 'evergreen-ui'
import 'bootstrap/dist/css/bootstrap.min.css'

function CreateUser() {
    const navigate = useNavigate()

    // Handle form submission - Post new user data to server
    async function handleSubmit(_data) {
        try {
            // Send POST request to create new user
            await axios.post('http://localhost:3001/createUser', _data);
            alert('User created successfully!')
            // Navigate back to users list after successful creation
            navigate('/users');
        } catch (error) {
            console.error('Failed to create user:', error);
            if (error.response && error.response.data) {
                alert(`Failed to create user: ${error.response.data.message || 'Please check the form and try again.'}`);
            } else {
                alert('Failed to create user. Please check the form and try again.');
            }
        }
    }

    return (
        <div className='container my-4'>
            <div className="row justify-content-center">
                <div className="col-md-10">
                    {/* Card container for the form */}
                    <div className="card shadow-lg border-0">
                        {/* Card header with title */}
                        <div className="card-header bg-primary text-white">
                            <Heading size={600} color="white" marginBottom={0}>
                                Create New User
                            </Heading>
                        </div>
                        
                        {/* Form body */}
                        <div className="card-body p-4">
                            <UserForm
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
        </div>
    )
}

export default CreateUser