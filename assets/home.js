// place name (and its aliases) → the <details class="place-card"> of a club or spot
const places = new Map();

// Search/autocomplete records of the places.
const searchablePlaces = [];

$(document).ready(function () {
    configureBackToTopButton();
    configureCheckboxesFilteringCompetitions();
    populatePlacesMap();
    configurePlaceNameLinksToOpenPlaceInfoOverlay();
    configurePlaceSearch();
    configurePlaceCopyLinkButtons();
    configurePlaceCards();
    configureDistanceToCenter();
    configureTableCounts();
    configureNearestMetroInfo();
    configureNeighbourhoodInfo();
    fetchSchedule().finally(() => reAnchorIfUserLandedViaWeekdayHashBookmark());
    configureScheduleRefreshOnReturn();
});

function getCompetitionScheduleHtml(placeName) {
    // Add events info (tournaments, ladders, etc.) grouped by day
    const eventsByDay = new Map();
    $('#scheduleContainer li').each(function () {
        const $li = $(this);
        const hasPlaceLink = $li.find(`a[data-place]`).filter(function () {
            return $(this).attr('data-place') === placeName;
        }).length > 0;

        if (hasPlaceLink) {
            const $clonedLi = $li.clone();

            // Match the link tag and optional trailing punctuation/space.
            // The link is created as <a data-place="PlaceName">PlaceName</a>
            // We only want to remove it if it's the main place, not if it's "(at PlaceName)".
            // So we check that it's not preceded by "at " or "у ".
            const escapedPlaceName = placeName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`(?<!\\(at\\s|\\(у\\s)<a[^>]*data-place=["']${escapedPlaceName}["'][^>]*>${escapedPlaceName}</a>\\.?\\s*`, 'g');
            const htmlWithoutPlace = $clonedLi.html().replace(regex, '');
            // Events of other organizers that a place merely hosts, i.e. "Organizer" (at "Place"), are not listed as the place's own.
            if (htmlWithoutPlace === $clonedLi.html()) return;
            $clonedLi.html(htmlWithoutPlace);

            // Disable links in overlays to other overlays
            $clonedLi.find('a[data-place]').each(function () {
                $(this).replaceWith($('<span>').append($(this).text()));
            });

            // Add day of the week
            const $dayHeader = $li.closest('ul').prev('h3');
            const dayName = $dayHeader.text().trim();

            if (!eventsByDay.has(dayName)) {
                eventsByDay.set(dayName, []);
            }
            eventsByDay.get(dayName).push($clonedLi.html());
        }
    });

    if (eventsByDay.size > 0) {
        let eventsHtml = '';
        eventsByDay.forEach((dayEvents, dayName) => {
            const dayPrefix = dayName ? `<div class="place-info-overlay-event-day">${dayName}:</div>` : '';
            const itemsHtml = dayEvents.map(html => `<div class="place-info-overlay-competition">${html}</div>`).join('');
            eventsHtml += `<div class="place-info-overlay-event-group">${dayPrefix}${itemsHtml}</div>`;
        });
        const label = getCurrentLanguage() === 'en' ? 'Competition schedule' : 'Розклад змагань';

        // Use a generic class for the container to share styles
        const html = `
            <details class="competitions-details">
                <summary class="competitions-summary">
                    <span class="competitions-cell-title">${label}</span>
                </summary>
                <div class="competitions-content">
                    ${eventsHtml}
                </div>
            </details>
        `;
        return html.replace(/class="br-narrow"/g, 'style="display:none"');
    }
    return '';
}

/**
 * Fills the empty <tt>.place-schedule</tt> slot of every place card with that place's competitions.
 * The schedule changes several times a day, so this runs on every schedule fetch and is never baked into the HTML.
 */
function injectCompetitionSchedulesIntoPlaceCards() {
    $('details.place-card').each(function () {
        const $card = $(this);
        const placeName = getPlaceCardName($card);
        if (!placeName) return;

        const $slot = $card.find('.place-schedule').first();
        const scheduleHtml = getCompetitionScheduleHtml(placeName);

        // Skip identical content, so that a periodic refresh does not collapse a schedule the user has just opened.
        if ($slot.data('scheduleHtml') === scheduleHtml) return;
        $slot.data('scheduleHtml', scheduleHtml);
        $slot.html(scheduleHtml).prop('hidden', !scheduleHtml);
    });
}

// How long a rendered schedule is considered fresh when the user comes back to the tab.
const SCHEDULE_STALE_AFTER_MS = 10 * 60 * 1000;
let lastScheduleFetchAt = 0;
let scheduleFetchInFlight = false;

/**
 * There is no background polling. Instead, the schedule is fetched again when the user returns to a tab
 * (or a page restored from the back/forward cache) that has been showing it for more than 10 minutes.
 * This also refreshes the highlighted current day.
 */
function configureScheduleRefreshOnReturn() {
    function refreshIfStale() {
        if (document.visibilityState !== 'visible' || scheduleFetchInFlight) return;
        if (Date.now() - lastScheduleFetchAt < SCHEDULE_STALE_AFTER_MS) return;
        fetchSchedule();
    }

    document.addEventListener('visibilitychange', refreshIfStale);
    window.addEventListener('pageshow', event => {
        if (event.persisted) refreshIfStale();
    });
}

/**
 * (1) Fetch schedule.md,
 * (2) transform the fetched Markdown content to HTML,
 * (3) replace the initial (SEO) content of <tt>div#scheduleContainer</tt> with the HTML,
 * (4) make club names in the schedule clicky, so that they open an overlay with the club info.
 * (5) show/hide tournaments and ladders in the schedule based on the checkboxes.
 * (6) fetch and show the schedule changelog (a few dozens of the most recent changes).
 */
