document.addEventListener('DOMContentLoaded', () => {
    const clubsTable = document.getElementById('t_clubs');
    if (!clubsTable) return;

    const lang = typeof getCurrentLanguage === 'function' ? getCurrentLanguage() : 'uk';
    const isEn = lang === 'en';

    const socialDomains = [
        't.me', 'facebook.com', 'instagram.com',
        'youtube.com', 'tiktok.com', 'viber.com'
    ];
    const internalDomains = [window.location.hostname, 'tabletennis.kyiv.ua'];
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const items = [];

    clubsTable.querySelectorAll('tr').forEach((row) => {
        const cells = row.querySelectorAll('td');
        if (cells.length < 3) return; // Skip header row

        const name = cells[0].textContent.trim();
        const addressRaw = cells[2].textContent.trim().replace(/\s+/g, ' ');
        if (!name) return;

        // Clone cell and remove coach/non-club elements marked with data-no-ld
        const cleanCell = cells[1].cloneNode(true);
        cleanCell.querySelectorAll('[data-no-ld], .view-place').forEach((el) => el.remove());

        const entityId = `${baseUrl}#${(row.dataset.ldId)}`;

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

        let locality = isEn ? 'Kyiv' : 'Київ';
        if (/ірпінь|irpin/i.test(addressRaw)) locality = isEn ? 'Irpin' : 'Ірпінь';
        else if (/бровари|brovary/i.test(addressRaw)) locality = isEn ? 'Brovary' : 'Бровари';
        else if (/софіївська борщагівка|sofiivska borshchahivka/i.test(addressRaw)) {
            locality = isEn ? 'Sofiivska Borshchahivka' : 'Софіївська Борщагівка';
        } else if (/крюківщина|kriukivshchyna/i.test(addressRaw)) {
            locality = isEn ? 'Kriukivshchyna' : 'Крюківщина';
        } else if (/гатне|юрівка|hatne|yurivka/i.test(addressRaw)) {
            locality = isEn ? 'Yurivka' : 'Юрівка';
        }

        const locationObj = {
            '@type': 'SportsActivityLocation',
            '@id': entityId,
            name: name,
            sport: 'Table Tennis'
        };

        if (addressRaw) {
            locationObj.address = {
                '@type': 'PostalAddress',
                streetAddress: addressRaw,
                addressLocality: locality,
                addressCountry: 'UA'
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
