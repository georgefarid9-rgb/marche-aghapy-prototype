# Marché Aghapy Store Management System

**Course:** BTM 495 – Information Systems Design and Implementation  
**University:** Concordia University, John Molson School of Business  
**Semester:** Fall 2026  
**Team:** Group 1  
**Project:** Final Academic Working Prototype

## Project Overview

The Marché Aghapy Store Management System was developed as part of BTM 495, building on the business analysis conducted in BTM 481.

Marché Aghapy is a small grocery store in Montréal specializing in Egyptian and Middle Eastern products. Its reliance on manual processes creates challenges in inventory tracking, product expiration, replenishment, and record-keeping.

The proposed system aims to centralize store operations, reduce manual work, improve information accuracy, and support the daily responsibilities and decision-making of store owners and employees.

## System Features

| Feature | Functionality |
| --- | --- |
| **1. Product and Inventory Management** | Create products, update stock quantities, monitor expiry dates, and generate restock alerts. |
| **2. Dashboard and Reports** | Review key performance indicators and sales trends. Generate, filter, and export inventory, sales, expiry, and restock reports in PDF or CSV format. |
| **3. Supplier and Customer Profile Management** | Maintain supplier and customer profiles, record deliveries, monitor supplier performance, and notify owners of delivery discrepancies. |
| **4. Accounting Management** | Record revenue and expenses, review financial transactions and summaries, and calculate balances. |
| **5. Employee Management and Scheduling** | Create employee schedules, assign and edit shifts, validate working hours, and publish schedules. |
| **6. Customer Support** | Retrieve purchase histories, process eligible returns, record complaints, and escalate issues to the store owner. |

The prototype also supports:

- English and French interfaces
- Canadian dollar (CAD) formatting
- Responsive desktop and mobile interfaces
- Simulated Store Owner and Employee roles
- Centralized database management
- Input validation and error handling
- Integration between the six features

## Development Approach

The team followed an iterative and incremental development approach using object-oriented systems analysis and design, UML modeling, and Human-Computer Interaction (HCI) principles.

### Prototype 1

- Database setup
- System classes and attributes
- Class relationships
- Initial database verification

### Prototype 2

- Implementation of methods and business logic
- Input validation
- Business rules
- Integration between features
- Database migrations and verification

### Final Prototype

- Integration of all six features
- Interactive browser-based application
- Implementation of Milestone 6 Figma wireframes
- Bilingual interface
- Responsive design
- Automated API and browser testing
- Demonstration data and documentation

GitHub was used throughout the project to manage team contributions, review changes, and integrate the six features into a centralized system.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | User interface structure |
| CSS3 | Interface styling and responsive design |
| JavaScript | Frontend functionality and business logic |
| Node.js | Application runtime environment |
| Express.js | Web server and API |
| SQLite | Prototype relational database |
| Sequelize | Object-relational mapping (ORM) |
| Playwright | Automated browser testing |
| Figma | Wireframes and interface design |
| Lucidchart | UML modeling |
| Visual Studio Code | Development environment |
| Git and GitHub | Version control and team collaboration |

## System Architecture

The prototype follows a layered client-server architecture consisting of a presentation layer, application logic, and data management layer.

```text
User / Web Browser
        |
Presentation Layer
HTML, CSS, JavaScript
        |
Application Layer
Node.js, Express.js
        |
Controllers and Business Models
        |
Data Management Layer
Sequelize ORM
        |
SQLite Database
```

All six features interact with a centralized database through Sequelize, supporting consistent information management across the application.

The academic prototype runs locally using SQLite. For future commercial implementation, the final project report recommends a managed cloud architecture using Google Cloud Run and Cloud SQL for PostgreSQL.

## Installation and Operation

### Prerequisites

- Node.js
- npm
- A modern web browser

The prototype was tested on Windows using Node.js 24.22.0 and npm 11.19.1.

### Step 1: Clone the Repository

```bash
git clone https://github.com/georgefarid9-rgb/marche-aghapy-prototype.git
cd marche-aghapy-prototype
```

### Step 2: Install Dependencies

```bash
npm ci
```

### Step 3: Initialize the Demonstration Database

```bash
npm run demo:reset
```

This creates a demonstration database containing sample products, suppliers, customers, employees, transactions, schedules, and customer support records.

### Step 4: Start the Application

```bash
npm run demo
```

### Step 5: Open the Prototype

Open the following address in your web browser:

http://localhost:3001

All six features are accessible through the main navigation menu.