function fetchSchedule() {
    scheduleFetchInFlight = true;
    return fetch($('#scheduleContainer').attr('data-src') + '?cacheBuster=' + getCacheKey())
        .then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.text();
        })
        .then(data => {
            // Markdown with HTML support
            const md = window.markdownit({html: true});

            data = data.split('\n')
                .map(line => { // On narrow screens, show time and place on one line, and event description on the next.
                    return line.replace(/(^[*][^.]+[.][^.]+[.])/gm, '$1<br class="br-narrow">')
                }).join('\n');

            const html = md.render(data);

            // Minor prettification
            const $parsed = $('<div>').html(html);
            highlightTournamentTiers($parsed);
            $parsed.find('[style=""]').removeAttr('style');

            $('#scheduleContainer').html($parsed.html());

            makeClubNamesInTheScheduleClicky();
            highlightToday();
            updateTournamentsVisibility();
            updateOtherCompetitionsVisibility();
            injectCompetitionSchedulesIntoPlaceCards();
            lastScheduleFetchAt = Date.now();
            $('#schedule_error').hide();
            try {
                fetchChangelog();
            } catch (e) {
                console.error('Failed to fetch changelog:', e);
            }
        })
        .catch(err => {
            const d = new Date();
            const s = formatDate(d);
            $('#schedule_error_time').html(s);
            $('#schedule_error').show();
            console.log(err);
        })
        .finally(() => {
            scheduleFetchInFlight = false;
        });
}

/**
 * Returns a timestamp-based number to use in a URL to make sure a cached resource
 * is used for no more than <tt>ttlMs<tt> milliseconds.
 */
function getCacheKey(ttlMs = 1000 * 60) {
    return Math.floor(Date.now() / ttlMs);
}

function configureBackToTopButton() {
    const backToTop = $("#backToTop");
    function showOrHideBackToTop() {
        $(document).scrollTop() > 300 ? backToTop.show() : backToTop.hide();
    }
    $(window).scroll(function(){
        showOrHideBackToTop();
    });
    showOrHideBackToTop();
}

// localStorage can be unavailable or throw (private windows, blocked site data): the flags then simply do not persist.
function getStoredFlag(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}

function setStoredFlag(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
}

function removeStoredFlag(key) {
    try { localStorage.removeItem(key); } catch (e) { /* storage unavailable */ }
}

function configureCheckboxesFilteringCompetitions() {
    if (getStoredFlag('state_showTournaments') === 'off' && getStoredFlag('state_showOtherCompetitions') === 'off') {
        // A totally empty schedule on page load would have confused the user
        removeStoredFlag('state_showTournaments');
        removeStoredFlag('state_showOtherCompetitions');
    }
    let $showTournaments = $('#showTournaments');
    $showTournaments.prop('checked', getStoredFlag('state_showTournaments') !== 'off');
    $showTournaments.click(updateTournamentsVisibility);
    let $showOtherCompetitions = $('#showOtherCompetitions');
    $showOtherCompetitions.prop('checked', getStoredFlag('state_showOtherCompetitions') !== 'off');
    $showOtherCompetitions.click(updateOtherCompetitionsVisibility);
}

function updateTournamentsVisibility() {
    const visible = $('#showTournaments').prop('checked');
    setStoredFlag('state_showTournaments', visible ? 'on' : 'off');
    $('#scheduleContainer > ul > li')
        .filter((_, el) => isTournament($(el)))
        .toggle(visible);
}

function updateOtherCompetitionsVisibility() {
    const visible = $('#showOtherCompetitions').prop('checked');
    setStoredFlag('state_showOtherCompetitions', visible ? 'on' : 'off');
    $('#scheduleContainer > ul > li')
        .filter((_, el) => !isTournament($(el)))
        .toggle(visible);
}

function isTournament($item) {
    const tournamentKeywords = ['tournament', 'турнір', 'кубок', 'cup', 'чемпіонат', 'championship'];
    return tournamentKeywords.some(word => $item.text().toLowerCase().includes(word));
}

function highlightToday() {
    const dayIds = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const todayId = dayIds[new Date().getDay()];
    $('#scheduleContainer h3').each(function () {
        const $h3 = $(this);
        const $ul = $h3.next('ul');
        if (this.id === todayId) {
            $h3.addClass('today');
            $ul.addClass('today');
        } else {
            $h3.removeClass('today');
            $ul.removeClass('today');
        }
    });
    $('#daysOfWeek li a').each(function () {
        const $a = $(this);
        if ($a.attr('data-day') === todayId) {
            $a.addClass('today');
        } else {
            $a.removeClass('today');
        }
    })
}

