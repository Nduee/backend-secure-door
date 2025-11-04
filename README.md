# Secure Door Backend System

A production-ready backend system for secure door access control with facial recognition, built using Express.js, PostgreSQL, and Socket.io.

## Features

- 🔐 Secure authentication with JWT and Google OAuth
- 👤 User management with role-based access control
- 🚪 Real-time door status monitoring and control
- 📹 Camera integration with video recording capabilities
- 📱 Push notifications for important events
- 📊 Access logs and analytics
- 📄 API documentation with Swagger UI
- 🔒 Production-ready security features

## Prerequisites

- Node.js >= 16
- PostgreSQL >= 13
- npm >= 8

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/backend-secure-door-2.git
cd backend-secure-door-2
```

2. Install dependencies:

```bash
npm install
```

3. Copy the environment file and configure your variables:

```bash
cp .env.example .env
```

4. Create the database:

```bash
createdb secure_door_dev
```

5. Run migrations:

```bash
npm run migrate
```

6. (Optional) Seed initial data:

```bash
npm run seed
```

## Development

Start the development server:

```bash
npm run dev
```

The server will start on http://localhost:3000 by default.

## Testing

Run the test suite:

```bash
npm test
```

## API Documentation

Once the server is running, visit http://localhost:3000/api-docs to view the Swagger documentation.

## Project Structure

```
.
├── src/
│   ├── config/         # Configuration files
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── models/         # Sequelize models
│   ├── routes/         # Express routes
│   ├── utils/          # Utility functions
│   ├── app.js         # Express app setup
│   └── index.js       # App entry point
├── migrations/         # Database migrations
├── seeders/           # Database seeders
├── tests/             # Test files
├── uploads/           # File uploads directory
└── package.json
```

## Environment Variables

Key environment variables:

- `NODE_ENV`: Environment (development/test/production)
- `PORT`: Server port
- `DB_*`: Database configuration
- `JWT_*`: JWT configuration
- `GOOGLE_*`: Google OAuth configuration

See `.env.example` for all required variables.

## API Routes

### Authentication

- `POST /api/auth/google`: Google OAuth authentication
- `POST /api/auth/refresh`: Refresh JWT token
- `POST /api/auth/logout`: Logout user

### Door Control

- `GET /api/door/status`: Get door status
- `POST /api/door/control`: Control door
- `PUT /api/door/settings`: Update door settings

### Users

- `GET /api/users`: List users
- `POST /api/users`: Create user
- `GET /api/users/:id`: Get user
- `PUT /api/users/:id`: Update user
- `DELETE /api/users/:id`: Delete user
- `POST /api/users/:id/face-register`: Register face

### Camera

- `GET /api/camera/stream`: Get live stream
- `POST /api/camera/capture`: Capture image/video
- `GET /api/camera/recordings`: List recordings
- `DELETE /api/camera/recordings/:id`: Delete recording

### History & Analytics

- `GET /api/history/access`: Get access logs
- `GET /api/analytics/usage`: Get usage analytics

### Notifications

- `GET /api/notifications`: List notifications
- `PUT /api/notifications/:id/read`: Mark as read
- `DELETE /api/notifications/:id`: Delete notification

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
