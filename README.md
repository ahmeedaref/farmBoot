# FarmPot - Plant Designer

A full-stack web application for designing and managing garden layouts with drag-and-drop plant placement, similar to FarmBot's Plant Designer.

## Features

- 🎨 **Interactive Canvas**: Drag-and-drop plants on a grid-based canvas
- 🔍 **Zoom & Pan**: Navigate large designs with smooth zoom and pan controls
- 📐 **Grid System**: Configurable grid spacing with snap-to-grid functionality
- 🌱 **Plant Palette**: Pre-defined plant types with visual icons
- ✏️ **Properties Panel**: Edit plant properties (position, rotation, spacing) in real-time
- 💾 **Save/Load**: Persist designs to MongoDB database
- 🔐 **Authentication**: User registration and JWT-based authentication
- ↩️ **Undo/Redo**: History management for design changes
- 📊 **Coordinates Display**: Show X/Y coordinates for precise placement

## Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Swagger** - API documentation
- **TypeScript** - Type safety

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Redux Toolkit** - State management
- **Konva.js** - 2D canvas library
- **React Router** - Routing
- **TypeScript** - Type safety

## Project Structure

```
farmpot/
├── backend/
│   ├── src/
│   │   ├── auth/          # Authentication module
│   │   ├── users/         # User management
│   │   ├── designs/       # Design CRUD operations
│   │   ├── plants/        # Plant CRUD operations
│   │   └── main.ts        # Application entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── store/        # Redux store and slices
│   │   ├── services/     # API services
│   │   └── App.tsx       # Main app component
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (v5 or higher)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd farmpot
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/farmpot
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On macOS/Linux
mongod

# On Windows, start MongoDB service or run:
mongod
```

## Running the Application

### Start Backend

```bash
cd backend
npm run start:dev
```

The backend will run on `http://localhost:3000`
Swagger documentation: `http://localhost:3000/api`

### Start Frontend

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Designs
- `GET /designs` - Get all designs for current user
- `POST /designs` - Create a new design
- `GET /designs/:id` - Get a design by ID
- `PATCH /designs/:id` - Update a design
- `DELETE /designs/:id` - Delete a design

### Plants
- `POST /designs/:id/plants` - Create a plant in a design
- `GET /designs/:id/plants` - Get all plants in a design
- `PATCH /plants/:id` - Update a plant
- `DELETE /plants/:id` - Delete a plant

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Create Design**: Click "New" to create a new garden design
3. **Add Plants**: Drag plants from the palette to the canvas
4. **Edit Plants**: Click on a plant to select it and edit properties in the right panel
5. **Move Plants**: Drag plants on the canvas to reposition them
6. **Save**: Designs are automatically saved to the database
7. **Load**: Select a design from the left sidebar to load it

## Canvas Controls

- **Zoom**: Use mouse wheel or zoom buttons
- **Pan**: Middle mouse button or Ctrl + Left mouse drag
- **Snap to Grid**: Toggle grid snapping
- **Grid Spacing**: Adjust grid spacing (10-500mm)
- **Undo/Redo**: Navigate through design history

## Database Schemas

### User
```typescript
{
  _id: ObjectId
  name: string
  email: string (unique)
  password: string (hashed)
  createdAt: Date
}
```

### Design
```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  name: string
  width: number (default: 1000)
  height: number (default: 1000)
  createdAt: Date
  updatedAt: Date
}
```

### Plant
```typescript
{
  _id: ObjectId
  designId: ObjectId (ref: Design)
  type: string
  name: string
  x: number
  y: number
  rotation: number (default: 0)
  spacing: number (default: 100)
  metadata: object
  createdAt: Date
  updatedAt: Date
}
```

## Development

### Backend Development

```bash
cd backend
npm run start:dev    # Watch mode
npm run build        # Build for production
npm run start:prod  # Run production build
```

### Frontend Development

```bash
cd frontend
npm run dev          # Development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRES_IN` - JWT expiration time (default: 7d)

## Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Protected routes using guards
- Input validation using class-validator
- CORS enabled for frontend

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