function reAnchorIfUserLandedViaWeekdayHashBookmark() {
    let hashValue = window.location.hash.slice(1);
    if (['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].includes(hashValue)) {
        document.getElementById(hashValue)?.scrollIntoView({ behavior: 'instant' });
    }
}

/**
 * In each text node in the schedule, convert the first occurrence of the club name into a link,
 * e.g., Orion will become <a data-place="Orion">Orion</a>.
 */
function makeClubNamesInTheScheduleClicky() {
    $('#scheduleContainer > ul > li').each(function () {
        function processNode() {
            if (this.nodeType === Node.TEXT_NODE) {
                let node = this;

                // Keep replacing the earliest match until none remain in this text node
                while (true) {
                    const text = node.nodeValue;
                    let bestIndex = Infinity;
                    let bestName = null;

                    for (const placeName of places.keys()) {
                        const idx = text.indexOf("\"" + placeName + "\"");
                        if (idx !== -1) {
                            if (idx < bestIndex) {
                                bestIndex = idx;
                                bestName = placeName;
                            } else if (idx === bestIndex && bestName && placeName.length > bestName.length) {
                                // tie at the same position: prefer the longer name
                                bestName = placeName;
                            }
                        }
                    }

                    if (bestName == null) break; // no more matches in this node

                    const beforeNode = document.createTextNode(text.slice(0, bestIndex));
                    const $link = $(`<a data-place="${bestName}">${bestName}</a>`);
                    const afterNode = document.createTextNode(text.slice(bestIndex + bestName.length + 2));

                    $(node).replaceWith(
                        beforeNode,
                        $link[0],
                        afterNode
                    );

                    // continue scanning the remaining text
                    node = afterNode;
                }
            } else if (this.nodeType === Node.ELEMENT_NODE) {
                // Avoid re-linking inside existing links
                if (this.tagName !== 'A') {
                    $(this).contents().each(processNode);
                }
            }
        }

        $(this).contents().each(processNode);
    });
}

// -----------------------------------------------------------------------------
// Place lookup and schedule overlays
// -----------------------------------------------------------------------------

function populatePlacesMap() {
    const placeRegistry = Array.isArray(window.PLACE_ALIASES) ? window.PLACE_ALIASES : [];
    const placeBySearchText = new Map();

    placeRegistry.forEach(place => {
        getPlaceSearchTexts(place).forEach(text => {
            const normalized = normalizeSearchText(text);
            if (normalized) placeBySearchText.set(normalized, place);
        });
    });

    $('details.place-card').each(function () {
        const $card = $(this);
        const name = getPlaceCardName($card);
        if (!name) return;

        const id = this.id;
        if (!id) {
            console.warn(`Place card "${name}" has no id`);
            return;
        }

        const type = $card.closest('#t_clubs').length ? 'club' : 'spot';
        const matchedAlias = placeBySearchText.get(normalizeSearchText(id)) || placeBySearchText.get(normalizeSearchText(name));

        places.set(name, $card);

        if (matchedAlias) {
            getPlaceSearchTexts(matchedAlias).forEach(alias => {
                if (alias) places.set(alias, $card);
            });
        }

        const currentLang = getCurrentLanguage();
        const title = matchedAlias?.title?.[currentLang] || matchedAlias?.title?.uk || matchedAlias?.title?.en || name;
        const displayDetail = type === 'club'
            ? getPlaceAddressText($card)
            : $card.find('.place-description').first().text().replace(/\s+/g, ' ').trim();

        searchablePlaces.push({
            id,
            type,
            title,
            nameVariants: [
                name,
                title,
                matchedAlias?.title?.uk,
                matchedAlias?.title?.en,
                ...(matchedAlias?.aliases || []),
                ...(matchedAlias?.keywords || [])
            ].filter(Boolean),
            displayDetail,
            neighbourhood: matchedAlias?.neighbourhood?.[currentLang] || '',
            searchText: [
                name,
                $card.text(),
                matchedAlias ? getPlaceSearchTexts(matchedAlias).join(' ') : '',
                // The neighbourhood line is added to the card later, and may be the only place that names the town.
                matchedAlias?.neighbourhood?.[getCurrentLanguage()],
                // Stations within a short walk, so that a search by a station finds the places near it.
                getNearbyMetroSearchText($card)
            ].filter(Boolean).join(' ')
        });
    });

    warnAboutMissingPlaceAliases(placeRegistry);
}

function getPlaceCardName($card) {
    const $summary = $card.children('summary').clone();
    $summary.find('.place-distance, .place-tables, .place-neighbourhood-hint').remove();
    return $summary.text().trim();
}

function getPlaceAddressText($card) {
    const $address = $card.find('.place-address').first().clone();
    $address.find('.place-label').remove();
    return $address.text().replace(/\s+/g, ' ').trim();
}

function configurePlaceNameLinksToOpenPlaceInfoOverlay() {
    const animationDuration = 100;
    const placeInfoOverlay = $('#placeInfoOverlay');

    function closePlaceInfoOverlay() {
        placeInfoOverlay.fadeOut(animationDuration);
        $('#placeInfoOverlayBackdrop').fadeOut(animationDuration);
    }

    // Show overlay near the clicked place name
    $(document).on('click', 'a[data-place]', function (e) {
        e.preventDefault();
        const placeName = $(this).data('place');
        const $card = places.get(placeName);
        if ($card) {
            // Create backdrop if it doesn't exist
            if ($('#placeInfoOverlayBackdrop').length === 0) {
                $('<div id="placeInfoOverlayBackdrop"></div>').appendTo('body');
            }
            $('#placeInfoOverlayBackdrop').fadeIn(animationDuration);

            // The overlay shows a live copy of the card body, so it includes the schedule injected into the card.
            const $body = $card.children('.detail-body').clone().addClass('place-info-overlay-body');

            // Disable links in overlays to other overlays
            $body.find('a[data-place]').each(function () {
                $(this).replaceWith($('<span data-place="">').append($(this).text()));
            });
            $body.find('.competitions-details').removeAttr('open');

            const $title = $('<div class="place-info-overlay-title"></div>')
                .append($('<span></span>').text(getPlaceCardName($card)))
                .append('<button type="button" class="place-info-overlay-close" aria-label="Close">×</button>');

            placeInfoOverlay.empty().append($title, $body);

            // Position overlay below the clicked link and aligned with the schedule container
            const scheduleContainer = $('#scheduleContainer');
            placeInfoOverlay.css({
                top: $(this).offset().top + $(this).outerHeight() + 5,
                left: scheduleContainer.offset().left,
                'max-width': scheduleContainer.outerWidth() + 'px'
            }).fadeIn(animationDuration);
        } else {
            console.warn(`No place card found for place name "${placeName}"`);
        }
    });

    // Hide overlay when clicking its close button
    placeInfoOverlay.on('click', '.place-info-overlay-close', function () {
        closePlaceInfoOverlay();
    });

    // Hide overlay when clicking outside it or on backdrop
    $(document).on('click', function (e) {
        const $triggerLink = $(e.target).closest('a[data-place]');
        const isBackdrop = $(e.target).is('#placeInfoOverlayBackdrop');

        if (
            isBackdrop || (
            !placeInfoOverlay.is(e.target) &&              // not clicking directly on overlay
            placeInfoOverlay.has(e.target).length === 0 && // not clicking inside overlay
            !$triggerLink.length)                          // not clicking on 'a[data-place]' link
        ) {
            closePlaceInfoOverlay();
        }
    });

    // Hide overlay on Escape key press
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' || e.keyCode === 27) {
            closePlaceInfoOverlay();
        }
    });

}

