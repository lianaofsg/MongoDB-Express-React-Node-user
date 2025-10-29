import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import UserForm from './UserForm'
import axios from "axios"

function CreateUser() {
    // Navigation
    const navigate = useNavigate()

    // Handle submit event
    async function handleSubmit(_data) {
        try {
            await axios.post('http://localhost:3001/createUser', _data);

            // Show homepage
            navigate('/');
        } catch (error) {
            // Error message
            console.error('Failed to create user:', error);
            alert('Failed to create user. Please check the form.');
        }
    }

    return (
        <div className='container my-4'>
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div >
                        <h2 className="mb-0">
                            Create New User
                        </h2>
                        {/* Make UserForm a reusable component so both the Create page can use it. */}
                        <div className="card-body">
                            <UserForm
                                onSubmit={handleSubmit}
                            />
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateUser