// Lianlian Shen c0945951

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, TextInputField, Pane, Heading, Card } from 'evergreen-ui'
import 'bootstrap/dist/css/bootstrap.min.css'

function Login() {
    const navigate = useNavigate()
    // State management for form inputs
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault()
        
        // Validate credentials against hardcoded values
        if (username === 'admin' && password === 'admin123') {
            // Store authentication status in localStorage
            localStorage.setItem('isAuthenticated', 'true')
            localStorage.setItem('username', username)
            setError('')
            // Redirect to users page after successful login
            navigate('/users')
        } else {
            // Show error message on failed login
            setError('Invalid username or password. Please try again.')
            setPassword('')
        }
    }

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
            <div className="row w-100">
                <div className="col-md-6 col-lg-4 mx-auto">
                    {/* Login card with shadow effect */}
                    <Card 
                        elevation={2} 
                        padding={40}
                        background="white"
                        className="shadow-lg rounded"
                    >
                        {/* Login title */}
                        <Pane marginBottom={30} textAlign="center">
                            <Heading size={700} color="#234361">
                                Login
                            </Heading>
                        </Pane>

                        {/* Error message display */}
                        {error && (
                            <Pane
                                marginBottom={20}
                                padding={12}
                                background="#FED7CC"
                                borderRadius={4}
                                border="1px solid #F56565"
                            >
                                <p className="text-danger mb-0">{error}</p>
                            </Pane>
                        )}

                        {/* Login form */}
                        <form onSubmit={handleSubmit}>
                            {/* Username input field */}
                            <TextInputField
                                label="Username"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                marginBottom={20}
                                width="100%"
                            />

                            {/* Password input field */}
                            <TextInputField
                                label="Password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                marginBottom={30}
                                width="100%"
                            />

                            {/* Submit button */}
                            <Button
                                type="submit"
                                appearance="primary"
                                intent="success"
                                size="large"
                                width="100%"
                                height={45}
                            >
                                Sign In
                            </Button>
                        </form>

                        {/* Display default credentials hint */}
                        <Pane marginTop={20} textAlign="center">
                            <p className="text-muted small mb-0">
                                username: <strong>admin</strong>, password: <strong>admin123</strong>
                            </p>
                        </Pane>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default Login