// -----------------------------------------------------------------------------
// Distance and direction from a reference point (Right Bank: Maidan; Left Bank: Livoberezhna metro)
// -----------------------------------------------------------------------------

// Each Area measures from its own reference point.
// The names are in the genitive (uk) and after "from" (en).
const DISTANCE_REFERENCES = {
    'right-bank': {
        point: {lat: 50.4501, lng: 30.5234}, // Maidan Nezalezhnosti
        name: {uk: 'Майдану Незалежності', en: 'Maidan Nezalezhnosti'}
    },
    'left-bank': {
        point: {lat: 50.45167, lng: 30.59833}, // Livoberezhna metro station (see assets/metro.js)
        name: {uk: 'метро «Лівобережна»', en: 'Livoberezhna metro station'}
    }
};
const METRO_ROUTE_OVERHEAD = 1.2;
const DISTANCE_OVERHEAD = 1.2;

function getDistanceBetweenKm(lat1, lng1, lat2, lng2) {
    const rad = deg => deg * Math.PI / 180;
    const dLat = rad(lat2 - lat1), dLng = rad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(a));
}

// An arrow pointing up (north); it is rotated to the bearing.
const DIRECTION_ARROW_SVG = '<svg class="place-direction" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0.5 L7.6 3.1 L6.9 3.8 L5.6 2.5 V10 H4.4 V2.5 L3.1 3.8 L2.4 3.1 Z"/></svg>';
const COMPASS_NAMES = {
    uk: ['на північ', 'на північний схід', 'на схід', 'на південний схід', 'на південь', 'на південний захід', 'на захід', 'на північний захід'],
    en: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']
};

