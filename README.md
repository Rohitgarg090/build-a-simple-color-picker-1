# Simple Color Picker App

## Project Summary
## Features
- Interactive color palette
- Display of selected color in Hex and RGB formats
- (Optional) Save/manage favorite colors
- Responsive design

## Tech Stack
- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: Supabase

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Supabase account

### 1. Clone the Repository
git clone <repository-url>
cd simple-color-picker

### 2. Environment Variables
Create a `.env` file in the root directory and populate it based on `.env.example`.

### 3. Frontend Setup
Navigate to the `frontend` directory, install dependencies, and start the development server.
cd frontend
npm install
npm run dev
The frontend application will be accessible at `http://localhost:3000` (or similar).

### 4. Backend Setup
Navigate to the `backend` directory, install dependencies, and start the server.
cd backend
npm install
npm start # Or npm run dev if using nodemon
The backend API will typically run on `http://localhost:5000` (or similar).

### 5. Supabase Setup
- Create a new project in Supabase.
- Set up your database schema (e.g., a `colors` table with `id`, `hex_code`, `rgb_code`, `user_id` columns).
- Obtain your Supabase Project URL and `anon` public key, and add them to your `.env` file.

## Usage
