/**
 * CampusConnect - AngularJS Controllers & DHTML Interactions
 * ------------------------------------------------------------
 * Implements controllers for:
 *  - NavController (DHTML mobile menu + active route)
 *  - HomeController (Hero highlights, stats, category summary, upcoming events)
 *  - EventsController (AJAX XML list, AngularJS search & category filtering)
 *  - EventDetailsController (Single event details, past-event guard)
 *  - GalleryController (Category filter + DHTML Lightbox preview)
 *  - ScheduleController (Chronological timeline of upcoming/past events)
 *  - RegisterController (Validation, duplicate check, localStorage, status lookup)
 *  - DashboardController (Stats, registration table, register number & category filter)
 */
(function (window, angular) {
    'use strict';

    var app = angular.module('campusConnectApp');

    /* ======================================================================
       1. Navigation Controller (DHTML Mobile Menu & Active Link)
       ====================================================================== */
    app.controller('NavController', ['$scope', function ($scope) {
        $scope.mobileMenuOpen = false;

        var path = window.location.pathname.split('/').pop() || 'index.html';
        $scope.currentPage = path;

        $scope.toggleMenu = function () {
            $scope.mobileMenuOpen = !$scope.mobileMenuOpen;
        };

        $scope.isActive = function (pageName) {
            return $scope.currentPage === pageName;
        };
    }]);

    /* ======================================================================
       2. Home Page Controller
       ====================================================================== */
    app.controller('HomeController', ['$scope', 'EventXmlService', 'RegistrationService', 'DateHelper',
        function ($scope, EventXmlService, RegistrationService, DateHelper) {
            $scope.loading = true;
            $scope.error = '';
            $scope.events = [];
            $scope.featuredEvents = [];
            $scope.upcomingEvents = [];
            $scope.institution = 'Aurora Institute of Technology';
            $scope.formatDate = DateHelper.formatReadable;

            $scope.categories = [
                { name: 'Technical', icon: 'fa-code', desc: 'Hackathons & Robotics' },
                { name: 'Cultural', icon: 'fa-music', desc: 'Fests, Music & Arts' },
                { name: 'Sports', icon: 'fa-trophy', desc: 'Athletics & Tournaments' },
                { name: 'Workshop', icon: 'fa-laptop-code', desc: 'Hands-On Bootcamps' },
                { name: 'Seminar', icon: 'fa-microphone-lines', desc: 'Keynotes & Conclaves' }
            ];

            $scope.getCategoryCount = function (catName) {
                return $scope.events.filter(function (e) {
                    return e.category === catName;
                }).length;
            };

            $scope.goToCategory = function (catName) {
                window.location.href = 'events.html?category=' + encodeURIComponent(catName);
            };

            EventXmlService.loadEvents().then(function (data) {
                $scope.loading = false;
                $scope.institution = data.institution;
                $scope.events = data.events;

                $scope.featuredEvents = data.events.filter(function (e) {
                    return e.featured && !e.isPast;
                }).slice(0, 3);

                $scope.upcomingEvents = data.events.filter(function (e) {
                    return !e.isPast;
                }).sort(function (a, b) {
                    return a.date.localeCompare(b.date);
                }).slice(0, 6);

                var localRegs = RegistrationService.getAll();
                $scope.stats = {
                    totalEvents: data.events.length,
                    upcomingEvents: data.events.filter(function (e) { return !e.isPast; }).length,
                    registeredStudents: 480 + localRegs.length,
                    totalActivities: 24
                };
            }, function (errMsg) {
                $scope.loading = false;
                $scope.error = errMsg;
            });
        }
    ]);

    /* ======================================================================
       3. Events Page Controller
       ====================================================================== */
    app.controller('EventsController', ['$scope', 'EventXmlService', 'DateHelper',
        function ($scope, EventXmlService, DateHelper) {
            $scope.loading = true;
            $scope.error = '';
            $scope.events = [];
            $scope.searchQuery = '';
            $scope.categories = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar'];
            $scope.selectedCategory = DateHelper.getQueryParam('category') || 'All';
            $scope.statusFilter = 'All';
            $scope.formatDate = DateHelper.formatReadable;

            $scope.setCategory = function (cat) {
                $scope.selectedCategory = cat;
            };

            $scope.setStatusFilter = function (st) {
                $scope.statusFilter = st;
            };

            $scope.customEventFilter = function (evt) {
                var matchesCat = $scope.selectedCategory === 'All' || evt.category === $scope.selectedCategory;
                var matchesStatus = $scope.statusFilter === 'All' || evt.registrationStatus === $scope.statusFilter;
                var q = ($scope.searchQuery || '').trim().toLowerCase();
                var matchesSearch = !q ||
                    evt.name.toLowerCase().indexOf(q) !== -1 ||
                    evt.venue.toLowerCase().indexOf(q) !== -1 ||
                    evt.organizer.toLowerCase().indexOf(q) !== -1;
                return matchesCat && matchesStatus && matchesSearch;
            };

            $scope.resetFilters = function () {
                $scope.searchQuery = '';
                $scope.selectedCategory = 'All';
                $scope.statusFilter = 'All';
            };

            EventXmlService.loadEvents().then(function (data) {
                $scope.loading = false;
                $scope.events = data.events;
            }, function (errMsg) {
                $scope.loading = false;
                $scope.error = errMsg;
            });
        }
    ]);

    /* ======================================================================
       4. Event Details Controller
       ====================================================================== */
    app.controller('EventDetailsController', ['$scope', 'EventXmlService', 'DateHelper',
        function ($scope, EventXmlService, DateHelper) {
            $scope.loading = true;
            $scope.error = '';
            $scope.event = null;
            $scope.relatedEvents = [];
            $scope.formatDate = DateHelper.formatReadable;

            var eventId = DateHelper.getQueryParam('id');

            EventXmlService.loadEvents().then(function (data) {
                $scope.loading = false;
                if (!eventId && data.events.length > 0) {
                    $scope.event = data.events[0];
                } else {
                    $scope.event = EventXmlService.getEventById(data.events, eventId);
                }

                if (!$scope.event) {
                    $scope.error = 'Event "' + eventId + '" was not found in the campus XML catalog.';
                    return;
                }

                $scope.relatedEvents = data.events.filter(function (e) {
                    return e.id !== $scope.event.id && e.category === $scope.event.category;
                }).slice(0, 3);
            }, function (errMsg) {
                $scope.loading = false;
                $scope.error = errMsg;
            });
        }
    ]);

    /* ======================================================================
       5. Image Gallery Controller (with DHTML Lightbox)
       ====================================================================== */
    app.controller('GalleryController', ['$scope', 'EventXmlService',
        function ($scope, EventXmlService) {
            $scope.loading = true;
            $scope.error = '';
            $scope.categories = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar'];
            $scope.selectedCategory = 'All';
            $scope.galleryItems = [];
            $scope.lightboxItem = null;
            $scope.lightboxIndex = -1;

            $scope.setCategory = function (cat) {
                $scope.selectedCategory = cat;
            };

            $scope.getFilteredItems = function () {
                if ($scope.selectedCategory === 'All') {
                    return $scope.galleryItems;
                }
                return $scope.galleryItems.filter(function (item) {
                    return item.category === $scope.selectedCategory;
                });
            };

            $scope.openLightbox = function (item) {
                var visible = $scope.getFilteredItems();
                $scope.lightboxIndex = visible.indexOf(item);
                $scope.lightboxItem = item;
            };

            $scope.closeLightbox = function () {
                $scope.lightboxItem = null;
                $scope.lightboxIndex = -1;
            };

            $scope.stepLightbox = function (delta, $event) {
                if ($event) $event.stopPropagation();
                var visible = $scope.getFilteredItems();
                if (visible.length === 0) return;
                $scope.lightboxIndex = ($scope.lightboxIndex + delta + visible.length) % visible.length;
                $scope.lightboxItem = visible[$scope.lightboxIndex];
            };

            // Keyboard support for Lightbox (DHTML DOM listener)
            window.addEventListener('keydown', function (e) {
                if (!$scope.lightboxItem) return;
                if (e.key === 'Escape') {
                    $scope.$apply(function () { $scope.closeLightbox(); });
                } else if (e.key === 'ArrowRight') {
                    $scope.$apply(function () { $scope.stepLightbox(1); });
                } else if (e.key === 'ArrowLeft') {
                    $scope.$apply(function () { $scope.stepLightbox(-1); });
                }
            });

            EventXmlService.loadEvents().then(function (data) {
                $scope.loading = false;
                $scope.galleryItems = data.events.map(function (evt) {
                    return {
                        id: evt.id,
                        title: evt.name,
                        category: evt.category,
                        image: evt.image,
                        venue: evt.venue,
                        date: evt.date
                    };
                });
            }, function (errMsg) {
                $scope.loading = false;
                $scope.error = errMsg;
            });
        }
    ]);

    /* ======================================================================
       6. Event Schedule Controller
       ====================================================================== */
    app.controller('ScheduleController', ['$scope', 'EventXmlService', 'DateHelper',
        function ($scope, EventXmlService, DateHelper) {
            $scope.loading = true;
            $scope.error = '';
            $scope.scheduleEvents = [];
            $scope.showPast = false;
            $scope.selectedCategory = 'All';
            $scope.categories = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar'];
            $scope.getMonthShort = DateHelper.getMonthShort;
            $scope.getDay = DateHelper.getDay;
            $scope.formatDate = DateHelper.formatReadable;

            $scope.setCategory = function (cat) {
                $scope.selectedCategory = cat;
            };

            $scope.scheduleFilter = function (evt) {
                var catMatch = $scope.selectedCategory === 'All' || evt.category === $scope.selectedCategory;
                var timeMatch = $scope.showPast ? true : !evt.isPast;
                return catMatch && timeMatch;
            };

            EventXmlService.loadEvents().then(function (data) {
                $scope.loading = false;
                $scope.scheduleEvents = data.events.slice().sort(function (a, b) {
                    return a.date.localeCompare(b.date);
                });
            }, function (errMsg) {
                $scope.loading = false;
                $scope.error = errMsg;
            });
        }
    ]);

    /* ======================================================================
       7. Student Registration Controller
       ====================================================================== */
    app.controller('RegisterController', ['$scope', 'EventXmlService', 'RegistrationService', 'DateHelper',
        function ($scope, EventXmlService, RegistrationService, DateHelper) {
            $scope.loading = true;
            $scope.error = '';
            $scope.events = [];
            $scope.openEvents = [];
            $scope.departments = [
                'Computer Science & Engineering',
                'Information Technology',
                'Electronics & Communication',
                'Electrical Engineering',
                'Mechanical Engineering',
                'Civil Engineering',
                'Artificial Intelligence & Data Science',
                'MBA / Management Studies'
            ];
            $scope.years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate'];

            $scope.form = {
                studentName: '',
                registerNumber: '',
                email: '',
                department: '',
                yearOfStudy: '',
                phone: '',
                eventId: DateHelper.getQueryParam('eventId') || ''
            };

            $scope.fieldErrors = {};
            $scope.submitResult = null;
            $scope.selectedEventObj = null;

            // Registration status lookup state
            $scope.lookupQuery = '';
            $scope.lookupResults = [];
            $scope.lookupSearched = false;

            $scope.onEventChange = function () {
                $scope.selectedEventObj = EventXmlService.getEventById($scope.events, $scope.form.eventId);
            };

            $scope.submitForm = function () {
                $scope.fieldErrors = {};
                $scope.submitResult = null;

                var evt = EventXmlService.getEventById($scope.events, $scope.form.eventId);
                var result = RegistrationService.submit($scope.form, evt);

                if (result.errors) {
                    $scope.fieldErrors = result.errors;
                }
                $scope.submitResult = result;

                if (result.success) {
                    $scope.lookupQuery = result.record.registerNumber;
                    $scope.checkStatus();
                    $scope.form.studentName = '';
                    $scope.form.registerNumber = '';
                    $scope.form.email = '';
                    $scope.form.department = '';
                    $scope.form.yearOfStudy = '';
                    $scope.form.phone = '';
                }
            };

            $scope.checkStatus = function () {
                $scope.lookupSearched = true;
                $scope.lookupResults = RegistrationService.find($scope.lookupQuery);
            };

            EventXmlService.loadEvents().then(function (data) {
                $scope.loading = false;
                $scope.events = data.events;
                $scope.openEvents = data.events.filter(function (e) {
                    return e.canRegister;
                });
                $scope.onEventChange();
            }, function (errMsg) {
                $scope.loading = false;
                $scope.error = errMsg;
            });
        }
    ]);

    /* ======================================================================
       8. Student Dashboard Controller
       ====================================================================== */
    app.controller('DashboardController', ['$scope', 'EventXmlService', 'RegistrationService', 'DateHelper',
        function ($scope, EventXmlService, RegistrationService, DateHelper) {
            $scope.loading = true;
            $scope.error = '';
            $scope.events = [];
            $scope.registrations = [];
            $scope.regNumberSearch = '';
            $scope.selectedCategory = 'All';
            $scope.categories = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar'];
            $scope.formatDate = DateHelper.formatReadable;

            function refreshRegistrations() {
                $scope.registrations = RegistrationService.getAll();
            }

            $scope.setCategory = function (cat) {
                $scope.selectedCategory = cat;
            };

            $scope.dashboardFilter = function (reg) {
                var catMatch = $scope.selectedCategory === 'All' || reg.eventCategory === $scope.selectedCategory;
                var q = ($scope.regNumberSearch || '').trim().toLowerCase();
                var searchMatch = !q ||
                    reg.registerNumber.toLowerCase().indexOf(q) !== -1 ||
                    reg.registrationId.toLowerCase().indexOf(q) !== -1 ||
                    reg.studentName.toLowerCase().indexOf(q) !== -1 ||
                    reg.eventName.toLowerCase().indexOf(q) !== -1;
                return catMatch && searchMatch;
            };

            $scope.cancelRegistration = function (regId) {
                if (window.confirm('Are you sure you want to cancel registration ' + regId + '?')) {
                    $scope.registrations = RegistrationService.remove(regId);
                }
            };

            $scope.getConfirmedCount = function () {
                return $scope.registrations.filter(function (r) { return r.status === 'Confirmed'; }).length;
            };

            $scope.getUpcomingCount = function () {
                return $scope.events.filter(function (e) { return !e.isPast; }).length;
            };

            refreshRegistrations();

            EventXmlService.loadEvents().then(function (data) {
                $scope.loading = false;
                $scope.events = data.events;
            }, function (errMsg) {
                $scope.loading = false;
                $scope.error = errMsg;
            });
        }
    ]);
})(window, window.angular);