/** The compass bearing in degrees (0 = north, 90 = east) from the reference point to the place. */
function getBearingFrom(origin, lat, lng) {
    const rad = deg => deg * Math.PI / 180;
    const dLng = rad(lng - origin.lng);
    const y = Math.sin(dLng) * Math.cos(rad(lat));
    const x = Math.cos(rad(origin.lat)) * Math.sin(rad(lat)) - Math.sin(rad(origin.lat)) * Math.cos(rad(lat)) * Math.cos(dLng);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

/** The coordinates in the card's first directions link, or null if it has none. */
function getCardCoordinates($card) {
    const href = $card.find('a[href*="destination="]').first().attr('href') || '';
    const match = href.match(/destination=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    return match ? {lat: parseFloat(match[1]), lng: parseFloat(match[2])} : null;
}

function formatDistance(km) {
    const uk = isUkrainian();
    // Always kilometers, so that the values are easy to scan; never below 0.1.
    const value = Math.max(km, 0.1).toFixed(1);
    return uk ? `${value.replace('.', ',')} км` : `${value} km`;
}

/**
 * Adds a small distance and a direction arrow to the cards of Right Bank and
 * Left Bank places, measured from that Area's reference point.
 * Cards stay where they are; the distances are hidden until the user turns the toggle on.
 * The distance is a straight line, computed from the coordinates of the card's directions link.
 */
function getPlaceRegistryEntry(id) {
    const registry = Array.isArray(window.PLACE_ALIASES) ? window.PLACE_ALIASES : [];
    return registry.find(entry => entry.id === id);
}

function configureDistanceToCenter() {
    $('#clubs-right-bank, #spots-right-bank, #clubs-left-bank, #spots-left-bank').find('details.place-card').each(function () {
        const $card = $(this);
        const reference = DISTANCE_REFERENCES[$card.closest('.places-area').attr('id').replace(/^(clubs|spots)-/, '')];
        const name = reference.name[getCurrentLanguage()];

        // A place that does not publish its location can carry a precomputed distanceKm in places.js instead.
        // Such a place has no direction either.
        let km = getPlaceRegistryEntry($card.attr('id'))?.distanceKm;
        let bearing = null;
        if (!Number.isFinite(km)) {
            const coordinates = getCardCoordinates($card);
            if (!coordinates) return;
            km = getDistanceBetweenKm(reference.point.lat, reference.point.lng, coordinates.lat, coordinates.lng);
            bearing = getBearingFrom(reference.point, coordinates.lat, coordinates.lng);
        }
        // Nobody travels in a straight line; stored distances are straight lines too.
        km *= DISTANCE_OVERHEAD;
        const text = formatDistance(km);
        const lang = getCurrentLanguage();
        const direction = bearing === null ? '' : COMPASS_NAMES[lang][Math.round(bearing / 45) % 8];

        $('<span class="place-distance" role="img" data-nosnippet></span>')
            .attr('aria-label', `${text} ${isUkrainian() ? 'від' : 'from'} ${name}` + (direction ? `, ${direction}` : ''))
            .attr('title', direction ? `${direction} ${isUkrainian() ? 'від' : 'of'} ${name}` : null)
            .append($('<span class="place-distance-km"></span>').text(text),
                $(DIRECTION_ARROW_SVG).toggleClass('unknown', bearing === null)
                    .css('transform', `rotate(${Math.round(bearing ?? 0)}deg)`))
            .prependTo($card.children('summary')); // before the name, so that it floats to the right of the first line
    });

    // Each Area has its own checkbox and its own stored state: a control under a heading applies to that Area only.
    $('.places-distance-checkbox').each(function () {
        const $checkbox = $(this);
        const $area = $checkbox.closest('.places-area');
        const key = 'state_showDistance' + ($area.closest('#t_clubs').length ? 'Clubs' : 'Spots')
            + ($area.attr('id').endsWith('left-bank') ? 'Left' : '');
        const apply = on => {
            $checkbox.prop('checked', on);
            $area.toggleClass('show-distance', on);
        };
        apply(getStoredFlag(key) === 'on');
        $checkbox.on('change', function () {
            const on = $checkbox.prop('checked');
            apply(on);
            setStoredFlag(key, on ? 'on' : 'off');
        });
    });
}

/**
 * Adds a "Neighbourhood: ..." line (from places.js, optional per place) right after the address, above the metro line.
 */
function configureNeighbourhoodInfo() {
    const lang = getCurrentLanguage();
    const label = isUkrainian() ? 'Місцевість:' : 'Neighbourhood:';

    $('details.place-card').each(function () {
        const $card = $(this);
        const name = getPlaceRegistryEntry($card.attr('id'))?.neighbourhood?.[lang];
        if (!name) return;

        const $line = $('<p class="place-neighbourhood"></p>')
            .append($('<span class="place-label"></span>').text(label), document.createTextNode(' ' + name));
        // The same name under the place name while the card is collapsed (CSS hides it when open).
        $('<span class="place-neighbourhood-hint" data-nosnippet></span>').text(name).appendTo($card.children('summary'));
        const $body = $card.children('.detail-body');
        const $address = $body.children('.place-address');
        if ($address.length) {
            $address.after($line);
        } else {
            $body.prepend($line);
        }
    });
}

/**
 * Adds a "Metro: <nearest station>, ~<distance>" line to the body of every card that has coordinates.
 * The distance is a straight line, so it is shown as approximate. Stations come from assets/metro.js.
 */
/** Appends "[line badges] Station, ~distance"; the badge colors are the metro line colors (M1, M2, M3). */
function appendMetroStation($line, station, km, lang) {
    // The badges and the first word of the name sit in one no-wrap span, so a line never breaks right after a badge.
    const text = km === null ? station[lang] : `${station[lang]}, ~${formatDistance(km)}`;
    const firstSpace = text.search(/\s/);
    const $head = $('<span class="metro-head"></span>');
    for (const line of station.lines || []) {
        $head.append($('<span class="metro-badge"></span>').addClass('metro-m' + line).attr('title', 'M' + line).attr('data-line', line)); // the digit is drawn by CSS, so it is not copied with the name
    }
    $head.append(document.createTextNode(firstSpace === -1 ? text : text.slice(0, firstSpace)));
    $line.append($head);
    if (firstSpace !== -1) $line.append(document.createTextNode(text.slice(firstSpace)));
}

/**
 * Shows the number of tables at the end of each card's summary row, so that places can be compared at a glance.
 * The number is read from the card's own "Tables: N." sentence (the single source of truth): a range stays a range,
 * and a sentence that lists several halls ("6 (Yurivka) / 7 (Hatne)") becomes the range of its numbers.
 * A card without that sentence gets an empty, invisible slot, so that the columns stay aligned.
 */
function configureTableCounts() {
    const label = isUkrainian() ? 'Столів' : 'Tables';
    $('details.place-card').each(function () {
        const $card = $(this);
        const sentence = $card.find('.place-description').first().text().match(/(?:Столів|Tables):\s*([^.]*)/);
        const numbers = (sentence?.[1].match(/\d+/g) || []).map(Number);
        if (!numbers.length) {
            // Keep the column: an empty slot, so that the distance of such a card lines up with the others.
            $('<span class="place-tables empty" aria-hidden="true" data-nosnippet></span>').prependTo($card.children('summary'));
            return;
        }
        const min = Math.min(...numbers), max = Math.max(...numbers);
        const text = min === max ? String(min) : `${min}–${max}`;

        $('<span class="place-tables" role="img" data-nosnippet></span>')
            .attr('aria-label', `${label}: ${text}`)
            .attr('title', `${label}: ${text}`)
            .append($('<span class="table-top"></span>').append($('<span></span>').text(text)))
            .prependTo($card.children('summary')); // before the distance, so that it is the rightmost item
    });
}

// A station within this distance counts as close enough for the place search to find the place by it.
const METRO_SEARCH_MAX_KM = 1.0;

/**
 * The metro stations shown on a place card, as [{station, km}] (km is null when it cannot be known).
 * places.js can list the stations people realistically use (metro: [{station, km?}], first = main, by English name)
 * where the nearest one is not it, with the real walking or riding distance as km. They are chosen by hand,
 * because hills make a distance alone a poor guide. Without km, the distance is computed (with overhead) if the
 * place has coordinates, and left out otherwise; a place that hides its location needs the list to get a line.
 */
function getPlaceMetroEntries($card, stations) {
    const coordinates = getCardCoordinates($card);
    let listed = (getPlaceRegistryEntry($card.attr('id'))?.metro || [])
        .map(item => ({station: stations.find(station => station.en === item.station), km: item.km > 0 ? item.km : null}))
        .filter(item => item.station);
    if (!listed.length) {
        if (!coordinates) return [];
        let nearest = null, nearestKm = Infinity;
        for (const station of stations) {
            const km = getDistanceBetweenKm(coordinates.lat, coordinates.lng, station.lat, station.lng);
            if (km < nearestKm) {
                nearest = station;
                nearestKm = km;
            }
        }
        listed = [{station: nearest, km: null}];
    }
    // Nobody travels in a straight line, so a computed distance gets an overhead; an explicit one does not.
    return listed.map(({station, km}) => ({
        station,
        km: km === null && coordinates
            ? getDistanceBetweenKm(coordinates.lat, coordinates.lng, station.lat, station.lng) * METRO_ROUTE_OVERHEAD
            : km
    }));
}

/**
 * Names of the stations a place should be found by in the search: those shown on its card within
 * METRO_SEARCH_MAX_KM, and any other station that close by computed distance.
 */
function getNearbyMetroSearchText($card) {
    const stations = Array.isArray(window.METRO_STATIONS) ? window.METRO_STATIONS : [];
    const near = new Map();
    getPlaceMetroEntries($card, stations).forEach(({station, km}) => {
        if (km !== null && km <= METRO_SEARCH_MAX_KM) near.set(station, km);
    });
    const coordinates = getCardCoordinates($card);
    if (coordinates) {
        for (const station of stations) {
            const km = getDistanceBetweenKm(coordinates.lat, coordinates.lng, station.lat, station.lng) * METRO_ROUTE_OVERHEAD;
            if (km <= METRO_SEARCH_MAX_KM && !near.has(station)) near.set(station, km);
        }
    }
    // Only the page's own language: other-language aliases are curated per place, not a general rule.
    const lang = getCurrentLanguage();
    return [...near.keys()].map(station => station[lang]).join(' ');
}

function configureNearestMetroInfo() {
    const stations = Array.isArray(window.METRO_STATIONS) ? window.METRO_STATIONS : [];
    if (!stations.length) return;

    const lang = getCurrentLanguage();
    const label = isUkrainian() ? 'Метро:' : 'Metro:';

    $('details.place-card').each(function () {
        const $card = $(this);
        const listed = getPlaceMetroEntries($card, stations);
        if (!listed.length) return;

        const $line = $('<p class="place-metro"></p>')
            .append($('<span class="place-label"></span>').text(label + ' '));
        listed.forEach(({station, km}, index) => {
            if (index) $line.append(document.createTextNode('; '));
            appendMetroStation($line, station, km, lang);
        });

        // The same name under the place name while the card is collapsed (CSS hides it when open).
        $('<span class="place-neighbourhood-hint" data-nosnippet></span>').text(name).appendTo($card.children('summary'));
        const $body = $card.children('.detail-body');
        const $address = $body.children('.place-address');
        if ($address.length) {
            $address.after($line);
        } else {
            $body.prepend($line);
        }
    });
}

// -----------------------------------------------------------------------------
// Place search (autocomplete) and the per-card "copy link" button
// -----------------------------------------------------------------------------

// How many matches the search dropdown lists; a note says when there are more.
const PLACE_SEARCH_MAX_RESULTS = 12;
// Of those, how many go to clubs when there are plenty of both clubs and spots.
const PLACE_SEARCH_MAX_CLUBS = 8;
// Shorter queries match only at the start of a word.
const PLACE_SEARCH_MID_WORD_MIN_LENGTH = 4;

function configurePlaceSearch() {
    const $search = $('#placeSearchInput');
    if (!$search.length || !$.ui || !$.ui.autocomplete) return;

    const labels = getPlaceLinkLabels();

    $search.autocomplete({
        minLength: 1,
        delay: 60,
        source: function (request, response) {
            const query = normalizeSearchText(request.term);
            if (!query) {
                response([]);
                return;
            }

            const matches = searchablePlaces
                .map(place => ({place, score: getPlaceMatchScore(place, query)}))
                .filter(match => match.score > 0 && document.getElementById(match.place.id))
                .sort((a, b) => b.score - a.score || a.place.title.localeCompare(b.place.title));

            // Clubs get most of the slots (they matter more than spots); leftover slots of a short type go to the other.
            const types = ['club', 'spot'];
            const byType = Object.fromEntries(types.map(type => [type, matches.filter(match => match.place.type === type)]));
            const clubCount = Math.min(byType.club.length,
                Math.max(PLACE_SEARCH_MAX_CLUBS, PLACE_SEARCH_MAX_RESULTS - byType.spot.length));
            const quota = {club: clubCount, spot: Math.min(byType.spot.length, PLACE_SEARCH_MAX_RESULTS - clubCount)};
            const shown = types.flatMap(type => byType[type].slice(0, quota[type]));
            const results = [];

            // Clubs, then spots (each by relevance); both headings always show, with the number of matches in the group.
            [['club', labels.clubs], ['spot', labels.spots]].forEach(([type, heading]) => {
                const total = matches.filter(match => match.place.type === type).length;
                results.push({heading: `${heading} (${total})`});
                shown.filter(match => match.place.type === type).forEach(match => results.push({
                    label: match.place.title,
                    value: match.place.title,
                    place: match.place
                }));
            });

            // Non-selectable note rows: nothing found, or some matches left out.
            if (!matches.length) {
                results.push({note: labels.noResults});
            } else if (matches.length > shown.length) {
                results.push({note: labels.someOmitted(shown.length, matches.length)});
            }

            response(results);
        },
        open: function () {
            $(this).autocomplete('widget').outerWidth($(this).outerWidth());
        },
        select: function (event, ui) {
            event.preventDefault();
            if (!ui.item.place) return;
            $search.val(ui.item.place.title);
            history.replaceState(null, '', '#' + ui.item.place.id);
            revealPlace(ui.item.place.id);
        },
        focus: function (event, ui) {
            event.preventDefault();
            if (!ui.item.place) return;
            $search.val(ui.item.place.title);
        }
    }).autocomplete('instance')._renderItem = function (ul, item) {
        // "ui-widget-header" rows are skipped by the menu: not focusable, not selectable.
        if (item.heading) {
            return $('<li class="ui-widget-header place-search-heading">').text(item.heading).appendTo(ul);
        }
        if (item.note) {
            return $('<li class="ui-widget-header place-search-note">').text(item.note).appendTo(ul);
        }

        const place = item.place;
        const meta = [place.neighbourhood, place.displayDetail].filter(Boolean).join(' — ');

        return $('<li>')
            .append(
                $('<div class="place-search-result">')
                    .append(highlightMatch($('<span class="place-search-result-title">'), place.title, $search.val()))
                    .append($('<span class="place-search-result-meta">').text(meta))
            )
            .appendTo(ul);
    };
}

/**
 * Fills $element with the text, the first literal occurrence of the query wrapped in <mark>.
 * Matches that only hold after normalization (accents, aliases, other fields) are left unmarked.
 */
function highlightMatch($element, text, query) {
    const needle = String(query || '').trim().toLowerCase();
    const lower = text.toLowerCase();
    let index = -1;
    if (needle && lower.length === text.length) {
        // Prefer an occurrence at the start of a word; one inside a word only for longer queries.
        for (let i = lower.indexOf(needle); i >= 0; i = lower.indexOf(needle, i + 1)) {
            if (i === 0 || !/[\p{L}\p{N}]/u.test(lower[i - 1])) {
                index = i;
                break;
            }
        }
        if (index < 0 && needle.length >= PLACE_SEARCH_MID_WORD_MIN_LENGTH) index = lower.indexOf(needle);
    }
    if (index < 0) return $element.text(text);
    return $element.append(
        document.createTextNode(text.slice(0, index)),
        $('<mark>').text(text.slice(index, index + needle.length)),
        document.createTextNode(text.slice(index + needle.length))
    );
}

/**
 * Adds a "Copy link" button to the body of every card, above its schedule (the overlay clones the body, so it gets the button too).
 */
function configurePlaceCopyLinkButtons() {
    const labels = getPlaceLinkLabels();

    $('details.place-card').each(function () {
        const $card = $(this);
        const $button = $('<button type="button" class="place-copy-link"></button>')
            .attr('data-place-id', $card.attr('id'))
            .text(labels.copyLink);
        const $row = $('<p class="place-copy-link-row"></p>').append($button);
        // Before the schedule, which bleeds to the card edge (negative margins) and must stay last.
        const $body = $card.children('.detail-body');
        const $schedule = $body.children('.place-schedule');
        if ($schedule.length) {
            $schedule.before($row);
        } else {
            $body.append($row);
        }
    });

    $(document).on('click', '.place-copy-link', function () {
        const url = makePlaceUrl($(this).attr('data-place-id'));
        const $button = $(this);
        copyTextToClipboard(url).then(copied => showCopyResult($button, copied, url, labels));
    });
}

function makePlaceUrl(placeId) {
    const url = new URL(window.location.href);
    url.hash = placeId;
    return url.toString();
}

function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopyText(text));
    }
    return Promise.resolve(fallbackCopyText(text));
}

