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

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- MongoDB
- Cloudinary account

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
npm install
```

### 3. Set Up Environment Variables

Copy the provided `.env.example` file:

```bash
cp config/.env.example config/.env
```

Add your credentials to the `.env` file inside the `config` folder.

```env
PORT=2121
DB_STRING=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

Make sure not to commit your `.env` file to GitHub.

### 4. Run the Application

```bash
npm start
```

To run the application in development mode:

```bash
npm run dev
```

### 5. Open the Application

Once the server is running, open your browser and go to:

http://localhost:2121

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

Before making changes, pull the latest version of the development branch.

```bash
git checkout dev
git pull origin dev
```

Create a new branch for your assigned task.

```bash
git checkout -b your-branch-name
```

Once your changes are complete, commit and push your branch to GitHub and create a pull request for review.

## Deployment

Render

The live application link will be added once available.

## Testing and Bug Reports

Testing will be conducted throughout development. Any bugs found will be documented and shared with the appropriate team.

## Contributors

Resilient Labs Software Engineering Cohort

## License

MIT License