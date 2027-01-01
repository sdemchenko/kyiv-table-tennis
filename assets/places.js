const club = "club";
const spot = "spot";
window.PLACE_ALIASES = [
    {
        id: "place-21-craft",
        type: spot,
        title: {uk: "21 Craft", en: "21 Craft"},
        aliases: ["21 крафт"],
        metro: [{station: "Lukianivska", km: 1.4}, {station: "Universytet", km: 1.6}, {station: "Vokzalna", km: 1.7}],
        neighbourhood: {uk: "Центр (Цирк)", en: "City Center (Circus)"}
    },
    {
        id: "place-5-element",
        type: club,
        title: {uk: "5 елемент", en: "5 Element"},
        aliases: ["пʼятий елемент", "пятый элемент"],
        neighbourhood: {uk: "Рибальський острів", en: "Rybalskyi Island"}
    },
    {
        id: "place-a-30-area",
        type: club,
        title: {uk: "A-30 area", en: "A-30 area"},
        aliases: ["А 30", "А30", "А тридцять", "А тридцать"],
        neighbourhood: {uk: "Позняки", en: "Pozniaky"}
    },
    {
        id: "place-arena-sport",
        type: club,
        title: {uk: "Arena Sport", en: "Arena Sport"},
        aliases: ["Арена Спорт"],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-beresteiskyi-134",
        type: spot,
        title: {uk: "Берестейський проспект, 134", en: "Beresteiskyi Avenue, 134"},
        aliases: ["Берестейский проспект, 134", "Брест-Литовский проспект, 134"],
        address: {uk: "Берестейський проспект, 134", en: "Beresteiskyi Avenue, 134"},
        neighbourhood: {uk: "Святошин", en: "Sviatoshyn"}
    },
    {
        id: "place-barlig",
        type: club,
        title: {uk: "Барліг", en: "Barlig"},
        aliases: ["Берлога"],
        metro: [{station: "Syrets", km: 3}],
        address: {uk: "вулиця Івана Виговського, 10Ж", en: "Ivana Vyhovskoho Street, 10Ж"},
        neighbourhood: {uk: "Сирець (Сирецькі сади)", en: "Syrets (Syretski Sady)"}
    },
    {
        id: "place-breiks",
        type: club,
        title: {uk: "Брейкс", en: "Breiks"},
        aliases: ["Breaks", "Київська Русь", "Киевская Русь", "Ruthenia"],
        neighbourhood: {uk: "Оболонь", en: "Obolon"}
    },
    {
        id: "place-club-17",
        type: club,
        title: {uk: "Club 17", en: "Club 17"},
        aliases: ["Клаб 17", "Клуб 17"],
        neighbourhood: {uk: "Ірпінь", en: "Irpin"}
    },
    {
        id: "place-dbk-3",
        type: club,
        title: {uk: "Спорткомплекс ДБК-3", en: "DBK-3 Sports Complex"},
        aliases: [],
        address: {uk: "вулиця Олега Афанаса, 1", en: "1 Oleha Afanasa Street"},
        neighbourhood: {uk: "Відрадний (Пост-Волинський)", en: "Vidradnyi (Post-Volynskyi)"}
    },
    {
        id: "place-dbk-4",
        type: club,
        title: {uk: "Спорткомплекс ДБК-4", en: "DBK-4 Sports Complex"},
        aliases: [],
        metro: [{station: "Minska", km: 3.2}],
        address: {uk: "вулиця Сімʼї Кульженків, 13", en: "13 Simi Kulzhenkiv Street"},
        neighbourhood: {uk: "Мінський масив", en: "Minskyi Masyv"}
    },
    {
        id: "place-drahomanov-university-sports-complex",
        type: club,
        title: {uk: "Спорткомплекс УДУ", en: "Drahomanov University Sports Complex"},
        aliases: ["Dragomanov", "Тургенєвська", "Тургеневская", "НПУ", "національний педагогічний університет Драгоманова",
            "український державний університет імені Михайла Драгоманова", "Университет Драгоманова",
            "Национальный педагогический университет Драгоманова",
            "Украинский государственный университет имени Михаила Драгоманова", "Спорткомплекс УГУ"],
        neighbourhood: {uk: "Центр (Цирк)", en: "City Center (Circus)"}
    },
    {
        id: "place-gourmet",
        type: club,
        title: {uk: "Гурман", en: "Gourmet"},
        aliases: ["Gurman", "Поділ"],
        neighbourhood: {uk: "Поділ (підніжжя Юрковиці)", en: "Podil (foot of Yurkovytsia)"}
    },
    {
        id: "place-grand-prix",
        type: club,
        title: {uk: "Grand-Prix", en: "Grand-Prix"},
        aliases: ["Гран-Прі", "ГранПрі", "Гран-При", "ГранПри"],
        neighbourhood: {uk: "Центр (Паньківщина)", en: "City Center (Pankivshchyna)"}
    },
    {
        id: "place-gymmaxx",
        type: club,
        title: {uk: "Gymmaxx", en: "Gymmaxx"},
        aliases: ["Джиммакс", "Джим макс"],
        neighbourhood: {uk: "Звіринець (Новопечерські Липки)", en: "Zvirynets (Novopecherski Lypky)"}
    },
    {
        id: "place-himars",
        type: club,
        title: {uk: "Himars", en: "Himars"},
        aliases: ["Хаймарс", "Хімарс", "Химарс", "Давід", "Давид", "David", "Більшовик", "Большевик"],
        neighbourhood: {uk: "Шулявка", en: "Shuliavka"}
    },
    {
        id: "place-holosiiv",
        type: club,
        title: {uk: "Голосіїв", en: "Holosiiv"},
        aliases: ["Holosiiv", "Голосеево"],
        neighbourhood: {uk: "Голосіїв", en: "Holosiiv"}
    },
    {
        id: "place-holosiivsky-park",
        type: spot,
        title: {uk: "Голосіївський парк", en: "Holosiivsky Park"},
        aliases: ["Голосеевский парк", "Рильського", "Holosiivsky Park"],
        address: {uk: "Голосіївський парк", en: "Holosiivsky Park"},
        neighbourhood: {uk: "Голосіїв", en: "Holosiiv"}
    },
    {
        id: "place-hvylovyi",
        type: spot,
        title: {uk: "Хвильовий", en: "Khvylʹovyy"},
        aliases: ["HVLV", "Hvylovyi", "Khvylʹovyy", "Хвылевой"],
        address: {uk: "Верхній Вал 18", en: "Verkhnii Val 18"},
        neighbourhood: {uk: "Поділ", en: "Podil"}
    },
    {
        id: "place-hydropark-venice-beach",
        type: spot,
        title: {uk: "Гідропарк - біля пляжу \"Венеція\"", en: "Hydropark - near Venice Beach"},
        aliases: ["Гидропарк", "Гидропарк - возле пляжа Венеция", "Гидропарк у пляжа Венеция"],
        neighbourhood: {uk: "Долобецький острів", en: "Dolobetskyi Island"}
    },
    {
        id: "place-hydropark-veterans",
        type: spot,
        title: {uk: "Гідропарк - за кортами великого тенісу", en: "Hydropark - behind lawn tennis courts"},
        aliases: ["ветеранський", "veterans", "Гидропарк", "Гидропарк - за кортами большого тенниса",
            "Гидропарк за кортами большого тенниса"],
        neighbourhood: {uk: "Венеційський острів", en: "Venetsiiskyi Island"}
    },
    {
        id: "place-kink",
        type: spot,
        title: {uk: "Kink Bar", en: "Kink Bar"},
        aliases: ["Кінк Бар", "Кинк Бар"],
        neighbourhood: {uk: "Поділ", en: "Podil"}
    },
    {
        id: "place-kmshvsm-arena",
        type: club,
        title: {uk: "Манеж КМШВСМ", en: "KMShVSM Arena"},
        aliases: ["Легкоатлетичний манеж", "Track and Field Arena", "Athletics Arena", "Легкоатлетический манеж"],
        metro: [{station: "Livoberezhna", km: 4.0}],
        neighbourhood: {uk: "Березняки", en: "Berezniaky"}
    },
    {
        id: "place-knuba",
        type: club,
        title: {uk: "Настільний теніс у КНУБА", en: "Table Tennis at KNUBA"},
        aliases: ["Університет будівництва i архітектури", "Настольный теннис в КНУБА",
            "Университет строительства и архитектуры"],
        metro: [{station: "Vokzalna", km: 3.5}],
        neighbourhood: {uk: "Соломʼянка", en: "Solomianka"}
    },
    {
        id: "place-kolorit",
        type: club,
        title: {uk: "Колорит", en: "Kolorit"},
        aliases: [],
        neighbourhood: {uk: "Дарницька площа", en: "Darnytska Square"}
    },
    {
        id: "place-kutt",
        type: club,
        title: {uk: "KUTT", en: "KUTT"},
        aliases: ["КУТТ", "Кут"],
        metro: [{station: "Kontraktova Ploshcha"}, {station: "Zoloti Vorota"}],
        neighbourhood: {uk: "Центр (Львівська площа)", en: "City Center (Lvivska Square)"}
    },
    {
        id: "place-kyiv-mohyla-academy",
        type: spot,
        title: {uk: "Києво-Могилянська академія", en: "Kyiv-Mohyla Academy"},
        aliases: ["Киево-Могилянская академия"],
        neighbourhood: {uk: "Поділ", en: "Podil"}
    },
    {
        id: "place-leader-rc",
        type: club,
        title: {uk: "Лідер (КМП)", en: "Leader (RC)"},
        aliases: ["Лідер КМП", "Leader RC", "Lider", "Лидер"],
        metro: [{station: "Minska", km: 7.1}, {station: "Nyvky", km: 7.2}, {station: "Syrets", km: 8.1}],
        address: {uk: "проспект Гонгадзе, 32Г", en: "32Г Honhadze Avenue"},
        neighbourhood: {uk: "Виноградар", en: "Vynohradar"}
    },
    {
        id: "place-leader-sports-school",
        type: club,
        title: {uk: "Лідер (ДЮСШ)", en: "Leader (Sports School)"},
        aliases: ["Лідер ДЮСШ", "Leader Sports School", "Lider", "Лидер"],
        metro: [{station: "Sviatoshyn", km: 3.4}],
        address: {uk: "вулиця Коласа, 15Б", en: "15B Kolasa Street"},
        neighbourhood: {uk: "Микільська Борщагівка", en: "Mykilska Borshchahivka"}
    },
    {
        id: "place-master",
        type: club,
        title: {uk: "Мастер", en: "Master"},
        aliases: ["Майстер"],
        neighbourhood: {uk: "Центр (Вокзальна / Галицька площа)", en: "City Center (Vokzalna / Halytska Square)"}
    },
    {
        id: "place-nau-sports-complex",
        type: club,
        title: {uk: "Спорткомплекс НАУ", en: "NAU Sports Complex"},
        aliases: ["Авиационный университет", "Национальный авиационный университет"],
        metro: [{station: "Shuliavska", km: 3.2}],
        neighbourhood: {uk: "Відрадний", en: "Vidradnyi"}
    },
    {
        id: "place-orion",
        type: club,
        title: {uk: "Orion", en: "Orion"},
        aliases: ["Orion Sport", "Оріон Спорт", "Орион", "Орион Спорт"],
        metro: [{station: "Chernihivska", km: 7.6}, {station: "Pochaina", km: 10}],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-parkovo-syretska-12a",
        type: spot,
        title: {uk: "вулиця Парково-Сирецька, 12А", en: "Parkovo-Syretska Street, 12A"},
        aliases: ["улица Парково-Сырецкая, 12А"],
        address: {uk: "вулиця Парково-Сирецька, 12А", en: "Parkovo-Syretska Street, 12А"},
        neighbourhood: {uk: "Сирець", en: "Syrets"}
    },
    {
        id: "place-pechersk",
        type: club,
        title: {uk: "Печерськ", en: "Pechersk"},
        aliases: ["Кловська", "Klovska", "Печерск", "Кловская"],
        metro: [{station: "Pecherska", km: 0.2}],
        neighbourhood: {uk: "Печерськ (Клов)", en: "Pechersk (Klov)"}
    },
    {
        id: "place-ping-pong-point",
        type: club,
        title: {uk: "Ping Pong Point", en: "Ping Pong Point"},
        aliases: ["Пінг Понг Пойнт", "ПінгПонг", "Пинг Понг", "ПингПонг"],
        neighbourhood: {uk: "Осокорки", en: "Osokorky"}
    },
    {
        id: "place-pingspace",
        type: club,
        title: {uk: "PingSpace", en: "PingSpace"},
        aliases: ["Грейт", "Пингспейс"],
        metro: [{station: "Osokorky"}],
        neighbourhood: {uk: "Березняки", en: "Berezniaky"}
    },
    {
        id: "place-podacha-9",
        type: club,
        title: {uk: "Podacha#9", en: "Podacha#9"},
        aliases: ["Подача 9"],
        metro: [{station: "Pecherska"}, {station: "Palats Ukraina"}],
        neighbourhood: {uk: "Печерськ", en: "Pechersk"}
    },
    {
        id: "place-podolskiy",
        type: club,
        title: {uk: "Podolskiy", en: "Podolskiy"},
        aliases: ["Подольський", "Поділ"],
        neighbourhood: {uk: "Поділ", en: "Podil"}
    },
    {
        id: "place-pokolinnia",
        type: club,
        title: {uk: "Покоління", en: "Pokolinnia"},
        aliases: ["Поколение"],
        metro: [{station: "Sviatoshyn", km: 4.5}],
        neighbourhood: {uk: "Микільська Борщагівка (швидкісний трамвай)", en: "Mykilska Borshchahivka (high-speed tram)"}
    },
    {
        id: "place-pulse",
        type: club,
        title: {uk: "Pulse", en: "Pulse"},
        aliases: ["Пульс", "Палс"],
        metro: [{station: "Vokzalna", km: 5.2}, {station: "Lukianivska", km: 6.2}, {station: "Kontraktova Ploshcha", km: 8.0}],
        neighbourhood: {uk: "Чоколівка", en: "Chokolivka"}
    },
    {
        id: "place-quiks",
        type: club,
        title: {uk: "Quiks", en: "Quiks"},
        aliases: ["Квікс", "Куікс", "Квикс", "Куикс"],
        neighbourhood: {uk: "Соломʼянка", en: "Solomianka"}
    },
    {
        id: "place-raketka",
        type: club,
        title: {uk: "Ракетка", en: "Raketka"},
        aliases: [],
        metro: [{station: "Livoberezhna", km: 4.0}],
        neighbourhood: {uk: "Березняки", en: "Berezniaky"}
    },
    {
        id: "place-raketnik",
        type: club,
        title: {uk: "Raketnik", en: "Raketnik"},
        aliases: ["Ракетник"],
        neighbourhood: {uk: "Ірпінь", en: "Irpin"}
    },
    {
        id: "place-revutskoho",
        type: club,
        title: {uk: "Настільний теніс на Ревуцького", en: "Table Tennis at Revutskoho"},
        aliases: ["Гага", "Ґаґа", "Gaga", "Настольный теннис на Ревуцкого"],
        neighbourhood: {uk: "Харківський масив", en: "Kharkivskyi Masyv"}
    },
    {
        id: "place-rsp",
        type: club,
        title: {uk: "RSP", en: "RSP"},
        aliases: ["РСП", "Кіото", "Kioto", "Kyoto", "Киото"],
        metro: [{station: "Lisova", km: 0.7}],
        neighbourhood: {uk: "Лісовий масив", en: "Lisovyi Masyv"}
    },
    {
        id: "place-rudnytskoho",
        type: club,
        title: {uk: "Настільний теніс на Рудницького", en: "Table Tennis at Rudnytskoho"},
        aliases: ["Настольный теннис на Рудницкого"],
        neighbourhood: {uk: "Теремки-2", en: "Teremky-2"}
    },
    {
        id: "place-samosad",
        type: spot,
        title: {uk: "Парк Самосад", en: "Samosad Park"},
        aliases: ["Спаська 13", "Спасская 13", "Spaska 13"],
        neighbourhood: {uk: "Поділ", en: "Podil"}
    },
    {
        id: "place-sc-gatne",
        type: club,
        title: {uk: "SC Gatne", en: "SC Gatne"},
        aliases: ["Гатне", "Hatne", "Sport Club Gatne", "Sports Club Gatne", "Спортклуб Gatne", "Спорт клуб Gatne", "Гатное"],
        neighbourhood: {uk: "Юрівка і Гатне", en: "Yurivka and Hatne"}
    },
    {
        id: "place-setka-cup",
        type: club,
        title: {uk: "Setka Cup", en: "Setka Cup"},
        aliases: ["Сітка Кап", "Сетка Кап"],
        distanceKm: 5.6,
        metro: [{station: "Shuliavska", km: 0.6}],
        neighbourhood: {uk: "Шулявка", en: "Shuliavka"}
    },
    {
        id: "place-solomyanka",
        type: club,
        title: {uk: "Соломʼянка", en: "Solomyanka"},
        aliases: ["Солом'янка", "Solomianka", "Соломенка"],
        metro: [{station: "Vokzalna", km: 3.2}],
        neighbourhood: {uk: "Солом'янка", en: "Solomyanka"}
    },
    {
        id: "place-spin-up",
        type: club,
        title: {uk: "Spin Up", en: "Spin Up"},
        aliases: ["Спін Ап", "СпінАп", "SpinUp", "Спин Ап", "СпинАп"],
        neighbourhood: {uk: "Шулявка і Соломʼянка", en: "Shuliavka and Solomianka"},
        distanceKm: 5.1,
        metro: [{station: "Shuliavska", km: 0.8}, {station: "Vasylkivska", km: 1.8}]
    },
    {
        id: "place-sports-school-21",
        type: club,
        title: {uk: "ДЮСШ №21", en: "Sports School #21"},
        aliases: ["ДЮСШ 21", "Sports School 21", "ДВРЗ", "Спортшкола 21"],
        metro: [{station: "Chernihivska", km: 5.7}],
        neighbourhood: {uk: "ДВРЗ", en: "DVRZ"}
    },
    {
        id: "place-sports-school-23",
        type: club,
        title: {uk: "ДЮСШ №23", en: "Sports School #23"},
        aliases: ["ДЮСШ 23", "Sports School 23", "Маяковського", "Спортшкола 23"],
        metro: [{station: "Chernihivska", km: 6.2}, {station: "Pochaina", km: 9.1}],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-sports-school-brovary",
        type: club,
        title: {uk: "ДЮСШ (Бровари)", en: "Sports School (Brovary)"},
        aliases: ["ДЮСШ (Бровары)", "ДЮСШ Бровары", "Бровары"],
        neighbourhood: {uk: "Бровари", en: "Brovary"}
    },
    {
        id: "place-start",
        type: club,
        title: {uk: "Старт", en: "Start"},
        aliases: [],
        neighbourhood: {uk: "Шулявка / Лук'янівка (на межі)", en: "Shuliavka / Lukianivka (border)"}
    },
    {
        id: "place-telbin",
        type: spot,
        title: {uk: "Озеро Тельбін", en: "Tel'bin Lake"},
        aliases: ["Озеро Тельбин", "Telbin"],
        metro: [{station: "Livoberezhna", km: 4.0}],
        neighbourhood: {uk: "Березняки", en: "Berezniaky"}
    },
    {
        id: "place-tennis-room-1",
        type: club,
        title: {uk: "Tennis Room 1", en: "Tennis Room 1"},
        aliases: ["Теніс Рум 1", "Теннис Рум 1"],
        metro: [{station: "Zhytomyrska", km: 9.6}],
        neighbourhood: {uk: "Софіївська Борщагівка", en: "Sofiivska Borshchahivka"}
    },
    {
        id: "place-tennis-room-2",
        type: club,
        title: {uk: "Tennis Room 2", en: "Tennis Room 2"},
        aliases: ["Теніс Рум 2", "Теннис Рум 2"],
        metro: [{station: "Akademmistechko", km: 8}, {station: "Teremky", km: 8.6}],
        neighbourhood: {uk: "Софіївська Борщагівка", en: "Sofiivska Borshchahivka"}
    },
    {
        id: "place-tennis-room-3",
        type: club,
        title: {uk: "Tennis Room 3", en: "Tennis Room 3"},
        aliases: ["Теніс Рум 3", "Теннис Рум 3"],
        metro: [{station: "Akademmistechko", km: 8.8}, {station: "Ipodrom", km: 12}],
        neighbourhood: {uk: "Софіївська Борщагівка", en: "Sofiivska Borshchahivka"}
    },
    {
        id: "place-tennis-room-4",
        type: club,
        title: {uk: "Tennis Room 4", en: "Tennis Room 4"},
        aliases: ["Теніс Рум 4", "Теннис Рум 4"],
        neighbourhood: {uk: "Ірпінь", en: "Irpin"}
    },
    {
        id: "place-tennis-room-5",
        type: club,
        title: {uk: "Tennis Room 5", en: "Tennis Room 5"},
        aliases: ["Теніс Рум 5", "Теннис Рум 5"],
        metro: [{station: "Lukianivska", km: 1.7}],
        neighbourhood: {uk: "Лук'янівка / Татарка (на межі)", en: "Lukianivka / Tatarka (border)"}
    },
    {
        id: "place-tennis-room-6",
        type: club,
        title: {uk: "Tennis Room 6", en: "Tennis Room 6"},
        aliases: ["Теніс Рум 6", "Теннис Рум 6"],
        metro: [{station: "Ipodrom", km: 6.8}, {station: "Beresteiska"}],
        neighbourhood: {uk: "Південна Борщагівка", en: "Pivdenna Borshchahivka"}
    },
    {
        id: "place-tennis-room-7",
        type: club,
        title: {uk: "Tennis Room 7", en: "Tennis Room 7"},
        aliases: ["Теніс Рум 7", "Теннис Рум 7"],
        metro: [{station: "Ipodrom", km: 8}, {station: "Akademmistechko"}],
        neighbourhood: {uk: "Софіївська Борщагівка", en: "Sofiivska Borshchahivka"}
    },
    {
        id: "place-teremky",
        type: club,
        title: {uk: "Teremky", en: "Teremky"},
        aliases: ["Теремки"],
        neighbourhood: {uk: "Теремки", en: "Teremky"}
    },
    {
        id: "place-toni-tops",
        type: club,
        title: {uk: "Toni-Tops", en: "Toni-Tops"},
        aliases: ["Тоні-Топс", "ТоніТопс", "Тони-Топс", "ТониТопс"],
        neighbourhood: {uk: "Крюківщина (біля Вишневого)", en: "Kriukivshchyna (near Vyshneve)"}
    },
    {
        id: "place-top-spin-brovary",
        type: club,
        title: {uk: "Top Spin (Бровари)", en: "Top Spin (Brovary)"},
        aliases: ["Топ Спін Бровари", "Топ Спин Бровары"],
        neighbourhood: {uk: "Бровари", en: "Brovary"}
    },
    {
        id: "place-tt-republic",
        type: club,
        title: {uk: "TT Republic", en: "TT Republic"},
        aliases: ["Республіка", "ТТ Репаблік", "Республика", "ТТ Репаблик"],
        neighbourhood: {uk: "Теремки", en: "Teremky"}
    },
    {
        id: "place-tviy-tennis",
        type: club,
        title: {uk: "Tviy Tennis", en: "Tviy Tennis"},
        aliases: ["Твій Теніс", "Варшавський квартал", "Твой Теннис"],
        metro: [{station: "Syrets", km: 6.5}, {station: "Nyvky", km: 6.5}, {station: "Minska", km: 6.5}],
        neighbourhood: {uk: "Виноградар", en: "Vynohradar"}
    },
    {
        id: "place-tviy-tennis-plus",
        type: club,
        title: {uk: "Tviy Tennis+", en: "Tviy Tennis+"},
        aliases: ["Твій Теніс+", "Твій Теніс Плюс", "Твой Теннис+", "Твой Теннис Плюс"],
        metro: [{station: "Syrets", km: 4.8}, {station: "Nyvky"}, {station: "Minska"}],
        neighbourhood: {uk: "Виноградар", en: "Vynohradar"}
    },
    {
        id: "place-tvoya-podacha",
        type: club,
        title: {uk: "Твоя подача", en: "Tvoya Podacha"},
        aliases: ["ВДНХ", "VDNH"],
        metro: [{station: "Vystavkovyi Tsentr", km: 0.8}],
        address: {uk: "32 павільйон ВДНГ", en: "Pavilion 32 of VDNG"},
        neighbourhood: {uk: "ВДНГ", en: "VDNG"}
    },
    {
        id: "place-vdng-urban-park",
        type: spot,
        title: {uk: "Урбан-парк ВДНГ", en: "VDNG Urban-Park"},
        aliases: ["ВДНХ", "VDNH"],
        metro: [{station: "Vystavkovyi Tsentr", km: 0.8}],
        address: {uk: "ВДНГ", en: "VDNG"},
        neighbourhood: {uk: "ВДНГ", en: "VDNG"}
    },
    {
        id: "place-volia",
        type: club,
        title: {uk: "Воля", en: "Volia"},
        aliases: ["Перова"],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-bulvar-mykoly-rudenka-14d",
        type: spot,
        title: {uk: "бульвар Миколи Руденка, 14Д", en: "Mykoly Rudenka Boulevard, 14D"},
        aliases: ["бульвар Николая Руденко, 14Д"],
        metro: [{station: "Sviatoshyn", km: 4.5}],
        neighbourhood: {uk: "Микільська Борщагівка (швидкісний трамвай)", en: "Mykilska Borshchahivka (high-speed tram)"}
    },
    {
        id: "place-bulvar-verkhovnoyi-rady-19b",
        type: spot,
        title: {uk: "бульвар Верховної Ради, 19Б", en: "Verkhovnoi Rady Boulevard, 19B"},
        aliases: ["бульвар Верховной Рады, 19Б"],
        neighbourhood: {uk: "Соцмісто", en: "Sotsmisto"}
    },
    {
        id: "place-dniprovska-naberezhna-2",
        type: spot,
        title: {uk: "Дніпровська набережна, 2", en: "Dniprovska Embankment, 2"},
        aliases: ["Днепровская набережная, 2"],
        neighbourhood: {uk: "Березняки", en: "Berezniaky"}
    },
    {
        id: "place-halaktyka-zhk",
        type: spot,
        title: {uk: "Галактика, ЖК", en: "Galaktyka, Residential Complex"},
        aliases: ["ЖК Галактика"],
        neighbourhood: {uk: "Лівобережний масив", en: "Livoberezhnyi Neighborhood"}
    },
    {
        id: "place-kafe-kashtan",
        type: spot,
        title: {uk: "Кафе \"Каштан\"", en: "\"Kashtan\" coffeehouse"},
        aliases: [],
        neighbourhood: {uk: "Центр (Золоті ворота)", en: "City Center (Zoloti Vorota)"}
    },
    {
        id: "place-kurenivskyy-park",
        type: spot,
        title: {uk: "Куренівський парк", en: "Kurenivsky Park"},
        aliases: ["Куреневский парк"],
        neighbourhood: {uk: "Куренівка", en: "Kurenivka"}
    },
    {
        id: "place-kvitnevyy-provulok-1b",
        type: spot,
        title: {uk: "Квітневий провулок, 1Б", en: "Kvitnevyy Lane, 1B"},
        aliases: ["Апрельский переулок, 1Б"],
        metro: [{station: "Syrets", km: 6.5}, {station: "Nyvky", km: 6.5}, {station: "Minska", km: 6.5}],
        neighbourhood: {uk: "Виноградар", en: "Vynohradar"}
    },
    {
        id: "place-ministerskyy-klub",
        type: spot,
        title: {uk: "Міністерський клуб", en: "Ministersky Club"},
        aliases: ["Министерский клуб"],
        neighbourhood: {uk: "Мінський масив", en: "Minskyi Masyv"}
    },
    {
        id: "place-ozero-radunka",
        type: spot,
        title: {uk: "Озеро Радунка", en: "Radunka Lake"},
        aliases: [],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-park-kioto",
        type: spot,
        title: {uk: "Парк Кіото", en: "Kyoto Park"},
        aliases: ["Парк Киото"],
        neighbourhood: {uk: "Лісовий масив (метро Чернігівська)", en: "Lisovyi Neighborhood (Chernihivska metro)"}
    },
    {
        id: "place-park-natalka",
        type: spot,
        title: {uk: "Парк Наталка", en: "Natalka Park"},
        aliases: [],
        neighbourhood: {uk: "Оболонь", en: "Obolon"}
    },
    {
        id: "place-park-paradzhanova",
        type: spot,
        title: {uk: "Парк Параджанова", en: "Paradzhanova Park"},
        aliases: [],
        metro: [{station: "Vokzalna", km: 2.2}],
        neighbourhood: {uk: "Чоколівка", en: "Chokolivka"}
    },
    {
        id: "place-park-partyzanskoyi-slavy",
        type: spot,
        title: {uk: "Парк Партизанської Слави", en: "Partisan Glory Park"},
        aliases: ["Парк Партизанской Славы"],
        neighbourhood: {uk: "Нова Дарниця", en: "Nova Darnytsia"}
    },
    {
        id: "place-park-peremoha-brovary",
        type: spot,
        title: {uk: "Парк Перемога (Бровари)", en: "Peremoha Park (Brovary)"},
        aliases: ["Парк Победа (Бровары)"],
        neighbourhood: {uk: "Бровари", en: "Brovary"}
    },
    {
        id: "place-park-peremoha-kyyiv",
        type: spot,
        title: {uk: "Парк Перемога (Київ)", en: "Peremoha Park (Kyiv)"},
        aliases: ["Парк Победа (Киев)", "Парк Победа"],
        neighbourhood: {uk: "метро Дарниця", en: "Darnytsia metro"}
    },
    {
        id: "place-park-sovky",
        type: spot,
        title: {uk: "Парк Совки", en: "Sovky Park"},
        aliases: [],
        metro: [{station: "Sviatoshyn", km: 3}],
        neighbourhood: {uk: "Совки", en: "Sovky"}
    },
    {
        id: "place-park-veselka",
        type: spot,
        title: {uk: "Парк Веселка", en: "Veselka Park"},
        aliases: ["Парк Радуга"],
        metro: [{station: "Nyvky"}, {station: "Syrets"}],
        neighbourhood: {uk: "Нивки", en: "Nyvky"}
    },
    {
        id: "place-politekhnichnyy-provulok-3",
        type: spot,
        title: {uk: "Політехнічний провулок, 3", en: "Politekhnichnyi Lane, 3"},
        aliases: ["Политехнический переулок, 3"],
        neighbourhood: {uk: "Лукʼянівка", en: "Lukianivka"}
    },
    {
        id: "place-prospekt-chervonoyi-kalyny-14-13",
        type: spot,
        title: {uk: "проспект Червоної Калини, 14/13", en: "Chervonoi Kalyny Avenue, 14/13"},
        aliases: ["проспект Красной Калины, 14/13"],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-prospekt-chervonoyi-kalyny-1a-bilya-parkovky",
        type: spot,
        title: {uk: "проспект Червоної Калини, 1А — біля парковки", en: "Chervonoi Kalyny Avenue, 1A — next to the parking lot"},
        aliases: ["проспект Красной Калины, 1А — возле парковки"],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-prospekt-chervonoyi-kalyny-1a-u-dvori",
        type: spot,
        title: {uk: "проспект Червоної Калини, 1А — у дворі", en: "Chervonoi Kalyny Avenue, 1A — in the courtyard"},
        aliases: ["проспект Красной Калины, 1А — во дворе"],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-prospekt-chervonoyi-kalyny-21b",
        type: spot,
        title: {uk: "проспект Червоної Калини, 21Б", en: "Chervonoi Kalyny Avenue, 21B"},
        aliases: ["проспект Красной Калины, 21Б"],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-prospekt-pravdy-17a",
        type: spot,
        title: {uk: "проспект Європейського Союзу, 17А", en: "Yevropeiskoho Soiuzu Avenue, 17A"},
        aliases: ["проспект Правди, 17А", "Правди 17А", "Pravdy Avenue, 17A", "проспект Правды, 17А", "Правды 17А",
            "проспект Европейского Союза, 17А"],
        metro: [{station: "Minska"}],
        neighbourhood: {uk: "Виноградар (початок)", en: "Vynohradar (beginning)"}
    },
    {
        id: "place-prospekt-romana-shukhevycha-14",
        type: spot,
        title: {uk: "проспект Романа Шухевича, 14", en: "Romana Shukhevycha Avenue, 14"},
        aliases: [],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-prospekt-romana-shukhevycha-30",
        type: spot,
        title: {uk: "проспект Романа Шухевича, 30", en: "Romana Shukhevycha Avenue, 30"},
        aliases: [],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-prospekt-romana-shukhevycha-4",
        type: spot,
        title: {uk: "проспект Романа Шухевича, 4", en: "Romana Shukhevycha Avenue, 4"},
        aliases: [],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-prospekt-svobody-2",
        type: spot,
        title: {uk: "проспект Свободи, 2", en: "Svobody Avenue, 2"},
        aliases: ["проспект Свободы, 2"],
        metro: [{station: "Minska"}],
        neighbourhood: {uk: "Пріорка", en: "Priorka"}
    },
    {
        id: "place-rusanivska-kosa",
        type: spot,
        title: {uk: "Русанівська коса", en: "Rusanivska sandspit"},
        aliases: ["Русановская коса"],
        metro: [{station: "Livoberezhna"}],
        neighbourhood: {uk: "Русанівка", en: "Rusanivka"}
    },
    {
        id: "place-rusanivska-naberezhna-18-1",
        type: spot,
        title: {uk: "Русанівська набережна 18/1", en: "Rusanivska Embankment, 18/1"},
        aliases: ["Русановская набережная 18/1"],
        neighbourhood: {uk: "Русанівка", en: "Rusanivka"}
    },
    {
        id: "place-shkola-182",
        type: spot,
        title: {uk: "Школа №182", en: "School #182"},
        aliases: [],
        neighbourhood: {uk: "Русанівка", en: "Rusanivka"}
    },
    {
        id: "place-shkola-264",
        type: spot,
        title: {uk: "Школа №264", en: "School #264"},
        aliases: [],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-skver-heroyiv-sevastopolya",
        type: spot,
        title: {uk: "Сквер Героїв Севастополя", en: "Skver Heroyiv Sevastopolya"},
        aliases: ["Сквер Героев Севастополя"],
        metro: [{station: "Beresteiska"}],
        neighbourhood: {uk: "Відрадний", en: "Vidradnyi"}
    },
    {
        id: "place-solomyanskyy-landshaftnyy-park",
        type: spot,
        title: {uk: "Соломʼянський ландшафтний парк", en: "Solomianskyi Landscape Park"},
        aliases: ["Соломенский ландшафтный парк"],
        neighbourhood: {uk: "Кучмин Яр", en: "Kuchmyn Yar"}
    },
    {
        id: "place-sport-joy",
        type: spot,
        title: {uk: "Sport & Joy", en: "Sport & Joy"},
        aliases: [],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-sportmaydanchyk-nau",
        type: spot,
        title: {uk: "Спортмайданчик НАУ", en: "NAU Gym"},
        aliases: ["Спортплощадка НАУ", "Спортплощадка авиационного университета"],
        metro: [{station: "Politekhnichnyi Instytut"}],
        neighbourhood: {uk: "Відрадний", en: "Vidradnyi"}
    },
    {
        id: "place-voskresenskyy-prospekt-3",
        type: spot,
        title: {uk: "Воскресенський проспект, 3", en: "Voskresensky Avenue, 3"},
        aliases: ["Воскресенский проспект, 3"],
        metro: [{station: "Livoberezhna"}],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-vulytsya-onore-de-balzaka-6",
        type: spot,
        title: {uk: "вулиця Оноре де Бальзака, 6", en: "Honoré de Balzac Street, 6"},
        aliases: ["улица Оноре де Бальзака, 6"],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-vulytsya-onore-de-balzaka-61a",
        type: spot,
        title: {uk: "вулиця Оноре де Бальзака, 61А", en: "Honoré de Balzac Street, 61A"},
        aliases: ["улица Оноре де Бальзака, 61А"],
        metro: [{station: "Chernihivska", km: 7.6}, {station: "Pochaina", km: 10}],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-vulytsya-onore-de-balzaka-63",
        type: spot,
        title: {uk: "вулиця Оноре де Бальзака, 63", en: "Honoré de Balzac Street, 63"},
        aliases: ["улица Оноре де Бальзака, 63"],
        metro: [{station: "Chernihivska", km: 7.6}, {station: "Pochaina", km: 10}],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-vulytsya-onore-de-balzaka-92a",
        type: spot,
        title: {uk: "вулиця Оноре де Бальзака, 92А", en: "Honoré de Balzac Street, 92A"},
        aliases: ["улица Оноре де Бальзака, 92А"],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-vulytsya-ostafiya-dashkevycha-2v",
        type: spot,
        title: {uk: "вулиця Остафія Дашкевича, 2В", en: "Ostafiia Dashkevycha Street, 2V"},
        aliases: ["улица Остафия Дашкевича, 2В"],
        neighbourhood: {uk: "Лісовий масив", en: "Lisovyi Masyv"}
    },
    {
        id: "place-vulytsya-dobrokhotova-7",
        type: spot,
        title: {uk: "вулиця Академіка Доброхотова, 7", en: "Akademika Dobrokhotova Street, 7"},
        aliases: ["вулиця Доброхотова, 7", "Доброхотова 7", "Dobrokhotova Street, 7", "улица Академика Доброхотова, 7",
            "улица Доброхотова, 7"],
        neighbourhood: {uk: "Академмістечко", en: "Akademmistechko"}
    },
    {
        id: "place-vulytsya-entuziastiv-33",
        type: spot,
        title: {uk: "вулиця Ентузіастів, 33", en: "Entuziastiv Street, 33"},
        aliases: ["улица Энтузиастов, 33"],
        neighbourhood: {uk: "Русанівка", en: "Rusanivka"}
    },
    {
        id: "place-vulytsya-harmatna-38b",
        type: spot,
        title: {uk: "вулиця Гарматна, 38Б", en: "Harmatna Street, 38B"},
        aliases: ["улица Гарматная, 38Б"],
        neighbourhood: {uk: "Відрадний", en: "Vidradnyi"}
    },
    {
        id: "place-vulytsya-olesya-honchara-55b",
        type: spot,
        title: {uk: "вулиця Олеся Гончара, 55Б", en: "Olesia Honchara Street, 55-B"},
        aliases: ["улица Олеся Гончара, 55Б"],
        neighbourhood: {uk: "Центр (Цирк)", en: "City Center (Circus)"}
    },
    {
        id: "place-vulytsya-hradynska-10",
        type: spot,
        title: {uk: "вулиця Градинська, 10", en: "Hradynska Street, 10"},
        aliases: ["улица Градинская, 10"],
        metro: [{station: "Chernihivska", km: 7.6}, {station: "Pochaina", km: 10}],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-vulytsya-kashtanova-8a",
        type: spot,
        title: {uk: "вулиця Каштанова, 8А", en: "Kashtanova Street, 8A"},
        aliases: ["улица Каштановая, 8А"],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-vulytsya-yakuba-kolasa-5",
        type: spot,
        title: {uk: "вулиця Якуба Коласа, 5", en: "Yakuba Kolasa Street, 5"},
        aliases: ["улица Якуба Коласа, 5"],
        metro: [{station: "Sviatoshyn", km: 3.4}],
        neighbourhood: {uk: "Микільська Борщагівка", en: "Mykilska Borshchahivka"}
    },
    {
        id: "place-vulytsya-panteleymona-kulisha-1",
        type: spot,
        title: {uk: "вулиця Пантелеймона Куліша, 1", en: "Panteleimona Kulisha Street, 1"},
        aliases: ["улица Пантелеймона Кулиша, 1"],
        neighbourhood: {uk: "Лівобережний масив", en: "Livoberezhnyi Neighborhood"}
    },
    {
        id: "place-vulytsya-panteleymona-kulisha-17",
        type: spot,
        title: {uk: "вулиця Пантелеймона Куліша, 17", en: "Panteleimona Kulisha Street, 17"},
        aliases: ["улица Пантелеймона Кулиша, 17"],
        neighbourhood: {uk: "Лівобережний масив", en: "Livoberezhnyi Neighborhood"}
    },
    {
        id: "place-vulytsya-panteleymona-kulisha-5b",
        type: spot,
        title: {uk: "вулиця Пантелеймона Куліша, 5Б", en: "Panteleimona Kulisha Street, 5B"},
        aliases: ["улица Пантелеймона Кулиша, 5Б"],
        neighbourhood: {uk: "Лівобережний масив", en: "Livoberezhnyi Neighborhood"}
    },
    {
        id: "place-vulytsya-liskivska-30",
        type: spot,
        title: {uk: "вулиця Лісківська, 30", en: "Liskivska Street, 30"},
        aliases: ["улица Лисковская, 30"],
        metro: [{station: "Lisova"}],
        neighbourhood: {uk: "Троєщина (кінець)", en: "Far end of Troieshchyna"}
    },
    {
        id: "place-vulytsya-liskivska-5",
        type: spot,
        title: {uk: "вулиця Лісківська, 5", en: "Liskivska Street, 5"},
        aliases: ["улица Лисковская, 5"],
        metro: [{station: "Chernihivska", km: 7.6}, {station: "Pochaina", km: 10}],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-vulytsya-serzha-lyfarya-1a",
        type: spot,
        title: {uk: "вулиця Сержа Лифаря, 1А", en: "Serzha Lyfaria Street, 1A"},
        aliases: ["улица Сержа Лифаря, 1А"],
        metro: [{station: "Chernihivska", km: 6.2}, {station: "Pochaina", km: 9.1}],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-vulytsya-mykilsko-slobidska-4b",
        type: spot,
        title: {uk: "вулиця Микільсько-Слобідська, 4Б", en: "Mykilsko-Slobidska Street, 4B"},
        aliases: ["улица Никольско-Слободская, 4Б"],
        neighbourhood: {uk: "Лівобережний масив", en: "Livoberezhnyi Neighborhood"}
    },
    {
        id: "place-vulytsya-mykilsko-slobidska-63",
        type: spot,
        title: {uk: "вулиця Микільсько-Слобідська, 63", en: "Mykilsko-Slobidska Street, 63"},
        aliases: ["улица Никольско-Слободская, 63"],
        neighbourhood: {uk: "Лівобережний масив", en: "Livoberezhnyi Neighborhood"}
    },
    {
        id: "place-vulytsya-mykilsko-slobidska-6a",
        type: spot,
        title: {uk: "вулиця Микільсько-Слобідська, 6А", en: "Mykilsko-Slobidska Street, 6A"},
        aliases: ["улица Никольско-Слободская, 6А"],
        neighbourhood: {uk: "Лівобережний масив", en: "Livoberezhnyi Neighborhood"}
    },
    {
        id: "place-vulytsya-myloslavska-41-15",
        type: spot,
        title: {uk: "вулиця Милославська, 41/15", en: "Myloslavska Street, 41/15"},
        aliases: ["улица Милославская, 41/15"],
        metro: [{station: "Chernihivska"}],
        neighbourhood: {uk: "Троєщина (кінець)", en: "Far end of Troieshchyna"}
    },
    {
        id: "place-vulytsya-obolonska-12",
        type: spot,
        title: {uk: "вулиця Оболонська, 12", en: "Obolonska Street, 12"},
        aliases: ["улица Оболонская, 12"],
        neighbourhood: {uk: "Поділ", en: "Podil"}
    },
    {
        id: "place-vulytsya-ovanesa-tumanyana-8",
        type: spot,
        title: {uk: "вулиця Ованеса Туманяна, 8", en: "Ovanesa Tumanyana Street, 8"},
        aliases: ["улица Ованеса Туманяна, 8"],
        neighbourhood: {uk: "Лівобережний масив", en: "Livoberezhnyi Neighborhood"}
    },
    {
        id: "place-vulytsya-rayduzhna-3",
        type: spot,
        title: {uk: "вулиця Райдужна, 3", en: "Raiduzhna Street, 3"},
        aliases: ["улица Радужная, 3"],
        metro: [{station: "Livoberezhna"}],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-vulytsya-ronalda-reyhana-42",
        type: spot,
        title: {uk: "вулиця Рональда Рейгана, 42", en: "Ronald Reagan Street, 42"},
        aliases: ["улица Рональда Рейгана, 42"],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-vulytsya-sakhravska-kryukivshchyna",
        type: spot,
        title: {uk: "вулиця Сахравська, Крюківщина", en: "Sakhravska Street, Kriukivshchyna"},
        aliases: ["улица Сахравская, Крюковщина"],
        neighbourhood: {uk: "Крюківщина", en: "Kriukivshchyna"}
    },
    {
        id: "place-vulytsya-sverstyuka-10a",
        type: spot,
        title: {uk: "вулиця Сверстюка, 10А", en: "Sverstuka Street, 10A"},
        aliases: ["улица Сверстюка, 10А"],
        neighbourhood: {uk: "Лівобережний масив", en: "Livoberezhnyi Neighborhood"}
    },
    {
        id: "place-vulytsya-tuluzy-6a",
        type: spot,
        title: {uk: "вулиця Тулузи, 6А", en: "Tuluzy Street, 6A"},
        aliases: ["улица Тулузы, 6А"],
        metro: [{station: "Sviatoshyn", km: 6.3}],
        neighbourhood: {uk: "Совки", en: "Sovky"}
    },
    {
        id: "place-vulytsya-urlivska-23",
        type: spot,
        title: {uk: "вулиця Урлівська, 23", en: "Urlivska Street, 23"},
        aliases: ["улица Урловская, 23"],
        neighbourhood: {uk: "Позняки", en: "Pozniaky"}
    },
    {
        id: "place-vulytsya-voskresenska-14d",
        type: spot,
        title: {uk: "вулиця Воскресенська, 14Д", en: "Voskresenska Street, 14D"},
        aliases: ["улица Воскресенская, 14Д"],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-vulytsya-voskresenska-16b",
        type: spot,
        title: {uk: "вулиця Воскресенська, 16Б", en: "Voskresenska Street, 16B"},
        aliases: ["улица Воскресенская, 16Б"],
        neighbourhood: {uk: "Воскресенка", en: "Voskresenka"}
    },
    {
        id: "place-vulytsya-yanusha-korchaka-23",
        type: spot,
        title: {uk: "вулиця Януша Корчака, 23", en: "Yanusha Korchaka Street, 23"},
        aliases: ["улица Януша Корчака, 23"],
        neighbourhood: {uk: "Нивки", en: "Nyvky"}
    },
    {
        id: "place-vulytsya-yanusha-korchaka-25",
        type: spot,
        title: {uk: "вулиця Януша Корчака, 25", en: "Yanusha Korchaka Street, 25"},
        aliases: ["улица Януша Корчака, 25"],
        neighbourhood: {uk: "Нивки", en: "Nyvky"}
    },
    {
        id: "place-vulytsya-mykoly-zakrevskoho-49a",
        type: spot,
        title: {uk: "вулиця Миколи Закревського, 49А", en: "Mykoly Zakrevsky Street, 49A"},
        aliases: ["улица Николая Закревского, 49А"],
        metro: [{station: "Chernihivska", km: 6.2}, {station: "Pochaina", km: 9.1}],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    },
    {
        id: "place-x-park",
        type: spot,
        title: {uk: "X-Парк", en: "X-Park"},
        aliases: [],
        neighbourhood: {uk: "острів Муромець", en: "Muromets Island"}
    },
    {
        id: "place-zakrevsky-trts",
        type: spot,
        title: {uk: "ZakrevSky (ТРЦ)", en: "ZakrevSky Mall"},
        aliases: [],
        neighbourhood: {uk: "Троєщина", en: "Troieshchyna"}
    }
];