function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        return document.execCommand('copy');
    } catch (e) {
        return false;
    } finally {
        document.body.removeChild(textarea);
    }
}

// Feedback sits on the button itself; on failure the URL is shown next to it to copy by hand.
function showCopyResult($button, copied, url, labels) {
    const $row = $button.closest('.place-copy-link-row');
    $row.find('.place-copy-link-fallback').remove();
    clearTimeout($button.data('resetTimeout'));
    if (copied) {
        $button.text(labels.copied);
    } else {
        $button.text(labels.copyFailed);
        $row.append($('<input type="text" readonly class="place-copy-link-fallback">').val(url));
        $row.find('.place-copy-link-fallback').trigger('focus').trigger('select');
    }
    $button.data('resetTimeout', setTimeout(() => {
        $button.text(labels.copyLink);
        if (copied) return;
        $row.find('.place-copy-link-fallback').remove();
    }, copied ? 2000 : 8000));
}

/**
 * Opens the card of the place, scrolls to it, and briefly flashes its summary.
 */
function revealPlace(placeId) {
    const card = document.getElementById(placeId);
    if (!card || !card.matches('details.place-card')) return false;

    card.open = true;
    card.scrollIntoView({block: 'start'});

    if (document.activeElement && document.activeElement !== document.body) {
        document.activeElement.blur();
    }

    card.classList.remove('place-flash');
    void card.offsetWidth; // Force reflow to restart the animation.
    card.classList.add('place-flash');
    return true;
}

