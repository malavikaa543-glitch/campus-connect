# CampusConnect – College Campus Event Management Portal

A complete, responsive university event management portal built for a Web Technology assignment, integrating **HTML5**, **CSS3**, **JavaScript**, **DHTML**, **XML**, **DTD**, **AJAX**, and **AngularJS 1.x** with `localStorage` persistence.

## Project Structure

```text
c:\campus_connect\
├── index.html            # Home page (hero, stats, category highlights, featured & upcoming events)
├── events.html           # Events directory with AngularJS search & category/status filters
├── event-details.html    # Detailed event view with past-event registration guard
├── gallery.html          # Filterable photo gallery with DHTML lightbox preview
├── schedule.html         # Chronological timeline of upcoming/past campus events
├── register.html         # Student registration form, validation, duplicate check & status lookup
├── dashboard.html        # Student dashboard with live stats, search by Register No. & category filter
├── css/
│   └── style.css         # Purple, blue & white responsive theme + animations
├── js/
│   ├── ajax.js           # XMLHttpRequest AJAX loader & XML DOM parser
│   ├── registration.js   # Form validation, duplicate prevention, unique ID & localStorage
│   ├── app.js            # AngularJS 1.x module, services & custom filter
│   └── controllers.js    # AngularJS controllers for all pages + DHTML interactions
├── xml/
│   ├── events.xml        # External XML database of 12 campus events
│   └── events.dtd        # Document Type Definition validating events.xml
└── images/               # Campus event images
```

## How to Run Locally

Because browsers block `XMLHttpRequest` to `xml/events.xml` over `file://`, serve the project with a local HTTP server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080/index.html` in your browser.
