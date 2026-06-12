# Capstone Project - Group B

This project was given as an Capstone Project at the end of the virtual training by Deloitte India.

## Installation

1. Clone the repository
2. Run `npm install` to install dependencies
3. Run `npm start` to launch the development server

## Available Scripts

In the project directory, run:

### `npm run start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.

## Changes from Base Project

- Redesigned auth pages and app header
- Added functionality to Work Instructions, Maintenance Orders, and My Requests
- Created Profile page
- Implemented Forget Password flow
- Implemented basic authorization
- Added lazy loading on pages
- Upgraded React version and made necessary changes to preserve existing functionality
- Added test cases
- Created Dashboard
- Restructured file/folder paths to better suit the project
- Shifted password hashing from client-side to a server-side
- Added image upload functionality

## Screenshots

### Dashboard
![Dashboard](./public/dashboard-page.png)

### Registeration Page
![Registeration Page](./public/register-page.png)

### Profile Page
![Profile Page](./public/profile-page.png)

## Notes

- To test the Forget Password page, navigate to `/forget-password/{random-string}` (e.g. `/forget-password/abc123`). Accessing `/forget-password` without a token (random-string) will result in a 404 error.

- Running `sessionStorage.clear()` while on `/profile` and reloading the page will result in a 403 error until the user navigates back to the home page.

## Contributors
- Ashmit Shelke
- Bodanapu Hemavarshini
- Swetha S
- Tushar Singhal