function revealPlaceFromLocationHash() {
    if (!location.hash.startsWith('#place-')) return;
    try {
        revealPlace(decodeURIComponent(location.hash.slice(1)));
    } catch (e) {
        console.warn('Cannot open the place from the URL hash', e);
    }
}

/**
 * Wires the 'Expand all' / 'Collapse all' buttons of the places sections, and the #place-... deep links.
 */
function configurePlaceCards() {
    $(document).on('click', '.places-expand-all', function () {
        $(this).closest('.places-section').find('details.place-card').prop('open', true);
    });
    $(document).on('click', '.places-collapse-all', function () {
        $(this).closest('.places-section').find('details.place-card').prop('open', false);
    });

    revealPlaceFromLocationHash();
    $(window).on('hashchange', revealPlaceFromLocationHash);
}

function getPlaceMatchScore(place, normalizedQuery) {
    const title = normalizeSearchText(place.title);
    const nameVariants = (place.nameVariants || []).map(normalizeSearchText).filter(Boolean);
    const detail = normalizeSearchText(place.displayDetail);
    const full = normalizeSearchText(place.searchText);

    if (title === normalizedQuery) return 1000;
    if (nameVariants.some(name => name === normalizedQuery)) return 980;

    if (title.startsWith(normalizedQuery)) return 900;
    if (nameVariants.some(name => name.startsWith(normalizedQuery))) return 880;

    // A query starting a word counts; one inside a word ("орі" in "територій") only from MID_WORD_MIN_LENGTH characters, and ranks lower.
    const midWord = normalizedQuery.length >= PLACE_SEARCH_MID_WORD_MIN_LENGTH;
    if (startsAWord(title, normalizedQuery)) return 800;
    if (nameVariants.some(name => startsAWord(name, normalizedQuery))) return 780;

    if (detail.startsWith(normalizedQuery)) return 700;
    if (startsAWord(detail, normalizedQuery)) return 650;

    if (startsAWord(full, normalizedQuery)) return 500;

    if (midWord) {
        if (title.includes(normalizedQuery)) return 450;
        if (nameVariants.some(name => name.includes(normalizedQuery))) return 440;
        if (detail.includes(normalizedQuery)) return 430;
        if (full.includes(normalizedQuery)) return 400;
    }

    return 0;
}

