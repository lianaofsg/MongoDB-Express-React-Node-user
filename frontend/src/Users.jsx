// Lianlian Shen c0945951

import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
import { AgGridReact } from 'ag-grid-react'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { Button, Pane, Heading, Alert } from 'evergreen-ui'
import 'bootstrap/dist/css/bootstrap.min.css'

// Register all AG-Grid community modules for data grid functionality
ModuleRegistry.registerModules([AllCommunityModule])

function Users() {
    // State management
    const [users, setUsers] = useState([]) // Array of all users
    const [loading, setLoading] = useState(true) // Loading state
    const [error, setError] = useState(null) // Error message
    const navigate = useNavigate()

    // Fetch all users on component mount
    useEffect(() => {
        setLoading(true)
        setError(null)
        
        axios.get('http://localhost:3001')
            .then(result => {
                // Ensure users data is an array
                const usersData = Array.isArray(result.data) ? result.data : []
                setUsers(usersData)
                setLoading(false)
            })
            .catch(err => {
                console.error('Error fetching users:', err)
                setError('Failed to load users. Please try again later.')
                setLoading(false)
            })
    }, [])

    // Handle user deletion with confirmation
    const handleDelete = useCallback((id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            axios.delete('http://localhost:3001/deleteUser/' + id)
                .then(result => {
                    // Remove deleted user from state
                    setUsers(prevUsers => prevUsers.filter(user => user._id !== id))
                })
                .catch(err => {
                    console.error('Error deleting user:', err)
                    alert('Failed to delete user. Please try again.')
                })
        }
    }, [])

    // Format date of birth to readable format
    const dateFormatter = (params) => {
        if (!params.value) return ''
        const date = new Date(params.value)
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        })
    }

    // Render Edit and Delete buttons for each row
    const ActionsCellRenderer = useCallback((params) => {
        if (!params.data || !params.data._id) {
            return <div></div>
        }
        
        return (
            <div className="d-flex gap-2">
                {/* Edit button - links to update page */}
                <Link 
                    className="btn btn-sm btn-primary" 
                    to={`/update/${params.data._id}`}
                >
                    <i className="bi bi-pencil me-1"></i>Edit
                </Link>
                {/* Delete button */}
                <button 
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(params.data._id)}
                >
                    <i className="bi bi-trash me-1"></i>Delete
                </button>
            </div>
        )
    }, [handleDelete])

    // Define data grid columns
    const columnDefs = useMemo(() => {
        return [
        { 
            field: 'firstName', 
            headerName: 'First Name', 
            sortable: true, 
            filter: true,
            width: 120
        },
        { 
            field: 'lastName', 
            headerName: 'Last Name', 
            sortable: true, 
            filter: true,
            width: 120
        },
        { 
            field: 'dob', 
            headerName: 'Date of Birth', 
            sortable: true, 
            filter: true,
            valueFormatter: dateFormatter,
            width: 150
        },
        { 
            field: 'email', 
            headerName: 'Email', 
            sortable: true, 
            filter: true,
            width: 200
        },
        { 
            field: 'phoneNumber', 
            headerName: 'Phone Number', 
            sortable: true, 
            filter: true,
            width: 150
        },
        { 
            field: 'address1', 
            headerName: 'Address 1', 
            sortable: true, 
            filter: true,
            width: 200
        },
        { 
            field: 'address2', 
            headerName: 'Address 2', 
            sortable: true, 
            filter: true,
            width: 200
        },
        { 
            field: 'city', 
            headerName: 'City', 
            sortable: true, 
            filter: true,
            width: 120
        },
        { 
            field: 'postalCode', 
            headerName: 'Postal Code', 
            sortable: true, 
            filter: true,
            width: 120
        },
        { 
            field: 'country', 
            headerName: 'Country', 
            sortable: true, 
            filter: true,
            width: 120
        },
        { 
            field: 'notes', 
            headerName: 'Notes', 
            sortable: true, 
            filter: true,
            width: 200,
            // Truncate long notes with ellipsis
            cellRenderer: (params) => {
                const notes = params.value || ''
                return notes.length > 50 ? notes.substring(0, 50) + '...' : notes
            }
        },
        { 
            headerName: 'Actions', 
            cellRenderer: ActionsCellRenderer,
            sortable: false,
            filter: false,
            width: 180,
            pinned: 'right' // Keep action column visible when scrolling
        }
        ]
    }, [ActionsCellRenderer])

    // Default column settings for all columns
    const defaultColDef = useMemo(() => ({
        resizable: true,
        sortable: true,
        filter: true
    }), [])

    // Loading state - show spinner
    if (loading) {
        return (
            <div className="container my-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading users...</p>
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
            </div>
        )
    }

    // Main page content - Users list with data grid
    return (
        <div className='container my-4'>
            {/* Header with title and add button */}
            <Pane 
                display="flex" 
                justifyContent="space-between" 
                alignItems="center" 
                marginBottom={20}
                padding={20}
                background="tint2"
                borderRadius={8}
            >
                <Heading size={700}>User Management</Heading>
                {/* Button to add new user */}
                <Link className="btn btn-primary btn-lg" to="/create">
                    Add New User
                </Link>
            </Pane>

            {/* User count display */}
            <Pane marginBottom={15}>
                <p className="text-muted">
                    <i className="bi bi-info-circle me-2"></i>
                    Total Users: <strong>{users.length}</strong>
                </p>
            </Pane>

            {/* Data grid or empty state */}
            {users.length > 0 ? (
                <div 
                    className="ag-theme-alpine" 
                    style={{ 
                        height: '600px', 
                        width: '100%',
                        marginBottom: '20px'
                    }}
                >
                    <AgGridReact
                        key={`grid-${users.length}`}
                        theme="legacy"
                        rowData={users}
                        columnDefs={columnDefs}
                        defaultColDef={defaultColDef}
                        pagination={true}
                        paginationPageSize={10}
                        getRowId={(params) => params.data?._id || params.node.id}
                        onGridReady={(params) => {
                            setTimeout(() => {
                                params.api.sizeColumnsToFit()
                            }, 100)
                        }}
                        onFirstDataRendered={(params) => {
                            params.api.sizeColumnsToFit()
                        }}
                    />
                </div>
            ) : (
                // Empty state message
                <div className="alert alert-info">
                    <i className="bi bi-info-circle me-2"></i>
                    No users found. <Link to="/create">Create a new user</Link> to get started.
                </div>
            )}

        </div>
    )
}

export default Users