Use the role selector to switch between the simulated Store Owner and Employee roles. Use the EN/FR controls to change the interface language.

To stop the application, press `Ctrl + C` in the terminal.

### Resetting the Demonstration

To restore the original demonstration data, stop the server and run:

```bash
npm run demo:reset
npm run demo
```

The reset command replaces the demonstration database.

## Prototype Screenshots

The following screenshots were captured using a temporary sample database.

### Feature 1 – Product and Inventory Management

![Product and Inventory Management](docs/screenshots/inventory.png)

### Feature 2 – Dashboard and Reports

![Dashboard and Reports](docs/screenshots/dashboard.png)

### Feature 3 – Supplier and Customer Profile Management

![Supplier and Customer Profiles](docs/screenshots/profiles.png)

### Feature 4 – Accounting Management

![Accounting Management](docs/screenshots/accounting.png)

### Feature 5 – Employee Management and Scheduling

![Employee Management and Scheduling](docs/screenshots/schedule.png)

### Feature 6 – Customer Support

![Customer Support](docs/screenshots/support.png)

### Mobile Interface

<img src="docs/screenshots/inventory-mobile.png" alt="Mobile Inventory Interface" width="390">

## Testing and Verification

The prototype was tested to evaluate system functionality, database integrity, business rules, input validation, integration between features, and browser interactions.

### Running the Automated Test Suite

```bash
npm ci
npx playwright install chromium
npm test
```

### Testing Results

The following results were recorded on November 30, 2026.

| Verification | Result |
| --- | --- |
| Automated verification suite | 10 scripts passed, 0 failed |
| Integrated API checks | 50 passed |
| Integrated browser checks | 31 passed |
| Responsive route checks | 120 passed |
| Clean-copy installation | Passed |
| Database initialization | Passed |
| Local application startup | Passed |
| Selected database migration checks | Passed |
| Database transaction rollback | Passed |
| PDF and CSV exports | Passed |
| Concurrent browser interactions | Passed in tested scenarios |

The API, browser, and responsive checks are included within the automated verification suite.

Responsive route testing was conducted at the following viewport widths:

- 360 px
- 390 px
- 768 px
- 1024 px
- 1440 px

Testing also covered both interface languages and simulated user roles.

All automated tests use disposable test databases and export directories to avoid modifying the main demonstration database.

Additional testing details are available in [TEST_RESULTS.md](docs/TEST_RESULTS.md).

## Project Demonstration

A demonstration script was prepared to guide users through the main workflows of all six features, including successful operations, input validation, alternative flows, and interactions between features.

The complete script is available here:

[Live Demonstration Script](DEMO_SCRIPT.md)

## Current Status and Limitations

All six system features have been implemented, and their tested core workflows passed the recorded automated checks.

Final academic release verification remains open pending correction of the CSV export dialog keyboard-focus issue and completion of the remaining manual demonstration checks. Additional verification of the mobile language selector and French interactions is also required.

The prototype was developed for academic purposes and is intended for local demonstration using sample data.

The following areas require further development before commercial implementation:

- Secure user authentication and authorization
- Production database deployment
- Google Cloud infrastructure configuration
- Live point-of-sale (POS) integration
- Comprehensive security and privacy controls
- Production performance and scalability testing
- Commercial user acceptance testing
- Additional accessibility verification

The dependency audit identified two moderate findings related to Sequelize's UUID dependency. The affected UUID buffer path was not found in the project source, although dependency reachability has not been established. A forced dependency downgrade was avoided because it would introduce breaking changes.

Security advisory:
https://github.com/advisories/GHSA-w5hq-g745-h8pq

The simulated role selector is not a secure authentication mechanism. The current prototype should not be publicly deployed or used with real store data.

## Project Documentation

- [Live Demonstration Script](DEMO_SCRIPT.md)
- [Automated Testing Results](docs/TEST_RESULTS.md)
- [Final Submission Audit](docs/FINAL_SUBMISSION.md)
- [Prototype Screenshots](docs/screenshots)

## Conclusion

The Marché Aghapy Store Management System demonstrates how object-oriented systems analysis and design can be applied to address real business problems.

Through the integration of six functional features, a centralized database, and a user-friendly interface, the prototype provides a foundation for improving operational efficiency, reducing manual processes, and supporting business decision-making.

The project demonstrates the transition from business requirements and UML modeling to system design, construction, and software testing.

---

Developed by Team 1 as part of BTM 495 – Information Systems Design and Implementation, Fall 2026.

John Molson School of Business | Concordia University