// Normalized text turns punctuation into spaces, so a word starts at the beginning or after a space.
function startsAWord(normalizedText, normalizedQuery) {
    return normalizedText.startsWith(normalizedQuery) || normalizedText.includes(' ' + normalizedQuery);
}

function getPlaceSearchTexts(place) {
    return [
        place.id,
        place.title?.uk,
        place.title?.en,
        ...(place.aliases || []),
        ...(place.keywords || [])
    ].filter(Boolean);
}

function normalizeSearchText(text) {
    return String(text || '')
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[’ʼ`´]/g, "'")
        .replace(/[№#]/g, ' ')
        .replace(/[.,;:()[\]{}"“”«»!?/\\|+_=*~^$@]/g, ' ')
        .replace(/[-–—]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function makePlaceId(name) {
    const transliterated = String(name || '')
        .toLowerCase()
        .replace(/['’ʼ`´]/g, '')
        .replace(/є/g, 'ye')
        .replace(/ї/g, 'yi')
        .replace(/й/g, 'y')
        .replace(/ю/g, 'yu')
        .replace(/я/g, 'ya')
        .replace(/ж/g, 'zh')
        .replace(/х/g, 'kh')
        .replace(/ц/g, 'ts')
        .replace(/ч/g, 'ch')
        .replace(/ш/g, 'sh')
        .replace(/щ/g, 'shch')
        .replace(/а/g, 'a')
        .replace(/б/g, 'b')
        .replace(/в/g, 'v')
        .replace(/г/g, 'h')
        .replace(/ґ/g, 'g')
        .replace(/д/g, 'd')
        .replace(/е/g, 'e')
        .replace(/з/g, 'z')
        .replace(/и/g, 'y')
        .replace(/і/g, 'i')
        .replace(/к/g, 'k')
        .replace(/л/g, 'l')
        .replace(/м/g, 'm')
        .replace(/н/g, 'n')
        .replace(/о/g, 'o')
        .replace(/п/g, 'p')
        .replace(/р/g, 'r')
        .replace(/с/g, 's')
        .replace(/т/g, 't')
        .replace(/у/g, 'u')
        .replace(/ф/g, 'f')
        .replace(/ь/g, '');

    const slug = transliterated
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    return 'place-' + slug;
}

function warnAboutMissingPlaceAliases(aliases) {
    if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;

    const missing = aliases.filter(place => !document.getElementById(place.id));
    if (missing.length) {
        console.warn('Places from assets/places.js missing from this page:', missing.map(place => place.id));
    }
}

function getCurrentLanguage() {
    return isUkrainian() ? 'uk' : 'en';
}

function getPlaceLinkLabels() {
    return isUkrainian()
        ? {
            copyLink: '🔗 Копіювати посилання',
            copied: '✓ Посилання скопійовано',
            copyFailed: 'Не вдалося скопіювати',
            clubs: 'Клуби',
            spots: 'Майданчики',
            noResults: 'Нічого не знайдено — спробуйте інший запит',
            someOmitted: (shown, total) => `Показано ${shown} із ${total} — уточніть запит`
        }
        : {
            copyLink: '🔗 Copy link',
            copied: '✓ Link copied',
            copyFailed: 'Copy failed',
            clubs: 'Clubs',
            spots: 'Spots',
            noResults: 'Nothing found — try another query',
            someOmitted: (shown, total) => `Showing ${shown} of ${total} — refine your query`
        };
}

// -----------------------------------------------------------------------------
// Utilities
// -----------------------------------------------------------------------------

function formatDate(d) {
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function escapeHtml(text) {
    return $('<div>').text(text).html();
}

function escapeHtmlAttr(text) {
    return $('<textarea />').text(text).val();
}

function isUkrainian() {
    return document.documentElement.lang === 'uk';
}
