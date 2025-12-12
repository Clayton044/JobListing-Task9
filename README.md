# Job Listing Application

This is a React application that displays job listings using a dashboard interface. Initially, it used static JSON data, then fetched live data from an API, and now includes user authentication.

## Features

- Displays a list of job postings fetched from an API.
- Allows users to click on a job to view its detailed information.
- Requires user authentication (signup/login) to access the dashboard.
- Includes an email verification step during signup.
- Uses Tailwind CSS for styling.
- Handles API loading, error states, and authentication gracefully.

## Screenshots

### Task 7: Dashboard View (Job List) - API Data
![Dashboard View - API Data](./screenshots/dashboard_api.jpeg)
*Shows the grid of available jobs fetched from the API.*

### Task 7: Job Detail View - API Data
![Job Detail View - API Data](./screenshots/job-detail_api.jpeg)
*Shows the detailed view of a selected job, populated with data from the API.*

### Task 8: Signup Page
![Signup Page](./screenshots/signup.jpeg)
*Shows the user signup form with validation.*

### Task 8: Login Page
![Login Page](./screenshots/login.jpeg)
*Shows the user login form.*

### Task 8: Verify Email Page
![Verify Email Page](./screenshots/verify_email.jpeg)
*Shows the email verification form where the user enters the OTP.*

### Task 8: Dashboard View (After Login)
![Dashboard View - After Login](./screenshots/dashboard_api.jpeg)
*Shows the job listings dashboard accessible only after successful login.*

## How to Run

1.  Ensure Node.js and npm are installed.
2.  Navigate to the project directory in your terminal.
3.  Run `npm install` (if dependencies are missing).
4.  Run `npm start`.
5.  Open your browser to `http://localhost:3000`. You will be redirected to the login page.
6.  Use `/signup` to create an account, verify your email, then `/login` to access the dashboard.