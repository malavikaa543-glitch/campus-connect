/**
 * CampusConnect - Student Registration & localStorage Persistence
 * ------------------------------------------------------------
 * Handles form validation, duplicate registration prevention,
 * unique Registration ID generation, localStorage persistence,
 * and registration status lookup.
 */
(function (window) {
    'use strict';

    var STORAGE_KEY = 'campusConnect_registrations';
    var SEEDED_KEY = 'campusConnect_seeded_v1';

    /**
     * Seed realistic sample registrations once so the dashboard and
     * status lookup are immediately demonstrable.
     */
    function ensureSeedData() {
        if (window.localStorage.getItem(SEEDED_KEY)) {
            return;
        }
        var existing = getRegistrationsRaw();
        if (existing.length === 0) {
            var sample = [
                {
                    registrationId: 'CC-2026-4812',
                    studentName: 'Aarav Sharma',
                    registerNumber: '24CS001',
                    email: 'aarav.sharma@aurora.edu',
                    department: 'Computer Science & Engineering',
                    yearOfStudy: '3rd Year',
                    phone: '9876543210',
                    eventId: 'EVT-101',
                    eventName: 'CodeSprint 24-Hour Hackathon',
                    eventCategory: 'Technical',
                    eventDate: '2026-12-12',
                    registrationDate: '2026-11-20',
                    status: 'Confirmed'
                },
                {
                    registrationId: 'CC-2026-5390',
                    studentName: 'Priya Nair',
                    registerNumber: '24EC014',
                    email: 'priya.nair@aurora.edu',
                    department: 'Electronics & Communication',
                    yearOfStudy: '2nd Year',
                    phone: '9845012345',
                    eventId: 'EVT-102',
                    eventName: 'Aurelia Cultural Fest 2026',
                    eventCategory: 'Cultural',
                    eventDate: '2026-12-18',
                    registrationDate: '2026-11-22',
                    status: 'Confirmed'
                },
                {
                    registrationId: 'CC-2026-6104',
                    studentName: 'Rohan Verma',
                    registerNumber: '24ME022',
                    email: 'rohan.verma@aurora.edu',
                    department: 'Mechanical Engineering',
                    yearOfStudy: '4th Year',
                    phone: '9731098765',
                    eventId: 'EVT-106',
                    eventName: 'RoboWars & Autonomous Bot Expo',
                    eventCategory: 'Technical',
                    eventDate: '2027-01-08',
                    registrationDate: '2026-11-25',
                    status: 'Pending'
                }
            ];
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
        }
        window.localStorage.setItem(SEEDED_KEY, 'true');
    }

    function getRegistrationsRaw() {
        try {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    function getAllRegistrations() {
        ensureSeedData();
        return getRegistrationsRaw();
    }

    function saveRegistrations(list) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    /**
     * Generates a unique Registration ID in the format CC-2026-XXXX.
     * @param {Array} existing
     * @returns {string}
     */
    function generateUniqueId(existing) {
        var year = new Date().getFullYear();
        var id;
        var tries = 0;
        do {
            var num = Math.floor(1000 + Math.random() * 9000);
            id = 'CC-' + year + '-' + num;
            tries++;
        } while (
            existing.some(function (r) { return r.registrationId === id; }) &&
            tries < 50
        );
        return id;
    }

    /**
     * Validates student registration payload.
     * @param {Object} form
     * @returns {Object} field-level errors map
     */
    function validateForm(form) {
        var errors = {};
        var name = (form.studentName || '').trim();
        var regNo = (form.registerNumber || '').trim();
        var email = (form.email || '').trim();
        var dept = (form.department || '').trim();
        var year = (form.yearOfStudy || '').trim();
        var phone = (form.phone || '').replace(/[\s\-()]/g, '');
        var eventId = (form.eventId || '').trim();

        if (name.length < 3) {
            errors.studentName = 'Please enter your full name (at least 3 characters).';
        }
        if (!/^[A-Za-z0-9\-]{4,16}$/.test(regNo)) {
            errors.registerNumber = 'Enter a valid Register Number (4-16 alphanumeric characters, e.g. 24CS105).';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            errors.email = 'Please enter a valid email address (e.g. student@college.edu).';
        }
        if (!dept) {
            errors.department = 'Please select your department.';
        }
        if (!year) {
            errors.yearOfStudy = 'Please select your year of study.';
        }
        if (!/^\d{10}$/.test(phone)) {
            errors.phone = 'Please enter a valid 10-digit mobile number.';
        }
        if (!eventId) {
            errors.eventId = 'Please select an event to register.';
        }

        return errors;
    }

    /**
     * Registers a student for an event after validation and duplicate checks.
     * @param {Object} form
     * @param {Object} eventObj
     * @returns {{success: boolean, message: string, errors?: Object, record?: Object}}
     */
    function submitRegistration(form, eventObj) {
        var errors = validateForm(form);
        if (Object.keys(errors).length > 0) {
            return {
                success: false,
                message: 'Please correct the highlighted fields before submitting.',
                errors: errors
            };
        }

        if (!eventObj) {
            return {
                success: false,
                message: 'Selected event could not be found in the XML catalog.'
            };
        }

        if (eventObj.isPast || !eventObj.canRegister) {
            return {
                success: false,
                message: 'Registration is closed for "' + eventObj.name + '" because the event is in the past or closed.'
            };
        }

        var list = getAllRegistrations();
        var normalizedRegNo = form.registerNumber.trim().toUpperCase();

        var duplicate = list.find(function (item) {
            return item.registerNumber.toUpperCase() === normalizedRegNo && item.eventId === eventObj.id;
        });

        if (duplicate) {
            return {
                success: false,
                message: 'Duplicate Registration Prevented: Register Number ' + normalizedRegNo +
                    ' is already registered for "' + eventObj.name + '" (ID: ' + duplicate.registrationId + ').'
            };
        }

        var todayIso = new Date().toISOString().slice(0, 10);
        var record = {
            registrationId: generateUniqueId(list),
            studentName: form.studentName.trim(),
            registerNumber: normalizedRegNo,
            email: form.email.trim(),
            department: form.department.trim(),
            yearOfStudy: form.yearOfStudy.trim(),
            phone: form.phone.replace(/[\s\-()]/g, ''),
            eventId: eventObj.id,
            eventName: eventObj.name,
            eventCategory: eventObj.category,
            eventDate: eventObj.date,
            registrationDate: todayIso,
            status: 'Confirmed'
        };

        list.unshift(record);
        saveRegistrations(list);

        return {
            success: true,
            message: 'Registration confirmed for "' + eventObj.name + '"!',
            record: record
        };
    }

    /**
     * Finds registrations by register number or registration ID.
     * @param {string} query
     * @returns {Array}
     */
    function findByRegisterOrId(query) {
        var q = (query || '').trim().toUpperCase();
        if (!q) return [];
        return getAllRegistrations().filter(function (r) {
            return r.registerNumber.toUpperCase() === q || r.registrationId.toUpperCase() === q;
        });
    }

    /**
     * Removes a registration by Registration ID.
     * @param {string} registrationId
     */
    function removeRegistration(registrationId) {
        var list = getAllRegistrations().filter(function (r) {
            return r.registrationId !== registrationId;
        });
        saveRegistrations(list);
        return list;
    }

    window.CampusRegistration = {
        getAllRegistrations: getAllRegistrations,
        validateForm: validateForm,
        submitRegistration: submitRegistration,
        findByRegisterOrId: findByRegisterOrId,
        removeRegistration: removeRegistration
    };
})(window);
