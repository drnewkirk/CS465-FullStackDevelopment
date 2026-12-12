
# Travlr Getaways | CS-465 Full Stack Development

## Overview

Travlr Getaways is a full stack web application developed as part of CS-465: Full Stack Development at Southern New Hampshire University (SNHU). The project simulates a travel booking website where customers can browse travel destinations and vacation packages.

The application includes a customer-facing website, a RESTful API, and an Angular-based administrative interface. The project demonstrates how frontend applications, backend services, databases, and authentication systems work together to create a full stack application.

## Features

- Customer-facing travel website using server-side rendering
- Dynamic content using Handlebars templates
- Angular single-page administrative application
- Travel package management
- Ability to add and edit trip information
- RESTful API for frontend and backend communication
- Persistent data storage using MongoDB
- User authentication using Passport.js and JSON Web Tokens (JWT)
- Protected administrative routes
- Reusable frontend components

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend JavaScript runtime |
| Express.js | Web server and REST API |
| Angular | Administrative single-page application |
| MongoDB | NoSQL database |
| Mongoose | Database modeling and interaction |
| Handlebars | Server-side HTML templating |
| JavaScript | Application logic |
| TypeScript | Angular application development |
| HTML/CSS | User interface design and styling |
| Passport.js | User authentication |
| JSON Web Tokens | Token-based authentication |
| Postman | API testing |
| Git/GitHub | Version control |

## Application Architecture

The application follows a separation of concerns approach, allowing the frontend, backend, and database to operate as distinct parts of the application.

The customer-facing website uses Express and Handlebars to generate HTML on the server. The administrative application uses Angular to provide a more interactive experience without requiring a full page reload when information changes.

Both interfaces rely on backend services to access application data, while MongoDB provides persistent storage.

```text
Customer Website          Angular Admin SPA
(Express/Handlebars)      (TypeScript)
        |                        |
        +-----------+------------+
                    |
              Express REST API
                    |
                 Mongoose
                    |
                 MongoDB
```

## Project Structure

```text
CS465-FullStackDevelopment/
├── app_admin/       # Angular administrative application
├── app_api/         # API routes, controllers, and models
├── app_server/      # Customer-facing routes and views
├── bin/             # Server startup
├── public/          # Static assets and stylesheets
├── app.js           # Express application configuration
├── package.json     # Project dependencies
└── README.md        # Project documentation
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB
- Angular CLI
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/drnewkirk/CS465-FullStackDevelopment.git
cd CS465-FullStackDevelopment
```

Install the backend dependencies:

```bash
npm install
```

Ensure MongoDB is running and configure the database connection and authentication settings required by the application.

Sensitive configuration values should be stored in environment variables and should not be committed to the repository.

### Running the Backend

Start the Express application:

```bash
npm start
```

The customer-facing website should be accessible at:

```text
http://localhost:3000
```

### Running the Administrative Application

Open a separate terminal and navigate to the Angular application:

```bash
cd app_admin
npm install
ng serve
```

The administrative interface should be accessible at:

```text
http://localhost:4200
```

## API

The REST API provides an interface between the frontend applications and the MongoDB database. API requests allow the application to retrieve travel packages, submit updates, and handle user authentication.

The API uses JSON for data exchange and standard HTTP methods to perform operations.

Postman was used during development to test API requests, verify responses, and troubleshoot communication between the frontend and backend.

## Security

The application incorporates authentication using Passport.js and JSON Web Tokens. Protected administrative functionality requires users to authenticate before accessing restricted operations.

Environment variables are used to manage sensitive configuration information. The application also uses Cross-Origin Resource Sharing (CORS) configuration to support communication between the Angular frontend and Express backend during development.

## Project Reflection

Working on Travlr Getaways gave me a better understanding of how the different parts of a full stack application work together. Before this project, much of my development experience involved standalone applications and backend programming. This project allowed me to expand that experience by building an application with separate frontend and backend components.

One of the more challenging parts of development was getting the Angular application, Express API, and authentication system to communicate correctly. Working through these issues helped me improve my troubleshooting skills and better understand how data moves through a web application.

This project also gave me experience working with reusable components, REST APIs, NoSQL databases, and token-based authentication. These are skills that I can carry forward into future software development projects.

## Future Improvements

- Expand automated frontend and backend testing
- Improve mobile responsiveness
- Implement more detailed user roles and permissions
- Improve error handling and input validation
- Containerize the application using Docker
- Configure a production deployment environment

## Author

**Danny Newkirk**

Bachelor of Science in Computer Science  
Southern New Hampshire University

- GitHub: [drnewkirk](https://github.com/drnewkirk)
- LinkedIn: [Danny Newkirk](https://www.linkedin.com/in/d-newkirk/)

## Acknowledgments

This project was developed as part of CS-465: Full Stack Development at Southern New Hampshire University. Course-provided starter code and instructional materials were used as the foundation for the application, with additional development and modifications completed throughout the course.
