# Event Registration API

A backend Event Registration API developed using Node.js, Express.js, MongoDB, and Mongoose.

## Features

- Create events
- View available events
- Register users for events
- Check event capacity
- Store registrations in MongoDB
- Retrieve registrations with event details

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript

## Project Structure

models/
- Event.js
- Registration.js

routes/
- eventRoutes.js
- registrationRoutes.js

server.js

## How to Run

1. Install dependencies:

npm install

2. Create a .env file and add your MongoDB connection:

MONGO_URI=your_mongodb_connection

3. Start the server:

npm start

The server runs on:

http://localhost:3000

## API Endpoints

GET /events  
Get all events.

POST /events  
Create a new event.

GET /registrations  
Get all registrations.

POST /registrations  
Register for an event.
## Author

Radhika Kamble

## Author

Radhika Kamble
