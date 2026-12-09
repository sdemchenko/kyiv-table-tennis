document.addEventListener('DOMContentLoaded', () => {
    const lang = typeof getCurrentLanguage === 'function' ? getCurrentLanguage() : 'uk';
    const isEn = lang === 'en';
    const baseUrl = `${window.location.origin}${window.location.pathname}`;

    // 1. Build a lookup map of clubs from the already-injected clubs JSON-LD
    const clubLookup = new Map();
    document.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
        try {
            const data = JSON.parse(script.textContent);
            if (data['@type'] === 'ItemList' && Array.isArray(data.itemListElement)) {
                data.itemListElement.forEach((entry) => {
                    const item = entry.item;
                    if (item && item['@type'] === 'SportsActivityLocation' && item.name) {
                        clubLookup.set(item.name.toLowerCase(), {
                            '@type': 'SportsActivityLocation',
                            '@id': item['@id'],
                            name: item.name,
                            ...(item.address ? { address: item.address } : {})
                        });
                    }
                });
            }
        } catch (_) {}
    });

    // 2. Iterate over weekday IDs (monday .. sunday)
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const events = [];

    days.forEach((id) => {
        const h3 = document.getElementById(id);
        if (!h3) return;

        const schemaDay = id[0].toUpperCase() + id.slice(1);
        const dayUrl = `${baseUrl}#${id}`;

        // Find the <ul> immediately following this weekday <h3>
        let nextEl = h3.nextElementSibling;
        while (nextEl && nextEl.tagName !== 'UL' && nextEl.tagName !== 'H3' && nextEl.tagName !== 'H2') {
            nextEl = nextEl.nextElementSibling;
        }
        if (!nextEl || nextEl.tagName !== 'UL') return;

        nextEl.querySelectorAll(':scope > li').forEach((li) => {
            // Clone <li> and strip nested sub-lists (e.g., date overrides) to read the main line cleanly
            const clone = li.cloneNode(true);
            clone.querySelectorAll('ul').forEach((subUl) => subUl.remove());
            const line = clone.textContent.trim().replace(/\s+/g, ' ');

            // Match: "10:00 - 16:00. Воля. Гра на столи." or "19:00. Orion. Рейтинговий турнір 0-40."
            const match = line.match(/^(\d{2}:\d{2})(?:\s*-\s*(\d{2}:\d{2}))?\.\s*([^.]+)\.\s*(.+)$/);
            if (!match) return;

            const [, startTime, endTime, rawClub, rawDetails] = match;
            const clubLabel = rawClub.trim().replace(/^["«]|["»]$/g, '');
            const details = rawDetails.trim().replace(/\.$/, '');

            // Handle "Spin Up (у Himars)" or "Spin Up (at Himars)" -> resolve host club
            let hostName = clubLabel;
            let organizerName = null;
            const hostMatch = clubLabel.match(/^(.+?)\s*\((?:у|в|at)\s+["«]?([^"»)]+)["»]?\)$/i);
            if (hostMatch) {
                organizerName = hostMatch[1].trim();
                hostName = hostMatch[2].trim();
            }

            const matchedClub = clubLookup.get(hostName.toLowerCase());
            const locationObj = matchedClub || {
                '@type': 'SportsActivityLocation',
                name: hostName,
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: isEn ? 'Kyiv' : 'Київ',
                    addressCountry: 'UA'
                }
            };

            const eventObj = {
                '@type': 'SportsEvent',
                name: `${clubLabel} — ${details}`,
                sport: 'Table Tennis',
                url: dayUrl,
                location: locationObj,
                eventSchedule: {
                    '@type': 'Schedule',
                    repeatFrequency: 'P1W',
                    byDay: [new URL(schemaDay, 'https://schema.org').href],
                    startTime: `${startTime}:00`,
                    ...(endTime ? { endTime: `${endTime}:00` } : {}),
                    scheduleTimezone: 'Europe/Kyiv'
                }
            };

            if (organizerName) {
                eventObj.organizer = {
                    '@type': 'SportsOrganization',
                    name: organizerName
                };
            }

            events.push({
                '@type': 'ListItem',
                position: events.length + 1,
                item: eventObj
            });
        });
    });

    if (events.length === 0) return;

    const scheduleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: isEn ? 'Weekly Table Tennis Tournaments & Ladders in Kyiv' : 'Розклад щотижневих турнірів та ігор на столи в Києві',
        numberOfItems: events.length,
        itemListElement: events
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(scheduleJsonLd);
    document.head.appendChild(script);
});
