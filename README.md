
# Needful Things

**Good tech. Great neighbors.**

[Live Application](https://needful-things-production.up.railway.app/) | [GitHub Repository](https://github.com/Resilient-Labs/needful-things)

## About the Project

Needful Things is a community-driven platform that connects people who have electronics to give away with individuals who need them.

Our mission is to make technology more accessible, reduce electronic waste, and strengthen local communities by giving used electronics a second life.

The platform allows neighbors to donate and request electronics for free, without selling or trading.

## How It Works

1. Create an account or log in.
2. Post electronics to give away or request items you need.
3. Browse available listings or explore the interactive map.
4. Coordinate with other users through listing comments.
5. Arrange an exchange at a designated public meetup location.

## Application Screenshots

### Landing Page

<img width="2880" height="1564" alt="image" src="https://github.com/user-attachments/assets/88c9b698-72a2-4195-9557-a84eafcb50b6" />


### Browse Listings

![Browse Listings](docs/screenshots/browse.webp)

### Interactive Map

![Interactive Map](docs/screenshots/map.webp)

### Listing Details and Comments

![Listing Details and Comments](docs/screenshots/listing-details.webp)

## Features

- User registration, login, and logout
- Session-based authentication
- Create donation and request listings
- Browse electronics listings
- Search listings by title
- Filter by post type, category, and condition
- Interactive Google Maps integration
- Neighborhood-based map search
- Designated public meetup locations
- Listing descriptions and item details
- Image uploads through Cloudinary
- Comments and replies on listings
- User profile management
- View personal listings and their neighborhoods
- Mark listings as available or pending
- Delete personal listings
- Responsive desktop and mobile layouts
- Form validation and feedback messages
- Custom error pages and empty states

## Tech Stack

### Frontend

- HTML
- CSS
- JavaScript
- EJS
- Bootstrap
- Google Maps JavaScript API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- bcrypt
- Multer
- Cloudinary

### DevOps

- Git
- GitHub
- GitHub Actions
- Railway
- Bitwarden

## Getting Started

### Prerequisites

- Node.js (version 20 recommended, matching CI)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Resilient-Labs/needful-things.git
cd needful-things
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

Create a `.env` file inside the `config` directory.

```env
PORT=2121
NODE_ENV=development
DB_STRING_DEV=your_dev_database_connection_string
SESSION_SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
GOOGLE_MAPS_KEY=your_google_maps_api_key
```

Use the shared development credentials provided by the
DevOps team. Personal MongoDB and Cloudinary accounts
are not required.

A Google Maps API key is required for the interactive map.

Never commit your `.env` file or share private
credentials on GitHub.

### 4. Run the Application

For development with automatic server restarts:

```bash
npm run dev
```

To start the application normally:

```bash
npm start
```

### 5. Open the Application

Visit:

http://localhost:2121

If a different port is configured, use that port instead.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm ci` | Install project dependencies |
| `npm start` | Start the application |
| `npm run dev` | Start the development server with Nodemon |
| `npm run seed` | Populate the development database with sample data |
| `npm run seed:images` | Upload sample listing images to Cloudinary |

## Demo and Seed Data

The project includes a seed script that populates the
development database with sample data for testing.

Sample data includes:

- 4 test users
- 30 donation listings
- 20 request listings
- Sample comments and replies
- Listing images
- Community meetup locations

To populate the development database:

```bash
npm run seed
```

**Warning:** Running the seed script deletes existing
users, listings, and comments in the connected database
before inserting sample data.

Only run this command on an approved development database.
Coordinate with DevOps before resetting shared data.

Never run the seed script against production.

Contact DevOps for development test account information.

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Landing page |
| `/signup` | Create an account |
| `/login` | Log in |
| `/logout` | Log out |
| `/listings` | Browse and filter listings |
| `/listings/new` | Create a new listing |
| `/listings/:id` | View listing details and comments |
| `/profile` | Manage profile and personal listings |
| `/map` | Explore the interactive map |
| `/api/mapPin` | Retrieve map listing data |
| `/health` | Application health check |

## Project Structure

```text
needful-things/
├── .github/
│   └── workflows/
├── config/
├── controllers/
├── docs/
│   └── screenshots/
├── helpers/
├── middleware/
├── models/
├── public/
│   ├── css/
│   ├── imgs/
│   └── js/
├── routes/
├── scripts/
├── views/
│   └── partials/
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

- `config/` - Database, authentication, and meetup configuration
- `controllers/` - Application logic
- `docs/` - DevOps documentation and screenshots
- `helpers/` - Shared filtering functionality
- `middleware/` - Authentication and image uploads
- `models/` - MongoDB database schemas
- `public/` - CSS, JavaScript, and static images
- `routes/` - Application routes
- `scripts/` - Demo data and image upload scripts
- `views/` - EJS templates and reusable partials
- `server.js` - Main application entry point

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
- `docs/document-name` - Documentation updates

For example:

```bash
git checkout -b feature/fe-user-profile
```

Once your changes are complete, review, commit, and
push your branch to GitHub.

All feature, bug fix, and documentation pull requests
should target the `dev` branch.

Pull requests must be reviewed and approved before merging.

Do not push directly to `dev`, `uat`, or `main`.

For additional instructions, refer to the team's
[Git Workflow Guide](https://notes.granola.ai/d/a3ea6353-c6a9-4008-b0b7-35dc9dfe4b3b).

## Deployment

Needful Things is hosted on Railway.

**Live Application:**

https://needful-things-production.up.railway.app/

The project follows a three-stage deployment workflow.

| Environment | Branch | Purpose |
| --- | --- | --- |
| Development | `dev` | Development and integration |
| User Acceptance Testing | `uat` | QA and release verification |
| Production | `main` | Public-facing release |

### Deployment Workflow

```text
Feature Branch → Dev → UAT → Production
```

1. Developers submit pull requests into `dev`.
2. Changes undergo code review and CI checks.
3. Approved changes are promoted from `dev` into `uat`.
4. QA performs regression and acceptance testing.
5. Approved releases are promoted from `uat` into `main`.
6. DevOps verifies the production deployment on Railway.

Each environment should use a separate database and
environment-specific credentials.

## Continuous Integration

The project uses GitHub Actions to run automated checks
on pull requests targeting `dev`, `uat`, and `main`.

CI checks include:

- Dependency installation
- Environment variable verification
- JavaScript syntax validation
- Application startup
- Health endpoint verification

The health endpoint is available at:

```text
/health
```

## Quality Assurance

Testing should be conducted throughout development
on both desktop and mobile devices.

Core functionality to verify includes:

- User registration and authentication
- Session persistence and logout
- Creating donation and request listings
- Image uploads using JPG, JPEG, or PNG files
- Listing descriptions and item details
- Search and filtering
- Map pins and neighborhood search
- Public meetup location information
- Profile updates
- Listing neighborhood information
- Listing status changes and deletion
- Comments and replies
- Empty states and error handling
- Mobile responsiveness

### Bug Reporting

Bugs should be documented through GitHub Issues.

Each bug report should include:

- Environment and branch
- Commit or pull request number
- Browser and device
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots or relevant logs
- Severity or release impact

Once fixes are implemented, QA should retest the
affected functionality before approving the release.

## DevOps Documentation

- [Deployment Steps](docs/DEPLOYSTEPS.md)
- [Deployment Runbook](docs/RUNBOOK.md)
- [UAT Checklist](docs/UATCHECKLIST.md)
- [Production Release Checklist](docs/RELEASE_DAY_CHECKLIST.md)
- [Rollback Plan](docs/ROLLBACK_PLAN.md)
- [Ticket Management](docs/TICKETS.md)

## Contributors

Resilient Labs Software Engineering Cohort

This project was developed collaboratively by the
Frontend, Backend, DevOps, and Project Management teams.

## License

This project is licensed under the [MIT License](LICENSE).
