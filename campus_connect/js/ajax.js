/**
 * CampusConnect - AJAX & XML Parser Module
 * ------------------------------------------------------------
 * Uses XMLHttpRequest to dynamically retrieve xml/events.xml,
 * parse the XML DOM, extract event nodes, and pass structured
 * event objects to AngularJS with loading/success/error states.
 */
(function (window) {
    'use strict';

    var XML_ENDPOINT = 'xml/events.xml';

    /**
     * Safely reads the text content of a child XML tag.
     * @param {Element} parentNode
     * @param {string} tagName
     * @returns {string}
     */
    function getTagText(parentNode, tagName) {
        var nodes = parentNode.getElementsByTagName(tagName);
        if (nodes && nodes.length > 0 && nodes[0].textContent !== undefined) {
            return nodes[0].textContent.trim();
        }
        return '';
    }

    /**
     * Checks if an event date (YYYY-MM-DD) is in the past relative to today.
     * @param {string} dateStr
     * @returns {boolean}
     */
    function isDateInPast(dateStr) {
        if (!dateStr) return false;
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        var parts = dateStr.split('-');
        if (parts.length !== 3) return false;
        var eventDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        return eventDate < today;
    }

    /**
     * Parses XML Document into an array of event objects.
     * @param {Document} xmlDoc
     * @returns {{institution: string, semester: string, events: Array}}
     */
    function parseEventsXml(xmlDoc) {
        if (!xmlDoc || xmlDoc.getElementsByTagName('parsererror').length > 0) {
            throw new Error('Malformed XML document received from server.');
        }

        var root = xmlDoc.getElementsByTagName('campus_events')[0];
        if (!root) {
            throw new Error('Invalid XML structure: missing <campus_events> root element.');
        }

        var institution = root.getAttribute('institution') || 'University Campus';
        var semester = root.getAttribute('semester') || '';
        var eventNodes = root.getElementsByTagName('event');
        var events = [];

        for (var i = 0; i < eventNodes.length; i++) {
            var node = eventNodes[i];
            var dateStr = getTagText(node, 'date');
            var regStatus = getTagText(node, 'registration_status') || 'Open';
            var pastFlag = isDateInPast(dateStr) || regStatus.toLowerCase() === 'closed';

            events.push({
                id: getTagText(node, 'id'),
                name: getTagText(node, 'name'),
                category: getTagText(node, 'category'),
                date: dateStr,
                time: getTagText(node, 'time'),
                venue: getTagText(node, 'venue'),
                description: getTagText(node, 'description'),
                organizer: getTagText(node, 'organizer'),
                image: getTagText(node, 'image'),
                eligibility: getTagText(node, 'eligibility'),
                registrationStatus: pastFlag ? 'Closed' : regStatus,
                seats: parseInt(getTagText(node, 'seats'), 10) || 100,
                featured: getTagText(node, 'featured').toLowerCase() === 'true',
                isPast: isDateInPast(dateStr),
                canRegister: !pastFlag && regStatus.toLowerCase() === 'open'
            });
        }

        return {
            institution: institution,
            semester: semester,
            events: events
        };
    }

    /**
     * Fetches xml/events.xml asynchronously via XMLHttpRequest.
     * @param {Object} callbacks - { onLoading, onSuccess, onError }
     */
    function fetchEvents(callbacks) {
        var opts = callbacks || {};
        if (typeof opts.onLoading === 'function') {
            opts.onLoading();
        }

        var xhr = new XMLHttpRequest();
        // Append timestamp cache-buster so edits to XML reflect immediately
        xhr.open('GET', XML_ENDPOINT + '?t=' + new Date().getTime(), true);
        xhr.overrideMimeType('application/xml');

        xhr.onreadystatechange = function () {
            if (xhr.readyState !== 4) {
                return;
            }

            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    var xmlDoc = xhr.responseXML;
                    if (!xmlDoc && xhr.responseText) {
                        var parser = new DOMParser();
                        xmlDoc = parser.parseFromString(xhr.responseText, 'application/xml');
                    }
                    var parsed = parseEventsXml(xmlDoc);
                    if (typeof opts.onSuccess === 'function') {
                        opts.onSuccess(parsed);
                    }
                } catch (err) {
                    if (typeof opts.onError === 'function') {
                        opts.onError('Failed to parse events XML: ' + err.message);
                    }
                }
            } else {
                var msg = xhr.status === 0
                    ? 'Unable to load xml/events.xml. Please run this portal via a local HTTP server rather than file://.'
                    : 'HTTP Error ' + xhr.status + ' while loading xml/events.xml.';
                if (typeof opts.onError === 'function') {
                    opts.onError(msg);
                }
            }
        };

        xhr.onerror = function () {
            if (typeof opts.onError === 'function') {
                opts.onError('Network error while fetching xml/events.xml. Ensure the local server is running.');
            }
        };

        xhr.send();
    }

    window.CampusAjax = {
        fetchEvents: fetchEvents,
        parseEventsXml: parseEventsXml
    };
})(window);
