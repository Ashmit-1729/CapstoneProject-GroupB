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

# Building and Running the Progressive Web App (PWA)

---

## Run the Application in Development Mode

Start the React development server:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

---

## Create a Production Build

Generate an optimized production build:

```bash
npm run build
```

This creates a `build/` directory containing the production-ready application assets.

---

## Run the Production Build Locally

Install the static file server (one-time setup):

```bash
npm install -g serve
```

Serve the production build:

```bash
serve -s build
```

The application will be available locally at:

```text
http://localhost:3000
```

---

## Verify PWA Functionality

1. Open the application in Chrome.
2. Open Developer Tools (`F12`).
3. Navigate to:

   * **Application → Manifest**
   * **Application → Service Workers**
4. Verify that:

   * The manifest is detected.
   * The service worker is registered and active.

---

## Offline Testing

1. Open the application while online.
2. Open Developer Tools (`F12`).
3. Navigate to **Network** tab.
4. Select **Offline** from the network throttling dropdown.
5. Refresh the application.

Expected Result:

* Previously cached application assets continue to load.
* The application shell remains accessible offline.

---

## Testing on Mobile Devices (Optional)

Start the production build:

```bash
serve -s build
```

Expose the application using ngrok:

```bash
ngrok http 3000
```

Open the generated HTTPS URL on a mobile device connected to the internet.

The application can then be added to the device's home screen and tested as a Progressive Web App.


## Contributors
- Ashmit Shelke
- Bodanapu Hemavarshini
- Swetha S
- Tushar Singhal

## External Assets 
Only open-source assets were used and assets provided in the sample project.
- Logo: Material Symbols - Flowsheet (https://fonts.google.com)
- Company Banner: Included in sample project