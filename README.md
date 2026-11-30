# Marché Aghapy Store Management System

**Course:** BTM 495: Systems Analysis and Design  
**University:** Concordia University, John Molson School of Business  
**Semester:** Fall 2026  
**Team:** Group 1  
**Project:** Final Working Prototype

## Project Overview

The Marché Aghapy Store Management System was developed as part of our BTM 495 course, building on the business analysis conducted in BTM 481.

Marché Aghapy is a small grocery store in Montréal that specializes in Egyptian and Middle Eastern products. Many of its daily operations rely on manual processes, creating challenges in managing inventory, organizing information and making business decisions.

Our proposed system aims to address these challenges by centralizing business activities, reducing manual work, improving information accuracy and supporting the daily responsibilities of store owners and employees.

## System Features

| Feature | Description |
|---|---|
| **1. Product and Inventory Management** | Manage products, update inventory quantities, monitor expiration dates and generate restock alerts. |
| **2. Dashboard and Reports** | Monitor business activities and generate, filter and export inventory, sales, and expiry and restock reports. |
| **3. Supplier and Customer Profile Management** | Manage supplier and customer information, monitor supplier performance and identify delivery discrepancies. |
| **4. Accounting Management** | Record revenues and expenses, track financial transactions and review financial summaries. |
| **5. Employee Management and Scheduling** | Create employee schedules, assign shifts, update working hours and publish schedules. |
| **6. Customer Support** | Retrieve purchase histories, manage complaints, process eligible returns and escalate issues to the store owner. |

The system also supports English and French interface options, Canadian dollar formatting and simulated store owner and employee roles.

## Development Approach

The system was developed using an iterative and incremental approach based on the systems analysis and design concepts covered throughout BTM 495.

- **Prototype 1:** Database setup, system classes, attributes and relationships.
- **Prototype 2:** Implementation of methods, business rules, validation and integration between features.
- **Final Prototype:** Integration of all six features into an interactive browser-based application based on the system models and Milestone 6 wireframes.

GitHub was used throughout the project to manage team contributions, review changes and integrate the six features into one system.

## Technologies Used

| Technology | Purpose |
|---|---|
| JavaScript | System functionality and business logic |
| Node.js and Express.js | Application environment |
| SQLite and Sequelize | Database management |
| HTML and CSS | User interface |
| Figma | Wireframe and interface design |
| Git and GitHub | Version control and collaboration |
| Playwright | Browser testing |

## Running the Prototype

Install Node.js and npm. This submission was tested with Node.js 24.22.0 and npm 11.19.1; Playwright browser tests also require Chromium (`npx playwright install chromium`).

1. Clone or download the GitHub repository.
2. Open a terminal in the project folder.
3. Install the required packages:

   `npm ci`

4. Prepare the demonstration database:

   `npm run demo:reset`

5. Start the application:

   `npm run demo`

6. Open http://localhost:3001 in your browser.

All six features can be accessed through the main navigation menu. The demonstration database contains sample data to illustrate the functionality of the proposed system.

To stop the application, press `Ctrl + C` in the terminal.

The integrated browser interface calls Express JSON routes, which use the existing controllers and domain models backed by SQLite through Sequelize. The standalone inventory interface remains available with `npm start`. See [the demo script](DEMO_SCRIPT.md) for the six workflows.

## Screenshots

Sample-data views: [Dashboard](docs/screenshots/dashboard.png), [Inventory](docs/screenshots/inventory.png), [Profiles](docs/screenshots/profiles.png), [Accounting](docs/screenshots/accounting.png), [Scheduling](docs/screenshots/schedule.png), [Support](docs/screenshots/support.png), and [mobile inventory](docs/screenshots/inventory-mobile.png).

## Testing and Prototype Limitations

The prototype was tested to verify system functionality, database relationships, business rules, input validation and integration between the six features.

Run `npm test` for the isolated verification suite. Individual commands and known coverage limits are in [test results](docs/TEST_RESULTS.md); the current release status is in [the submission audit](docs/FINAL_SUBMISSION.md).

This project is an academic working prototype intended to demonstrate how the proposed system could improve the daily operations of Marché Aghapy.

The prototype uses sample data and simulated user roles and is intended for local demonstration only. Secure authentication, cloud deployment, point-of-sale integration and additional security measures would require further development before commercial implementation.

The dependency audit reports two moderate entries through Sequelize's UUID dependency. The affected UUID v3/v5/v6 buffer path was not found in project source; dependency reachability has not been established. See [the submission audit](docs/FINAL_SUBMISSION.md) for the open finding and release status.

Academic submission remains pending manual demonstration and resolution of the export dialog keyboard issue. Production use is not ready: the role selector is simulated and the application is intended for localhost demonstrations only.
