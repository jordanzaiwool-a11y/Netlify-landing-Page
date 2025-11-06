# FreshFleet Laundry Services

A modern, eco-friendly laundry service website with a sleek landing page and a sign-up form for early subscribers.

## Project Overview

This repository contains the codebase for the FreshFleet Laundry Services website. The project includes a static landing page (`index.html`) with a coming soon announcement and an email sign-up form that integrates with Google Forms. It also features a React-based application in the `freshfleetls/` directory, which is intended for future development of the main customer-facing platform.

## Technologies Used

- **HTML5**: For the structure of the landing page.
- **CSS3**: For styling the landing page and the React application.
- **JavaScript**: For the functionality of the sign-up form.
- **React**: For the future development of the main application.
- **Vite**: As the build tool for the React application.
- **Google Forms**: For handling the email sign-up form submissions.

## Project Structure

```
FreshFleetLS/
├── assets/                 # Contains images and other static assets
│   └── logo.jpeg          # The company logo
├── freshfleetls/          # The React application for future development
│   ├── src/               # The source code for the React application
│   ├── public/            # The public assets for the React application
│   └── package.json       # The dependencies for the React application
├── index.html             # The main landing page with the sign-up form
├── package.json           # The root dependencies (currently unused)
├── GEMINI.md             # The Gemini API integration documentation
└── README.md             # This file
```

## Getting Started

### Prerequisites

To run the React application, you will need to have Node.js and npm installed on your machine.

### Quick Start (Landing Page Only)

To view the landing page, simply open `index.html` in a web browser. No build process is required.

### React App Development

To run the React application, follow these steps:

```bash
cd freshfleetls
npm install
npm run dev
```

## Google Form Integration

The landing page is integrated with a Google Form to collect email sign-ups. To use this feature, you will need to update the form ID and entry IDs in `index.html`:

```javascript
const GOOGLE_FORM_ID = 'YOUR_FORM_ID';
// Update the entry IDs in the name attributes of the form inputs
```

### Current Form Fields:
- `entry.1041249814` - Full Name
- `entry.1547956590` - Email Address
- `entry.1629921228` - Consent checkbox

## Customization

You can customize the following aspects of the landing page:

1. **Logo**: Replace `assets/logo.jpeg` with your company's logo.
2. **Form**: Update the Google Form ID and entry IDs in `index.html`.
3. **Colors**: Modify the CSS variables in the `:root` section of `index.html`.
4. **Content**: Edit the text directly in `index.html`.

## Future Development

The `freshfleetls/` directory contains a React + Vite application that will be used for future development. The next steps for the project include:

- Building a customer dashboard
- Implementing order management
- Adding payment processing
- Creating a service tracking feature

## License

© 2025 Freshfleet Laundry. All rights reserved.
