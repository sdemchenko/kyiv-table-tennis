document.addEventListener('DOMContentLoaded', () => {
    const clubsTable = document.getElementById('t_clubs'); // the section holding the club cards
    if (!clubsTable) return;

    const isEn = getCurrentLanguage() === 'en';

    const socialDomains = [
        't.me', 'facebook.com', 'instagram.com',
        'youtube.com', 'tiktok.com', 'viber.com'
    ];
    const internalDomains = [window.location.hostname, 'tabletennis.kyiv.ua'];
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const items = [];

    clubsTable.querySelectorAll('details.place-card').forEach((row) => {
        const summary = row.querySelector(':scope > summary')?.cloneNode(true);
        summary?.querySelectorAll('.place-distance, .place-tables').forEach((el) => el.remove());
        const name = summary?.textContent.trim();
        const addressEl = row.querySelector('.place-address')?.cloneNode(true); // absent for places without an address
        const descriptionEl = row.querySelector('.place-description');
        if (!name || !descriptionEl) return;

        // The link holds just the street address; the text around it is notes (floor, entrance, building name).
        const streetAddress = addressEl?.querySelector('a')?.textContent.trim().replace(/\s+/g, ' ') || '';
        addressEl?.querySelectorAll('.place-label').forEach((el) => el.remove());
        const addressRaw = addressEl ? addressEl.textContent.trim().replace(/\s+/g, ' ') : '';

        // Clone the description and remove coach/non-club elements marked with data-no-ld
        const cleanCell = descriptionEl.cloneNode(true);
        cleanCell.querySelectorAll('[data-no-ld], .view-place').forEach((el) => el.remove());

        const entityId = `${baseUrl}#${(row.id)}`;

        // Extract only club +380... phone numbers
        const phones = cleanCell.textContent.match(/\+380\d{9}/g) || [];
        const uniquePhones = [...new Set(phones)];

        // Extract only club website vs. social media links
        let officialUrl = null;
        const sameAs = [];

        cleanCell.querySelectorAll('a[href^="http"]').forEach((a) => {
            const href = a.href;
            try {
                const host = new URL(href).hostname.replace(/^www\./, '');
                if (internalDomains.some((d) => host.endsWith(d))) return;

                const linkLabel = a.textContent.toLowerCase();
                if (socialDomains.some((s) => host.endsWith(s))) {
                    if (!sameAs.includes(href)) sameAs.push(href);
                } else if (!officialUrl && (linkLabel.includes('вебсайт') || linkLabel.includes('website'))) {
                    officialUrl = href;
                }
            } catch (_) {}
        });

        // The address no longer repeats the town or village; places.js names it in the neighbourhood.
        const neighbourhood = (window.PLACE_ALIASES || []).find((entry) => entry.id === row.id)?.neighbourhood?.[isEn ? 'en' : 'uk'] || '';
        const localityHint = `${addressRaw} ${neighbourhood}`;
        let locality = isEn ? 'Kyiv' : 'Київ';
        if (/ірпінь|irpin/i.test(localityHint)) locality = isEn ? 'Irpin' : 'Ірпінь';
        else if (/бровари|brovary/i.test(localityHint)) locality = isEn ? 'Brovary' : 'Бровари';
        else if (/юрівка|yurivka/i.test(localityHint)) locality = isEn ? 'Yurivka' : 'Юрівка';
        else if (/крюківщина|kriukivshchyna/i.test(localityHint)) locality = isEn ? 'Kriukivshchyna' : 'Крюківщина';
        else if (/софіївська борщагівка|sofiivska borshchahivka/i.test(localityHint)) locality = isEn ? 'Sofiivska Borshchahivka' : 'Софіївська Борщагівка';

        const locationObj = {
            '@type': 'SportsActivityLocation',
            '@id': entityId,
            name: name,
            sport: 'Table Tennis'
        };

        if (addressRaw) {
            locationObj.address = {
                '@type': 'PostalAddress',
                ...(streetAddress && { streetAddress }),
                addressLocality: locality,
                addressCountry: 'UA'
            };
        }

        // Coordinates come from the card's directions link (absent for places that hide their location).
        const directionsHref = row.querySelector('a[href*="destination="]')?.getAttribute('href') || '';
        const coords = directionsHref.match(/destination=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
        if (coords) {
            locationObj.geo = {
                '@type': 'GeoCoordinates',
                latitude: Number(coords[1]),
                longitude: Number(coords[2])
            };
        }

        if (uniquePhones.length === 1) locationObj.telephone = uniquePhones[0];
        else if (uniquePhones.length > 1) locationObj.telephone = uniquePhones;

        if (officialUrl) locationObj.url = officialUrl;
        if (sameAs.length > 0) locationObj.sameAs = sameAs;

        items.push({
            '@type': 'ListItem',
            position: items.length + 1,
            item: locationObj
        });
    });

    if (items.length === 0) return;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: isEn ? 'Table Tennis Clubs in Kyiv' : 'Клуби настільного тенісу в Києві',
        description: isEn
            ? 'Directory of table tennis clubs and halls in Kyiv and suburbs.'
            : 'Довідник клубів та залів настільного тенісу в Києві та передмісті.',
        numberOfItems: items.length,
        itemListElement: items
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
});
