/**
 * CampusConnect - AngularJS 1.x Application Module & Shared Services
 * ------------------------------------------------------------
 * Integrates:
 *  - AngularJS 1.x module ('campusConnectApp')
 *  - EventXmlService (bridges CampusAjax XMLHttpRequest -> AngularJS $q)
 *  - RegistrationService (bridges CampusRegistration localStorage -> AngularJS)
 *  - Custom category filter & DHTML navigation helpers
 */
(function (window, angular) {
    'use strict';

    var app = angular.module('campusConnectApp', []);

    /**
     * Service that loads and caches campus events from xml/events.xml via AJAX.
     */
    app.factory('EventXmlService', ['$q', '$rootScope', function ($q, $rootScope) {
        var cachedData = null;

        return {
            loadEvents: function (forceRefresh) {
                var deferred = $q.defer();

                if (cachedData && !forceRefresh) {
                    deferred.resolve(cachedData);
                    return deferred.promise;
                }

                window.CampusAjax.fetchEvents({
                    onSuccess: function (parsed) {
                        cachedData = parsed;
                        $rootScope.$applyAsync(function () {
                            deferred.resolve(parsed);
                        });
                    },
                    onError: function (errorMessage) {
                        $rootScope.$applyAsync(function () {
                            deferred.reject(errorMessage);
                        });
                    }
                });

                return deferred.promise;
            },
            getEventById: function (events, id) {
                if (!events || !id) return null;
                for (var i = 0; i < events.length; i++) {
                    if (events[i].id === id) {
                        return events[i];
                    }
                }
                return null;
            }
        };
    }]);

    /**
     * Service wrapping localStorage student registration operations.
     */
    app.factory('RegistrationService', function () {
        return {
            getAll: function () {
                return window.CampusRegistration.getAllRegistrations();
            },
            submit: function (form, eventObj) {
                return window.CampusRegistration.submitRegistration(form, eventObj);
            },
            find: function (query) {
                return window.CampusRegistration.findByRegisterOrId(query);
            },
            remove: function (registrationId) {
                return window.CampusRegistration.removeRegistration(registrationId);
            }
        };
    });

    /**
     * Custom AngularJS filter to filter events by category ('All' shows everything).
     */
    app.filter('eventCategory', function () {
        return function (events, category) {
            if (!events) return [];
            if (!category || category === 'All') {
                return events;
            }
            return events.filter(function (evt) {
                return evt.category.toLowerCase() === category.toLowerCase();
            });
        };
    });

    /**
     * Helper to format YYYY-MM-DD into readable date parts for DHTML & Schedule.
     */
    app.factory('DateHelper', function () {
        var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return {
            formatReadable: function (dateStr) {
                if (!dateStr) return '';
                var parts = dateStr.split('-');
                if (parts.length !== 3) return dateStr;
                var mIdx = parseInt(parts[1], 10) - 1;
                return MONTHS[mIdx] + ' ' + parts[2] + ', ' + parts[0];
            },
            getMonthShort: function (dateStr) {
                if (!dateStr) return '';
                var parts = dateStr.split('-');
                if (parts.length !== 3) return '';
                return MONTHS[parseInt(parts[1], 10) - 1] || '';
            },
            getDay: function (dateStr) {
                if (!dateStr) return '';
                var parts = dateStr.split('-');
                return parts.length === 3 ? parts[2] : '';
            },
            getQueryParam: function (name) {
                var params = new URLSearchParams(window.location.search);
                return params.get(name) || '';
            }
        };
    });
})(window, window.angular);
