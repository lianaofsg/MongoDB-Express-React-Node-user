// Lianlian Shen c0945951

import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from "axios"

function Users() {
    const [users, setUsers] = useState([]);
    
    // Fetch uses data
    useEffect(() => {
        axios.get('http://localhost:3001')
        .then(result => setUsers(result.data))
        .catch((err => console.log(err)))
    }, [])

    // Hadle delete event
    const handleDelete = (id) => {
        axios.delete('http://localhost:3001/deleteUser/' +id)
        .then(result => {
            console.log(result)
            // Reload current page
            window.location.reload()
        })
        .catch((err => console.log(err)))

    }

    return (
        <div className='container my-4'>
            <div className="d-flex justify-content-between mb-3">
                <h1>Users</h1>
                <Link className="btn btn-light align-self-center" to="/create">
                    Add New User
                </Link>
            </div>
            {/* table detail */}
            <div className="table-responsive">
                <table className="table table-striped table-hover">
                    <thead >
                        <tr>
                            <th>FName</th>
                            <th>LName</th>
                            <th>DOB</th>
                            <th>address1</th>
                            <th>address2</th>
                            <th>City</th>
                            <th>PostalCode</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Notes</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user._id}>
                                <td>{user.firstName}</td>
                                <td>{user.lastName}</td>
                                <td>{user.dob ? user.dob.split('T')[0] : ''}</td>
                                <td>{user.address1}</td>
                                <td>{user.address2}</td>
                                <td>{user.city}</td>
                                <td>{user.postalCode}</td>
                                <td>{user.country}</td>
                                <td>{user.email}</td>
                                <td>{user.notes}</td>
                                <td>
                                    <Link className="btn btn-light btn-sm" to={`/update/${user._id}`}>Edit</Link>
                                    <Link className="btn btn-light btn-sm ms-2" onClick={(e) => handleDelete(user._id)}>Delete</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default Users