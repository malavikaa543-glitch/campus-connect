# 🎓 CampusConnect – College Campus Event Management Portal

A web-based College Campus Event Management Portal that allows students to explore upcoming campus events, view event details, browse event galleries, check schedules, register for activities, and track their registration status.

CampusConnect is developed as part of the **Web Technology (XCS701) Assignment 1** to demonstrate the practical integration of HTML, CSS, JavaScript, DHTML, XML, DTD, AJAX, and AngularJS.

---

## 📌 Project Overview

CampusConnect provides a centralized platform for managing and exploring college events. Students can discover technical, cultural, sports, workshop, and seminar events through an interactive and user-friendly interface.

The application dynamically retrieves event information from XML files using AJAX and displays it using AngularJS.

## 🎯 Project Objectives

- Develop an interactive web-based college event portal.
- Provide students with information about upcoming campus events.
- Enable online event registration.
- Allow students to view event schedules and registration status.
- Store event information using XML.
- Validate XML data using DTD.
- Retrieve event information dynamically using AJAX.
- Demonstrate AngularJS data binding and filtering.
- Implement dynamic webpage interactions using JavaScript and DHTML.

## ✨ Features

### 🏠 Home Page
- Attractive landing page.
- Featured upcoming events.
- Event statistics.
- Quick navigation to important sections.

### 📅 Event Management
- Display available college events.
- View complete event information.
- Search events by name.
- Filter events by category.
- View event dates, timings, venues, and descriptions.

### 🖼️ Image Gallery
- Browse college event photographs.
- Interactive image cards.
- Image preview functionality.

### 🗓️ Event Schedule
- View upcoming event schedules.
- Check event dates, timings, and venues.
- Organized schedule layout.

### 📝 Student Registration
- Online event registration form.
- Student information validation.
- Duplicate registration prevention.
- Unique registration ID generation.
- Registration confirmation message.

### 📊 Student Dashboard
- View event statistics.
- Check registered events.
- Track registration status.
- Search registrations using register number.
- View registration details.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive functionality |
| DHTML | Dynamic webpage updates |
| XML | Event information storage |
| DTD | XML document validation |
| AJAX | Asynchronous XML data retrieval |
| AngularJS 1.x | Data binding, filtering and controllers |
| LocalStorage | Registration data persistence |

## 🔄 System Workflow

1. Event information is stored in an external XML file.
2. The XML document is structured and validated using DTD.
3. AJAX retrieves the XML data asynchronously.
4. JavaScript parses the XML response.
5. AngularJS displays event information dynamically.
6. Students search and filter events.
7. Students register for their preferred activities.
8. Registration information is stored in browser LocalStorage.
9. Students can check their registration details through the dashboard.

## 📂 Project Structure

```text
CampusEventPortal/
│
├── index.html
├── events.html
├── event-details.html
├── gallery.html
├── schedule.html
├── register.html
├── dashboard.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── ajax.js
│   ├── controllers.js
│   └── registration.js
│
├── xml/
│   ├── events.xml
│   └── events.dtd
│
├── images/
│
├── README.md
└── .gitignore
```

*Note: The actual folder structure may vary depending on the final implementation.*

## 🚀 Installation and Setup

### Prerequisites

- A modern web browser.
- Visual Studio Code.
- Live Server extension or another local development server.
- Git (optional, for cloning the repository).

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/CampusConnect.git
```

### Step 2: Open the Project

```bash
cd CampusConnect
```

Open the project folder in Visual Studio Code.

### Step 3: Start the Local Server

Use the VS Code Live Server extension.

Alternatively, if Python is installed, run:

```bash
python -m http.server 8000
```

### Step 4: Open the Application

Visit:

```text
http://localhost:8000
```

Open `index.html` through the local server.

**Important:** Do not open the HTML file directly using `file://`. A local server is required for AJAX XML requests to work correctly.

## 🧩 Implementation of Web Technologies

### HTML
Used to create the structure of the home page, event pages, registration forms, gallery, and dashboard.

### CSS
Used for responsive layouts, colours, typography, event cards, animations, and visual styling.

### JavaScript and DHTML
Used to provide interactive functionality, dynamic content updates, form validation, and DOM manipulation.

### XML
Used to store college event information in a structured and reusable format.

### DTD
Defines the permitted structure and elements of the XML event document.

### AJAX
Retrieves event information from the external XML file without requiring a complete webpage reload.

### AngularJS
Used for:
- Dynamic event rendering.
- Data binding.
- Event searching and filtering.
- Form interactions.
- Registration status display.

## 💾 Data Storage

- Event details are maintained in XML format.
- XML data is retrieved dynamically using AJAX.
- Student registration information is stored using browser LocalStorage.
- Registration details remain available after refreshing the browser on the same device and browser.

**Note:** This project uses browser-side storage and is intended as an academic demonstration, not a centralized production registration system.

## 🧪 Testing

The application should be tested for:

- Successful XML data retrieval.
- XML and DTD structure validation.
- Dynamic event display.
- Event searching and filtering.
- Registration form validation.
- Duplicate registration prevention.
- Registration status checking.
- LocalStorage persistence.
- Responsive user interface.
- Navigation and interactive functionality.

## 📸 Screenshots

Add screenshots of the application below after running the project.

| Page | Screenshot |
|---|---|
| Home Page | Add homepage screenshot |
| Events Page | Add events screenshot |
| Event Details | Add details screenshot |
| Image Gallery | Add gallery screenshot |
| Registration Page | Add registration screenshot |
| Student Dashboard | Add dashboard screenshot |

## 🔮 Future Enhancements

- Student login and authentication.
- Administrator dashboard for event management.
- Centralized database integration.
- Email registration confirmations.
- QR code-based event check-in.
- Real-time registration updates.
- Event attendance tracking.
- Mobile application integration.

## 🎓 Academic Information

**Assignment:** Web Technology – Assignment 1

**Course Code:** XCS701

**Project Title:** CampusConnect – College Campus Event Management Portal

**Institution:** Periyar Maniammai Institute of Science & Technology (Deemed to be University), Vallam, Thanjavur.

**Department:** Computer Science and Engineering

## 👩‍💻 Author

**Malavikaa S**

B.Tech – Computer Science and Engineering

Periyar Maniammai Institute of Science & Technology

---

⭐ If you find this project useful, consider giving the repository a star!

**CampusConnect – Discover. Participate. Celebrate.**
