# defect-web
defect tracker web based
Defect Tracker

Defect Tracker is a web-based React application designed to manage projects, employees, and their assignments efficiently. It integrates with Firebase Firestore for data storage and includes features like employee management, project assignment, and live location tracking. The application supports both admin and employee roles with distinct functionalities.

Features

Admin Features:
Add, view, edit, and delete projects.
Add, view, edit, and delete employees.
Assign projects to employees with specific roles.
View all assignments in a tabular format with edit and delete options.
Track employee live locations on a map using Leaflet.


Employee Features:
Secure login using Employee ID and Access Code.
View assigned projects in a personalized dashboard.

Prerequisites

Node.js (v14 or higher)


npm or yarn

Firebase account with Firestore enabled


A web browser (Chrome, Firefox, etc.)

Setup Instructions

Clone the Repository:

git clone <repository-url>
cd defect-tracker

Install Dependencies:

npm install
or
yarn install

Configure Firebase:

Create a Firebase project at Firebase Console.

Enable Firestore in your Firebase project.


Copy your Firebase configuration and update the src/firebase/config.js file with your credentials:

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};


Install Additional Dependencies:

Install Bootstrap for styling:

npm install bootstrap

Install React Router for navigation:

npm install react-router-dom

Install Leaflet for live location mapping:

npm install react-leaflet leaflet


Run the Application:

npm start

The app will be available at http://localhost:3000.


Folder Structure

src/
├── components/
│   ├── Admin/
│   │   ├── AddProject.js        # Component to add new projects
│   │   ├── ViewProjects.js      # Component to view and delete projects
│   │   ├── EditProject.js       # Component to edit project details
│   │   ├── AddEmployee.js       # Component to add new employees
│   │   ├── ViewEmployees.js     # Component to view and delete employees
│   │   ├── EditEmployee.js      # Component to edit employee details
│   │   ├── AssignProject.js     # Component to assign projects to employees
│   │   ├── LiveLocation.js      # Component to display employee live locations
│   │   └── ViewAssignments.js   # Component to view, edit, and delete assignments
│   ├── Employee/
│   │   ├── EmployeeLogin.js     # Component for employee login
│   │   └── EmployeeDashboard.js # Component for employee dashboard
│   └── firebase/
│       └── config.js            # Firebase configuration and initialization
├── App.js                       # Main app component with routing and navbar
├── index.js                     # Entry point for React application
└── routes.js                    # Alternative routing configuration (not used in main App.js)

Usage

Admin Interface

Add Project: Navigate to /add-project to create a new project with ID, name, description, and duration.

View Projects: Go to /view-projects to see all projects and delete or edit them.

Edit Project: Access /edit-project/:id to modify project details.

Add Employee: Use /add-employee to add a new employee with an auto-generated access code.

View Employees: Visit /view-employees to see all employees and delete or edit them.

Edit Employee: Go to /edit-employee/:id to update employee details.

Assign Project: Use /assign-project to assign employees to projects with specific roles.

View Assignments: Navigate to /view-assignments to manage assignments (view, edit, delete).

Live Location: Access /live-location to view employee locations on a map and in a table.

Employee Interface

Login: Go to /employee-login and enter Employee ID and Access Code to log in.

Dashboard: After login, employees are redirected to /employee-dashboard/:employeeId to view their assigned projects.

Firebase Firestore Structure


Collections:

employees: Stores employee data (employeeId, name, address, dob, phone, accessCode).

projects: Stores project data (projectId, projectName, description, duration, createdAt).

assignments: Stores assignment data (projectId, projectName, description, duration, employeeId, employeeName, role).

locations: Stores employee location data (employeeId, lat, lng, updatedAt).

Notes

The routes.js file seems to be an alternative routing configuration but is not used in the main App.js. Ensure you use either App.js or routes.js to avoid conflicts.

The application uses Bootstrap for styling and Leaflet for mapping. Ensure CSS files are properly included in your project.

The live location feature requires real-time location data to be pushed to the locations collection in Firestore.

Secure your Firebase configuration by using environment variables in production (e.g., .env file).

Contributing

Feel free to submit issues or pull requests for enhancements or bug fixes. Ensure to follow the coding style and include tests where applicable.

License

This project is licensed under the MIT License.