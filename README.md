# Goal Guardian

Goal Guardian is a full-stack application for setting, tracking, and analyzing personal goals. It features a modern React frontend, a Node.js/Express backend, and database integration.

## Features
- Create, edit, and delete goals
- Visualize progress with charts and analytics
- AI-powered chat assistant for goal advice
- Responsive design for mobile and desktop

## Tech Stack
- **Frontend:** React, Vite, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express, TypeScript
- **Database:** (Configured via `DATABASE_URL`)
- **Other:** Drizzle ORM, OpenAI API, Radix UI, React Query

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm
- A database (PostgreSQL, SQLite, etc.) and a valid `DATABASE_URL`

### Installation
1. Clone the repository:
   ```sh
   git clone https://github.com/sathwiktallur17/Goal-guardian.git
   cd Goal-guardian
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Set up your environment variables:
   - Create a `.env` file in the root directory.
   - Add your `DATABASE_URL` and any other required secrets.

### Development
- Start the frontend and backend in development mode:
  ```sh
  npm run dev
  ```
- The frontend will be available at `http://localhost:5173` (default).
- The backend will run on the port specified in your server config.

### Build & Production
1. Build the project:
   ```sh
   npm run build
   ```
2. Start the backend server:
   ```sh
   # On Windows (PowerShell)
   $env:DATABASE_URL="your_database_url"; $env:NODE_ENV="production"; node dist/index.js
   ```

### Database
- Use Drizzle Kit to manage migrations:
  ```sh
  npm run db:push
  ```

## Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License
MIT
