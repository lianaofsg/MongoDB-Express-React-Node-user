# User Manual

**Author:** Lianlian Shen  
**CNumber:** c0945951  
### Step 1: Install Backend Dependencies:

```bash
cd server
npm install
```

### Step 2: Install Frontend Dependencies:

```bash
cd ../frontend
npm install
```

## Getting Started

### Step 1: Seed the Database:

```bash
cd server
npm run seed
```

This will fetch data from JSONPlaceholder API and create 10 sample users.

### Step 2: Start the Backend Server:

```bash
cd server
npm start
```

The server will start on `http://localhost:3001`. 

### Step 3: Start the Frontend:

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173`.


### Main Pages
- **Login Page** (`/login`) - Login.jsx
- **Add Data Page** (`/create`) - CreateUser.jsx
- **Update Data Page** (`/update/:id`) - UpdateUser.jsx
- **Display Data Page** (`/users`) - Users.jsx
