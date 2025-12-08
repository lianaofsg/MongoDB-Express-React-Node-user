// Lianlian Shen c0945951
// ProtectedRoute component - Restricts access to authenticated users only
// Redirects unauthenticated users to login page

import React from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {
    // Check if user is authenticated from localStorage
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
    
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }
    
    // Render protected content if authenticated
    return children
}

export default ProtectedRoute

