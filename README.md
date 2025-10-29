# Install dependencies:
```bash
npm install
```
# Development

1. Start local MongoDB service: `brew services start mongodb-community@7.0`
2. Start the backend server: `cd server && npm start`
   The server will start on `http://localhost:3001`
3. Start the frontend development server: `cd frontend && npm run dev`
   The frontend will start on `http://localhost:5173`


## API

- `GET /` - Get all users
- `GET /getUser/:id` - Get a specific user by ID
- `POST /createUser` - Create a new user
- `PUT /updateUser/:id` - Update a user by ID
- `DELETE /deleteUser/:id` - Delete a user by ID


## Page
/frontend
`Users.jsx` - Show all users
`CreateUser.jsx` - Create a new user
`UpdateUser.jsx` - Update a current user
`UserForm.jsx` - Reusable component



