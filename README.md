# Needful Things

## About the Project

Needful Things is a community-driven platform that allows people to donate electronics to individuals who may need them.

Our goal is to make technology more accessible, reduce electronic waste, and give back to the community.

This project is currently in development, and the README will be updated as new features are implemented.

## Tech Stack

- HTML
- CSS
- JavaScript
- EJS
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- bcrypt
- Cloudinary
- Multer
- Git and GitHub
- Railway

## Getting Started

### Prerequisites

- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Resilient-Labs/needful-things.git
```

Navigate into the project folder:

```bash
cd needful-things
```

Switch to the development branch:

```bash
git checkout dev
```

### 2. Install Dependencies

```bash
npm ci
```

This installs the project dependencies using the existing
`package-lock.json` file without modifying it.

### 3. Set Up Environment Variables

Contact the DevOps team to receive the development
environment values through the shared Bitwarden link.

Create a `.env` file inside the `config` folder and
add the values provided by DevOps.

```env
PORT=2121
DB_STRING_DEV=your_dev_database_connection_string
SESSION_SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

Use the shared development credentials provided by the
DevOps team. Personal MongoDB and Cloudinary accounts
are not required.

Do not commit your `.env` file or share private
credentials on GitHub.

### 4. Run the Application

```bash
npm start
```

### 5. Open the Application

Once the server is running, open your browser and go to:

http://localhost:2121

If a different port is configured, use that port instead.

## Project Structure

- `config/` - Database and application configuration
- `controllers/` - Application logic
- `middleware/` - Authentication and file uploads
- `models/` - Database schemas
- `public/` - CSS and static files
- `routes/` - Application routes
- `views/` - EJS templates
- `server.js` - Main server file

## Contributing

Before making changes, pull the latest version of
the development branch.

```bash
git checkout dev
git pull origin dev
```

Create a new branch for your assigned task.

### Branch Naming Conventions

- `feature/fe-feature-name` - Frontend features
- `feature/be-feature-name` - Backend features
- `fix/issue-name` - Bug fixes

For example:

```bash
git checkout -b feature/fe-user-profile
```

Once your changes are complete, review, commit, and
push your branch to GitHub.

All pull requests go into the `dev` branch and must
be reviewed and approved before merging.

Do not push directly to `dev`.

For additional instructions on branching, commits,
and pull requests, refer to the team's
[Git Workflow Guide](https://notes.granola.ai/d/a3ea6353-c6a9-4008-b0b7-35dc9dfe4b3b).

## Deployment

The application will be hosted on Railway.

The live application link will be added once available.

Deployment information will be updated as the project
continues through development.

## Testing and Bug Reports

Testing will be conducted throughout development.

Any bugs found will be documented and shared with the
appropriate team. Once fixes are implemented, testing
will be conducted again to verify that the issues
have been resolved.

## Contributors

Resilient Labs Software Engineering Cohort

## License

MIT License