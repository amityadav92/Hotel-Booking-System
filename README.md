StayEase -- Hotel Booking System
Live Demo: https://hotel-booking-system-eight-umber.vercel.app/

StayEase is a full-stack hotel booking web application built with React,
Node.js, Express.js, and MongoDB. Users can explore hotels, view hotel
details, select rooms, create bookings, complete a dummy payment flow,
and manage their bookings.
Features
- User registration and login
- Browse hotel listings
- Search hotels
- View all hotels
- View hotel details
- Select available rooms
- Create hotel bookings
- Dummy payment integration
- Payment success and failure handling
- View personal bookings
- Cancel bookings
- View payment receipts
- Download payment receipts as PDF
- Contact section
- Responsive layout for desktop, tablet, and mobile
Tech Stack
Frontend
- React
- React Router
- JavaScript
- HTML and CSS
Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT) authentication
Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB
Live Application
Open the deployed application:

https://hotel-booking-system-eight-umber.vercel.app/
Project Structure
The project is organized into separate frontend and backend
applications. A typical structure is:
StayEase/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── ...
│   └── package.json
│
└── backend/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── server.js
    └── package.json
Folder names may differ depending on the local project setup.
Run the Project Locally
1. Clone the repository
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <YOUR_PROJECT_FOLDER>
2. Set up the backend
Open a terminal in the backend folder:
cd backend
npm install
Create a .env file in the backend folder:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
Add any other environment variables required by your backend
configuration. Do not commit your .env file or publish secret keys.

Start the backend:
npm run dev
The backend should be available at:
http://localhost:5000
3. Set up the frontend
Open another terminal in the frontend folder:
cd frontend
npm install
npm run dev
Open the local URL shown by the frontend development server in your
browser.
If your frontend and backend folders are arranged differently, run
these commands from the folders containing their respective
package.json files.

Backend API
The deployed backend base URL is:
https://stayease-backend-0epo.onrender.com
Main API route groups used by the application include:

  Route group       Purpose
  /api/auth       User registration and login
/api/hotels     Hotel data
/api/rooms      Room data and filtering
/api/bookings   Booking creation and management
/api/payments   Dummy payment and receipt operations
Payment Information
StayEase currently uses a dummy payment integration for
demonstration and project testing. It does not process real card, UPI,
or bank payments.
Deployment
- Deploy the React frontend on Vercel.
- Deploy the Node.js/Express backend on Render.
- Configure the backend environment variables in Render.
- Configure the frontend to call the deployed backend API.
- Configure CORS on the backend to allow requests from the deployed
  frontend domain.
Security Notes
- Keep database connection strings and JWT secrets private.
- Store environment variables in the hosting provider's environment
  settings.
- Never upload .env files or credentials to GitHub.
- Use HTTPS for deployed application requests.
Future Improvements
- Real payment gateway integration
- User profile management
- Hotel reviews and ratings
- Advanced hotel and room filters
- Admin dashboard and management tools
Author
Developed as a full-stack hotel booking system project.
License
This project is intended for learning and demonstration purposes. Add a
license file if you plan to distribute it under a specific open-source
license.