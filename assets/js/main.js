/* Ali Andr Logistics — site script: languages, header, mobile nav, reveal, quote form */
(function () {
  'use strict';

  /* ------------------------------------------------------------
     Translations.
     English is the text already in index.html (captured on load),
     so only the other languages live here.
     ------------------------------------------------------------ */
  var I18N = {};

  /* ---------- Українська ---------- */
  I18N.uk = {
    'meta.title': 'Ali Andr Logistics — вантажоперевезення по Україні та ЄС',
    'meta.desc': 'Ali Andr Logistics — автомобільні вантажоперевезення по Україні та країнах Європейського Союзу: повні та збірні вантажі, рефрижератори, митні документи і доставка «від дверей до дверей».',
    'a11y.skip': 'Перейти до змісту',
    'a11y.menu': 'Меню',
    'a11y.lang': 'Мова',
    'nav.services': 'Послуги',
    'nav.coverage': 'Географія',
    'nav.process': 'Як ми працюємо',
    'nav.about': 'Про нас',
    'nav.contact': 'Контакти',
    'cta.quote': 'Розрахувати вартість',
    'cta.services': 'Наші послуги',
    'hero.eyebrow': 'Вантажоперевезення · Україна та ЄС',
    'hero.title1': 'Надійні перевезення по',
    'hero.title2': 'Україні та Європі',
    'hero.lead': 'Ali Andr Logistics перевозить повні та збірні вантажі по Україні, країнах ЄС і між ними — а митні документи та доставку «від дверей до дверей» беремо на себе.',
    'fact1.title': 'Україна та ЄС',
    'fact1.text': 'Внутрішні та міжнародні маршрути',
    'fact2.title': 'Від дверей до дверей',
    'fact2.text': 'Завантаження, транзит і доставка за одним договором',
    'fact3.title': 'Митниця',
    'fact3.text': 'Супровід експортних та імпортних документів',
    'fact4.title': 'Відстеження',
    'fact4.text': 'Інформуємо про статус на кожному етапі',
    'cov.eyebrow': 'Географія',
    'cov.title': 'Україна та Європейський Союз',
    'cov.lead': 'Перевозимо вантажі по Україні, між країнами ЄС, а також між Україною та Євросоюзом — один партнер для внутрішніх і міжнародних маршрутів.',
    'cov.li1': 'Внутрішні перевезення по всій Україні',
    'cov.li2': 'Експорт з України до ЄС',
    'cov.li3': 'Імпорт з ЄС в Україну',
    'cov.li4': 'Перевезення між країнами ЄС',
    'map.aria': 'Карта України та Європейського Союзу з основними маршрутами',
    'city.kyiv': 'Київ', 'city.lviv': 'Львів', 'city.odesa': 'Одеса', 'city.dnipro': 'Дніпро', 'city.kharkiv': 'Харків',
    'city.warsaw': 'Варшава', 'city.vilnius': 'Вільнюс', 'city.berlin': 'Берлін', 'city.prague': 'Прага', 'city.vienna': 'Відень',
    'city.budapest': 'Будапешт', 'city.bucharest': 'Бухарест', 'city.amsterdam': 'Амстердам', 'city.paris': 'Париж',
    'city.milan': 'Мілан', 'city.madrid': 'Мадрид', 'city.stockholm': 'Стокгольм',
    'services.eyebrow': 'Що ми робимо',
    'services.title': 'Послуги',
    'services.lead': 'Рішення для автомобільних перевезень для бізнесу будь-якого масштабу — від однієї палети до окремої вантажівки.',
    'svc1.title': 'Повне завантаження (FTL)',
    'svc1.text': 'Окрема вантажівка лише під ваш вантаж і прямий маршрут без перевантажень — найшвидший варіант для великих партій.',
    'svc2.title': 'Збірні вантажі (LTL)',
    'svc2.text': 'Платите лише за місце, яке займає ваш вантаж. Ідеально для палет і невеликих партій.',
    'svc3.title': 'Рефрижераторні перевезення',
    'svc3.text': 'Рефрижератори для продуктів харчування, фармацевтики та інших вантажів, що потребують контрольованої температури.',
    'svc4.title': 'Митниця та документи',
    'svc4.text': 'Готуємо CMR, T1/EX та інші транспортні документи й координуємо митне оформлення на кордоні.',
    'svc5.title': 'Страхування вантажу',
    'svc5.text': 'Страхування на повну вартість вантажу на будь-якому маршруті — за вашим бажанням.',
    'svc6.title': 'Термінова доставка',
    'svc6.text': 'Термінові відправлення з пріоритетним завантаженням і найкоротшим маршрутом, коли важливий кожен день.',
    'proc.eyebrow': 'Простий процес',
    'proc.title': 'Як ми працюємо',
    'step1.title': 'Залиште заявку',
    'step1.text': 'Вкажіть маршрут, тип вантажу, вагу та дати — через форму, телефоном або електронною поштою.',
    'step2.title': 'Отримайте розрахунок',
    'step2.text': 'Підберемо відповідний транспорт і надішлемо прозору ціну без прихованих платежів.',
    'step3.title': 'Завантаження і транзит',
    'step3.text': 'Організовуємо завантаження, документи та, за потреби, перетин кордону й тримаємо вас у курсі в дорозі.',
    'step4.title': 'Доставка',
    'step4.text': 'Вантаж прибуває до місця призначення з повним пакетом супровідних документів.',
    'about.eyebrow': 'Про нас',
    'about.title': 'Чому Ali Andr Logistics',
    'about.p1': 'Ми з’єднуємо бізнес в Україні та Європі автомобільними перевезеннями. Глибоке знання української логістики та надійна мережа перевізників у ЄС означають одного партнера для будь-якого маршруту — внутрішнього чи міжнародного.',
    'about.p2': 'Разова доставка чи регулярні поставки — ми подбаємо про деталі, щоб ви могли зосередитися на своєму бізнесі.',
    'feat1.title': 'Персональний менеджер',
    'feat1.text': 'Одна контактна особа від заявки до доставки.',
    'feat2.title': 'Прозорі ціни',
    'feat2.text': 'Чіткий розрахунок заздалегідь, без прихованих платежів.',
    'feat3.title': 'Досвід на кордоні',
    'feat3.text': 'Знаємо процедури перетину кордону Україна–ЄС та митного оформлення.',
    'feat4.title': 'Гнучкі рішення',
    'feat4.text': 'Регулярні та разові перевезення під ваш вантаж і графік.',
    'contact.eyebrow': 'Контакти',
    'contact.title': 'Отримати розрахунок',
    'contact.lead': 'Заповніть форму — і ми зв’яжемося з вами з ціною та терміном доставки. Або зверніться до нас напряму:',
    'contact.email': 'Ел. пошта',
    'contact.phone': 'Телефон',
    'contact.office': 'Офіс',
    'contact.address': 'Львів, Україна',
    'contact.hours': 'Графік роботи',
    'contact.hoursValue': 'Пн–Сб, 7:00–23:00 (за київським часом)',
    'form.name': 'Ім’я',
    'form.company': 'Компанія (необов’язково)',
    'form.email': 'Ел. пошта',
    'form.phone': 'Телефон',
    'form.from': 'Звідки (місто, країна)',
    'form.fromPh': 'напр. Львів, Україна',
    'form.to': 'Куди (місто, країна)',
    'form.toPh': 'напр. Берлін, Німеччина',
    'form.cargo': 'Деталі вантажу',
    'form.cargoPh': 'Тип вантажу, вага, кількість палет, бажані дати…',
    'form.submit': 'Надіслати заявку',
    'form.note': 'Після натискання відкриється ваш поштовий застосунок із заповненим листом.',
    'footer.tagline': 'Автомобільні вантажоперевезення по Україні та країнах Європейського Союзу.',
    'footer.rights': 'Усі права захищено.'
  };

  /* ---------- Deutsch ---------- */
  I18N.de = {
    'meta.title': 'Ali Andr Logistics — Straßengüterverkehr in der Ukraine und der EU',
    'meta.desc': 'Ali Andr Logistics organisiert Straßentransporte innerhalb der Ukraine und in der gesamten Europäischen Union: Komplett- und Teilladungen, Kühltransporte, Zollpapiere und Haus-zu-Haus-Zustellung.',
    'a11y.skip': 'Zum Inhalt springen',
    'a11y.menu': 'Menü',
    'a11y.lang': 'Sprache',
    'nav.services': 'Leistungen',
    'nav.coverage': 'Einsatzgebiet',
    'nav.process': 'Ablauf',
    'nav.about': 'Über uns',
    'nav.contact': 'Kontakt',
    'cta.quote': 'Angebot anfordern',
    'cta.services': 'Unsere Leistungen',
    'hero.eyebrow': 'Straßengüterverkehr · Ukraine & EU',
    'hero.title1': 'Zuverlässige Transporte in der',
    'hero.title2': 'Ukraine und ganz Europa',
    'hero.lead': 'Ali Andr Logistics transportiert Komplett- und Teilladungen innerhalb der Ukraine, innerhalb der EU und zwischen beiden — inklusive Zollpapieren und Haus-zu-Haus-Zustellung.',
    'fact1.title': 'Ukraine & EU',
    'fact1.text': 'Nationale und internationale Strecken',
    'fact2.title': 'Haus zu Haus',
    'fact2.text': 'Abholung, Transport und Zustellung aus einer Hand',
    'fact3.title': 'Zoll',
    'fact3.text': 'Unterstützung bei Export- und Importpapieren',
    'fact4.title': 'Sendungsverfolgung',
    'fact4.text': 'Statusmeldungen in jeder Phase',
    'cov.eyebrow': 'Einsatzgebiet',
    'cov.title': 'Ukraine und Europäische Union',
    'cov.lead': 'Wir transportieren Fracht innerhalb der Ukraine, zwischen EU-Ländern sowie zwischen der Ukraine und der EU — ein Partner für nationale und internationale Strecken.',
    'cov.li1': 'Inlandstransporte in der gesamten Ukraine',
    'cov.li2': 'Export aus der Ukraine in die EU',
    'cov.li3': 'Import aus der EU in die Ukraine',
    'cov.li4': 'Transporte zwischen EU-Ländern',
    'map.aria': 'Karte der Ukraine und der Europäischen Union mit unseren Hauptrouten',
    'city.kyiv': 'Kyjiw', 'city.lviv': 'Lemberg', 'city.odesa': 'Odessa', 'city.dnipro': 'Dnipro', 'city.kharkiv': 'Charkiw',
    'city.warsaw': 'Warschau', 'city.vilnius': 'Vilnius', 'city.berlin': 'Berlin', 'city.prague': 'Prag', 'city.vienna': 'Wien',
    'city.budapest': 'Budapest', 'city.bucharest': 'Bukarest', 'city.amsterdam': 'Amsterdam', 'city.paris': 'Paris',
    'city.milan': 'Mailand', 'city.madrid': 'Madrid', 'city.stockholm': 'Stockholm',
    'services.eyebrow': 'Was wir tun',
    'services.title': 'Leistungen',
    'services.lead': 'Lösungen im Straßentransport für Unternehmen jeder Größe — von einer einzelnen Palette bis zum eigenen Lkw.',
    'svc1.title': 'Komplettladung (FTL)',
    'svc1.text': 'Ein eigener Lkw nur für Ihre Ware, direkte Route ohne Umladen — die schnellste Option für große Sendungen.',
    'svc2.title': 'Teilladung (LTL)',
    'svc2.text': 'Sie zahlen nur für den Platz, den Ihre Ware benötigt. Ideal für Paletten und kleinere Sendungen.',
    'svc3.title': 'Temperaturgeführt',
    'svc3.text': 'Kühlfahrzeuge für Lebensmittel, Pharmazeutika und andere Waren, die eine kontrollierte Temperatur benötigen.',
    'svc4.title': 'Zoll & Dokumente',
    'svc4.text': 'Wir erstellen CMR, T1/EX und weitere Transportdokumente und koordinieren die Zollabfertigung an der Grenze.',
    'svc5.title': 'Transportversicherung',
    'svc5.text': 'Optionale Versicherung über den vollen Warenwert auf jeder Strecke.',
    'svc6.title': 'Expresslieferung',
    'svc6.text': 'Eilige Sendungen mit bevorzugter Verladung und kürzester Route, wenn jeder Tag zählt.',
    'proc.eyebrow': 'Einfacher Ablauf',
    'proc.title': 'So arbeiten wir',
    'step1.title': 'Anfrage senden',
    'step1.text': 'Nennen Sie uns Strecke, Warenart, Gewicht und Termine — per Formular, Telefon oder E-Mail.',
    'step2.title': 'Angebot erhalten',
    'step2.text': 'Wir wählen das passende Fahrzeug und senden Ihnen einen transparenten Preis ohne versteckte Kosten.',
    'step3.title': 'Verladung & Transport',
    'step3.text': 'Wir organisieren Abholung, Dokumente und bei Bedarf den Grenzübertritt und halten Sie unterwegs auf dem Laufenden.',
    'step4.title': 'Zustellung',
    'step4.text': 'Ihre Ware erreicht ihr Ziel mit vollständigen Begleitpapieren.',
    'about.eyebrow': 'Über uns',
    'about.title': 'Warum Ali Andr Logistics',
    'about.p1': 'Wir verbinden Unternehmen in der Ukraine und in Europa auf der Straße. Fundierte Kenntnis der ukrainischen Logistik und ein zuverlässiges Netzwerk von Frachtführern in der EU bedeuten: ein Partner für jede Strecke — national oder international.',
    'about.p2': 'Ob einmalige Lieferung oder regelmäßige Lieferkette — wir kümmern uns um die Details, damit Sie sich auf Ihr Geschäft konzentrieren können.',
    'feat1.title': 'Persönlicher Ansprechpartner',
    'feat1.text': 'Eine feste Kontaktperson von der Anfrage bis zur Zustellung.',
    'feat2.title': 'Transparente Preise',
    'feat2.text': 'Ein klares Angebot im Voraus, ohne versteckte Kosten.',
    'feat3.title': 'Grenzerfahrung',
    'feat3.text': 'Erfahrung mit Grenzübergängen zwischen der Ukraine und der EU sowie mit Zollverfahren.',
    'feat4.title': 'Flexible Lösungen',
    'feat4.text': 'Regelmäßige und einmalige Transporte, abgestimmt auf Ihre Ware und Ihren Zeitplan.',
    'contact.eyebrow': 'Kontakt',
    'contact.title': 'Angebot anfordern',
    'contact.lead': 'Füllen Sie das Formular aus — wir melden uns mit Preis und Laufzeit. Oder kontaktieren Sie uns direkt:',
    'contact.email': 'E-Mail',
    'contact.phone': 'Telefon',
    'contact.office': 'Büro',
    'contact.address': 'Lemberg, Ukraine',
    'contact.hours': 'Geschäftszeiten',
    'contact.hoursValue': 'Mo–Sa, 7:00–23:00 (Kyjiwer Zeit)',
    'form.name': 'Name',
    'form.company': 'Firma (optional)',
    'form.email': 'E-Mail',
    'form.phone': 'Telefon',
    'form.from': 'Von (Stadt, Land)',
    'form.fromPh': 'z. B. Lemberg, Ukraine',
    'form.to': 'Nach (Stadt, Land)',
    'form.toPh': 'z. B. Berlin, Deutschland',
    'form.cargo': 'Angaben zur Ware',
    'form.cargoPh': 'Warenart, Gewicht, Anzahl Paletten, gewünschte Termine…',
    'form.submit': 'Anfrage senden',
    'form.note': 'Beim Absenden öffnet sich Ihr E-Mail-Programm mit der vorausgefüllten Anfrage.',
    'footer.tagline': 'Straßengüterverkehr innerhalb der Ukraine und in der gesamten Europäischen Union.',
    'footer.rights': 'Alle Rechte vorbehalten.'
  };

  /* ---------- Español ---------- */
  I18N.es = {
    'meta.title': 'Ali Andr Logistics — Transporte por carretera en Ucrania y la UE',
    'meta.desc': 'Ali Andr Logistics ofrece transporte de mercancías por carretera dentro de Ucrania y en toda la Unión Europea: cargas completas y grupajes, transporte refrigerado, documentación aduanera y entrega puerta a puerta.',
    'a11y.skip': 'Saltar al contenido',
    'a11y.menu': 'Menú',
    'a11y.lang': 'Idioma',
    'nav.services': 'Servicios',
    'nav.coverage': 'Cobertura',
    'nav.process': 'Cómo trabajamos',
    'nav.about': 'Nosotros',
    'nav.contact': 'Contacto',
    'cta.quote': 'Pedir presupuesto',
    'cta.services': 'Nuestros servicios',
    'hero.eyebrow': 'Transporte por carretera · Ucrania y UE',
    'hero.title1': 'Transporte fiable en',
    'hero.title2': 'Ucrania y Europa',
    'hero.lead': 'Ali Andr Logistics transporta cargas completas y grupajes dentro de Ucrania, por toda la UE y entre ambas, y se encarga de la documentación aduanera y la entrega puerta a puerta.',
    'fact1.title': 'Ucrania y UE',
    'fact1.text': 'Rutas nacionales e internacionales',
    'fact2.title': 'Puerta a puerta',
    'fact2.text': 'Recogida, tránsito y entrega en un solo contrato',
    'fact3.title': 'Aduanas',
    'fact3.text': 'Apoyo con la documentación de exportación e importación',
    'fact4.title': 'Seguimiento',
    'fact4.text': 'Actualizaciones de estado en cada etapa',
    'cov.eyebrow': 'Cobertura',
    'cov.title': 'Ucrania y la Unión Europea',
    'cov.lead': 'Transportamos mercancías dentro de Ucrania, entre países de la UE y entre Ucrania y la UE: un solo socio para rutas nacionales e internacionales.',
    'cov.li1': 'Transporte nacional en toda Ucrania',
    'cov.li2': 'Exportación de Ucrania a la UE',
    'cov.li3': 'Importación de la UE a Ucrania',
    'cov.li4': 'Transporte entre países de la UE',
    'map.aria': 'Mapa de Ucrania y la Unión Europea con nuestras rutas principales',
    'city.kyiv': 'Kyiv', 'city.lviv': 'Leópolis', 'city.odesa': 'Odesa', 'city.dnipro': 'Dnipró', 'city.kharkiv': 'Járkiv',
    'city.warsaw': 'Varsovia', 'city.vilnius': 'Vilna', 'city.berlin': 'Berlín', 'city.prague': 'Praga', 'city.vienna': 'Viena',
    'city.budapest': 'Budapest', 'city.bucharest': 'Bucarest', 'city.amsterdam': 'Ámsterdam', 'city.paris': 'París',
    'city.milan': 'Milán', 'city.madrid': 'Madrid', 'city.stockholm': 'Estocolmo',
    'services.eyebrow': 'Qué hacemos',
    'services.title': 'Servicios',
    'services.lead': 'Soluciones de transporte por carretera para empresas de cualquier tamaño, desde un solo palé hasta un camión completo.',
    'svc1.title': 'Carga completa (FTL)',
    'svc1.text': 'Un camión dedicado solo a su mercancía, con ruta directa y sin transbordos: la opción más rápida para envíos grandes.',
    'svc2.title': 'Grupaje (LTL)',
    'svc2.text': 'Pague solo por el espacio que ocupa su mercancía. Ideal para palés y envíos pequeños.',
    'svc3.title': 'Temperatura controlada',
    'svc3.text': 'Camiones frigoríficos para alimentos, productos farmacéuticos y otras mercancías que requieren temperatura controlada.',
    'svc4.title': 'Aduanas y documentos',
    'svc4.text': 'Preparamos CMR, T1/EX y otros documentos de transporte, y coordinamos el despacho aduanero en la frontera.',
    'svc5.title': 'Seguro de mercancía',
    'svc5.text': 'Seguro opcional por el valor total de su mercancía en cualquier ruta.',
    'svc6.title': 'Entrega urgente',
    'svc6.text': 'Envíos urgentes con carga prioritaria y la ruta más corta cuando cada día cuenta.',
    'proc.eyebrow': 'Proceso sencillo',
    'proc.title': 'Cómo trabajamos',
    'step1.title': 'Envíe su solicitud',
    'step1.text': 'Indíquenos la ruta, el tipo de mercancía, el peso y las fechas, mediante el formulario, por teléfono o por correo electrónico.',
    'step2.title': 'Reciba un presupuesto',
    'step2.text': 'Elegimos el vehículo adecuado y le enviamos un precio transparente, sin costes ocultos.',
    'step3.title': 'Carga y tránsito',
    'step3.text': 'Organizamos la recogida, los documentos y, si es necesario, el paso de frontera, y le mantenemos informado durante el trayecto.',
    'step4.title': 'Entrega',
    'step4.text': 'Su mercancía llega a destino con toda la documentación de transporte.',
    'about.eyebrow': 'Sobre nosotros',
    'about.title': 'Por qué Ali Andr Logistics',
    'about.p1': 'Conectamos empresas de Ucrania y Europa por carretera. Un profundo conocimiento de la logística ucraniana y una red fiable de transportistas en la UE significan un solo socio para cualquier ruta, nacional o internacional.',
    'about.p2': 'Ya sea una entrega puntual o una cadena de suministro regular, nos ocupamos de los detalles para que usted pueda centrarse en su negocio.',
    'feat1.title': 'Gestor personal',
    'feat1.text': 'Una única persona de contacto desde la solicitud hasta la entrega.',
    'feat2.title': 'Precios transparentes',
    'feat2.text': 'Un presupuesto claro por adelantado, sin costes ocultos.',
    'feat3.title': 'Experiencia en fronteras',
    'feat3.text': 'Experiencia en los pasos fronterizos entre Ucrania y la UE y en los trámites aduaneros.',
    'feat4.title': 'Soluciones flexibles',
    'feat4.text': 'Envíos regulares y puntuales, adaptados a su mercancía y su calendario.',
    'contact.eyebrow': 'Contacto',
    'contact.title': 'Solicite un presupuesto',
    'contact.lead': 'Rellene el formulario y le responderemos con el precio y el plazo de entrega. O contacte con nosotros directamente:',
    'contact.email': 'Correo electrónico',
    'contact.phone': 'Teléfono',
    'contact.office': 'Oficina',
    'contact.address': 'Leópolis, Ucrania',
    'contact.hours': 'Horario',
    'contact.hoursValue': 'Lun–Sáb, 7:00–23:00 (hora de Kyiv)',
    'form.name': 'Nombre',
    'form.company': 'Empresa (opcional)',
    'form.email': 'Correo electrónico',
    'form.phone': 'Teléfono',
    'form.from': 'Origen (ciudad, país)',
    'form.fromPh': 'p. ej., Leópolis, Ucrania',
    'form.to': 'Destino (ciudad, país)',
    'form.toPh': 'p. ej., Berlín, Alemania',
    'form.cargo': 'Detalles de la carga',
    'form.cargoPh': 'Tipo de mercancía, peso, número de palés, fechas preferidas…',
    'form.submit': 'Enviar solicitud',
    'form.note': 'Al enviar se abrirá su aplicación de correo con la solicitud ya rellenada.',
    'footer.tagline': 'Transporte de mercancías por carretera dentro de Ucrania y en toda la Unión Europea.',
    'footer.rights': 'Todos los derechos reservados.'
  };

  /* ---------- Polski ---------- */
  I18N.pl = {
    'meta.title': 'Ali Andr Logistics — transport drogowy na Ukrainie i w UE',
    'meta.desc': 'Ali Andr Logistics realizuje drogowy transport towarów na terenie Ukrainy i całej Unii Europejskiej: ładunki całopojazdowe i drobnicowe, transport chłodniczy, dokumentacja celna oraz dostawa od drzwi do drzwi.',
    'a11y.skip': 'Przejdź do treści',
    'a11y.menu': 'Menu',
    'a11y.lang': 'Język',
    'nav.services': 'Usługi',
    'nav.coverage': 'Zasięg',
    'nav.process': 'Jak działamy',
    'nav.about': 'O nas',
    'nav.contact': 'Kontakt',
    'cta.quote': 'Zapytaj o wycenę',
    'cta.services': 'Nasze usługi',
    'hero.eyebrow': 'Transport drogowy · Ukraina i UE',
    'hero.title1': 'Niezawodny transport na',
    'hero.title2': 'Ukrainie i w Europie',
    'hero.lead': 'Ali Andr Logistics przewozi ładunki całopojazdowe i drobnicowe na terenie Ukrainy, w całej UE i pomiędzy nimi — zajmujemy się też dokumentacją celną i dostawą od drzwi do drzwi.',
    'fact1.title': 'Ukraina i UE',
    'fact1.text': 'Trasy krajowe i międzynarodowe',
    'fact2.title': 'Od drzwi do drzwi',
    'fact2.text': 'Odbiór, przewóz i dostawa w ramach jednej umowy',
    'fact3.title': 'Odprawa celna',
    'fact3.text': 'Wsparcie w dokumentacji eksportowej i importowej',
    'fact4.title': 'Monitoring',
    'fact4.text': 'Informacje o statusie na każdym etapie',
    'cov.eyebrow': 'Zasięg',
    'cov.title': 'Ukraina i Unia Europejska',
    'cov.lead': 'Przewozimy ładunki na terenie Ukrainy, między krajami UE oraz między Ukrainą a UE — jeden partner dla tras krajowych i międzynarodowych.',
    'cov.li1': 'Transport krajowy na terenie całej Ukrainy',
    'cov.li2': 'Eksport z Ukrainy do UE',
    'cov.li3': 'Import z UE na Ukrainę',
    'cov.li4': 'Transport między krajami UE',
    'map.aria': 'Mapa Ukrainy i Unii Europejskiej z naszymi głównymi trasami',
    'city.kyiv': 'Kijów', 'city.lviv': 'Lwów', 'city.odesa': 'Odessa', 'city.dnipro': 'Dniepr', 'city.kharkiv': 'Charków',
    'city.warsaw': 'Warszawa', 'city.vilnius': 'Wilno', 'city.berlin': 'Berlin', 'city.prague': 'Praga', 'city.vienna': 'Wiedeń',
    'city.budapest': 'Budapeszt', 'city.bucharest': 'Bukareszt', 'city.amsterdam': 'Amsterdam', 'city.paris': 'Paryż',
    'city.milan': 'Mediolan', 'city.madrid': 'Madryt', 'city.stockholm': 'Sztokholm',
    'services.eyebrow': 'Co robimy',
    'services.title': 'Usługi',
    'services.lead': 'Rozwiązania w transporcie drogowym dla firm każdej wielkości — od jednej palety po cały samochód.',
    'svc1.title': 'Ładunki całopojazdowe (FTL)',
    'svc1.text': 'Samochód tylko dla Twojego ładunku, bezpośrednia trasa bez przeładunków — najszybsza opcja dla dużych przesyłek.',
    'svc2.title': 'Ładunki drobnicowe (LTL)',
    'svc2.text': 'Płacisz tylko za miejsce, które zajmuje Twój ładunek. Idealne dla palet i mniejszych przesyłek.',
    'svc3.title': 'Transport chłodniczy',
    'svc3.text': 'Chłodnie dla żywności, farmaceutyków i innych towarów wymagających kontrolowanej temperatury.',
    'svc4.title': 'Cło i dokumenty',
    'svc4.text': 'Przygotowujemy CMR, T1/EX i inne dokumenty przewozowe oraz koordynujemy odprawę celną na granicy.',
    'svc5.title': 'Ubezpieczenie ładunku',
    'svc5.text': 'Opcjonalne ubezpieczenie na pełną wartość towaru na każdej trasie.',
    'svc6.title': 'Transport ekspresowy',
    'svc6.text': 'Pilne przesyłki z priorytetowym załadunkiem i najkrótszą trasą, gdy liczy się każdy dzień.',
    'proc.eyebrow': 'Prosty proces',
    'proc.title': 'Jak działamy',
    'step1.title': 'Wyślij zapytanie',
    'step1.text': 'Podaj trasę, rodzaj ładunku, wagę i terminy — przez formularz, telefonicznie lub e-mailem.',
    'step2.title': 'Otrzymaj wycenę',
    'step2.text': 'Dobierzemy odpowiedni pojazd i prześlemy przejrzystą cenę bez ukrytych opłat.',
    'step3.title': 'Załadunek i przewóz',
    'step3.text': 'Organizujemy odbiór, dokumenty i w razie potrzeby przekroczenie granicy, a po drodze informujemy Cię o statusie.',
    'step4.title': 'Dostawa',
    'step4.text': 'Ładunek dociera do celu z kompletem dokumentów przewozowych.',
    'about.eyebrow': 'O nas',
    'about.title': 'Dlaczego Ali Andr Logistics',
    'about.p1': 'Łączymy firmy na Ukrainie i w Europie transportem drogowym. Dogłębna znajomość ukraińskiej logistyki i niezawodna sieć przewoźników w UE oznaczają jednego partnera dla każdej trasy — krajowej i międzynarodowej.',
    'about.p2': 'Niezależnie od tego, czy chodzi o jednorazową dostawę, czy regularny łańcuch dostaw — dbamy o szczegóły, abyś mógł skupić się na swoim biznesie.',
    'feat1.title': 'Osobisty opiekun',
    'feat1.text': 'Jedna osoba kontaktowa od zapytania do dostawy.',
    'feat2.title': 'Przejrzyste ceny',
    'feat2.text': 'Jasna wycena z góry, bez ukrytych opłat.',
    'feat3.title': 'Doświadczenie na granicy',
    'feat3.text': 'Doświadczenie w przekraczaniu granicy Ukraina–UE i w procedurach celnych.',
    'feat4.title': 'Elastyczne rozwiązania',
    'feat4.text': 'Regularne i jednorazowe przewozy dopasowane do Twojego ładunku i harmonogramu.',
    'contact.eyebrow': 'Kontakt',
    'contact.title': 'Zapytaj o wycenę',
    'contact.lead': 'Wypełnij formularz, a odpowiemy z ceną i czasem dostawy. Możesz też skontaktować się z nami bezpośrednio:',
    'contact.email': 'E-mail',
    'contact.phone': 'Telefon',
    'contact.office': 'Biuro',
    'contact.address': 'Lwów, Ukraina',
    'contact.hours': 'Godziny pracy',
    'contact.hoursValue': 'Pn–Sob, 7:00–23:00 (czasu kijowskiego)',
    'form.name': 'Imię i nazwisko',
    'form.company': 'Firma (opcjonalnie)',
    'form.email': 'E-mail',
    'form.phone': 'Telefon',
    'form.from': 'Skąd (miasto, kraj)',
    'form.fromPh': 'np. Lwów, Ukraina',
    'form.to': 'Dokąd (miasto, kraj)',
    'form.toPh': 'np. Berlin, Niemcy',
    'form.cargo': 'Szczegóły ładunku',
    'form.cargoPh': 'Rodzaj towaru, waga, liczba palet, preferowane terminy…',
    'form.submit': 'Wyślij zapytanie',
    'form.note': 'Po wysłaniu otworzy się Twój program pocztowy z gotową wiadomością.',
    'footer.tagline': 'Drogowy transport towarów na terenie Ukrainy i całej Unii Europejskiej.',
    'footer.rights': 'Wszelkie prawa zastrzeżone.'
  };
  /* ---------- Svenska ---------- */
  I18N.sv = {
    'meta.title': 'Ali Andr Logistics — vägtransporter i Ukraina och EU',
    'meta.desc': 'Ali Andr Logistics utför vägtransporter inom Ukraina och i hela Europeiska unionen: hel- och dellaster, tempererade transporter, tullhandlingar och leverans dörr till dörr.',
    'a11y.skip': 'Hoppa till innehållet',
    'a11y.menu': 'Meny',
    'a11y.lang': 'Språk',
    'nav.services': 'Tjänster',
    'nav.coverage': 'Täckning',
    'nav.process': 'Så arbetar vi',
    'nav.about': 'Om oss',
    'nav.contact': 'Kontakt',
    'cta.quote': 'Begär offert',
    'cta.services': 'Våra tjänster',
    'hero.eyebrow': 'Vägtransporter · Ukraina & EU',
    'hero.title1': 'Pålitliga transporter i',
    'hero.title2': 'Ukraina och Europa',
    'hero.lead': 'Ali Andr Logistics transporterar hel- och dellaster inom Ukraina, inom EU och däremellan — vi tar även hand om tullhandlingar och leverans dörr till dörr.',
    'fact1.title': 'Ukraina & EU',
    'fact1.text': 'Nationella och internationella rutter',
    'fact2.title': 'Dörr till dörr',
    'fact2.text': 'Hämtning, transport och leverans i ett och samma avtal',
    'fact3.title': 'Tull',
    'fact3.text': 'Hjälp med export- och importhandlingar',
    'fact4.title': 'Spårning',
    'fact4.text': 'Statusuppdateringar i varje steg',
    'cov.eyebrow': 'Täckning',
    'cov.title': 'Ukraina och Europeiska unionen',
    'cov.lead': 'Vi transporterar gods inom Ukraina, mellan EU-länder och mellan Ukraina och EU — en partner för både nationella och internationella rutter.',
    'cov.li1': 'Inrikestransporter i hela Ukraina',
    'cov.li2': 'Export från Ukraina till EU',
    'cov.li3': 'Import från EU till Ukraina',
    'cov.li4': 'Transporter mellan EU-länder',
    'map.aria': 'Karta över Ukraina och Europeiska unionen med våra huvudrutter',
    'city.kyiv': 'Kyjiv', 'city.lviv': 'Lviv', 'city.odesa': 'Odesa', 'city.dnipro': 'Dnipro', 'city.kharkiv': 'Charkiv',
    'city.warsaw': 'Warszawa', 'city.vilnius': 'Vilnius', 'city.berlin': 'Berlin', 'city.prague': 'Prag', 'city.vienna': 'Wien',
    'city.budapest': 'Budapest', 'city.bucharest': 'Bukarest', 'city.amsterdam': 'Amsterdam', 'city.paris': 'Paris',
    'city.milan': 'Milano', 'city.madrid': 'Madrid', 'city.stockholm': 'Stockholm',
    'services.eyebrow': 'Vad vi gör',
    'services.title': 'Tjänster',
    'services.lead': 'Vägtransportlösningar för företag i alla storlekar — från en enda pall till en hel lastbil.',
    'svc1.title': 'Hellast (FTL)',
    'svc1.text': 'En egen lastbil för ditt gods på en direkt rutt utan omlastning — det snabbaste alternativet för stora sändningar.',
    'svc2.title': 'Samlastning (LTL)',
    'svc2.text': 'Betala bara för den plats ditt gods tar. Perfekt för pallar och mindre sändningar.',
    'svc3.title': 'Tempererade transporter',
    'svc3.text': 'Kylbilar för livsmedel, läkemedel och annat gods som kräver kontrollerad temperatur.',
    'svc4.title': 'Tull & dokument',
    'svc4.text': 'Vi upprättar CMR, T1/EX och andra transporthandlingar och samordnar tullklareringen vid gränsen.',
    'svc5.title': 'Godsförsäkring',
    'svc5.text': 'Valfri försäkring som täcker godsets fulla värde på alla rutter.',
    'svc6.title': 'Expressleverans',
    'svc6.text': 'Brådskande sändningar med prioriterad lastning och kortaste rutt när varje dag räknas.',
    'proc.eyebrow': 'Enkel process',
    'proc.title': 'Så arbetar vi',
    'step1.title': 'Skicka en förfrågan',
    'step1.text': 'Ange rutt, typ av gods, vikt och datum — via formuläret, per telefon eller e-post.',
    'step2.title': 'Få en offert',
    'step2.text': 'Vi väljer rätt fordon och skickar ett tydligt pris utan dolda avgifter.',
    'step3.title': 'Lastning & transport',
    'step3.text': 'Vi ordnar hämtning, dokument och vid behov gränspassage, och håller dig uppdaterad under vägen.',
    'step4.title': 'Leverans',
    'step4.text': 'Ditt gods når destinationen med kompletta transporthandlingar.',
    'about.eyebrow': 'Om oss',
    'about.title': 'Varför Ali Andr Logistics',
    'about.p1': 'Vi knyter samman företag i Ukraina och Europa på väg. Djup kunskap om ukrainsk logistik och ett pålitligt nätverk av transportörer i EU ger dig en partner för varje rutt — nationell eller internationell.',
    'about.p2': 'Oavsett om det gäller en enstaka leverans eller en regelbunden leveranskedja tar vi hand om detaljerna så att du kan fokusera på din verksamhet.',
    'feat1.title': 'Personlig kontakt',
    'feat1.text': 'En kontaktperson för din sändning, från förfrågan till leverans.',
    'feat2.title': 'Tydliga priser',
    'feat2.text': 'En klar offert i förväg, utan dolda avgifter.',
    'feat3.title': 'Gränsexpertis',
    'feat3.text': 'Erfarenhet av gränspassager mellan Ukraina och EU samt av tullförfaranden.',
    'feat4.title': 'Flexibla lösningar',
    'feat4.text': 'Regelbundna och enstaka transporter, anpassade efter ditt gods och ditt schema.',
    'contact.eyebrow': 'Kontakt',
    'contact.title': 'Begär offert',
    'contact.lead': 'Fyll i formuläret så återkommer vi med pris och transporttid. Eller kontakta oss direkt:',
    'contact.email': 'E-post',
    'contact.phone': 'Telefon',
    'contact.office': 'Kontor',
    'contact.address': 'Lviv, Ukraina',
    'contact.hours': 'Öppettider',
    'contact.hoursValue': 'Mån–lör, 7:00–23:00 (Kyjivtid)',
    'form.name': 'Namn',
    'form.company': 'Företag (valfritt)',
    'form.email': 'E-post',
    'form.phone': 'Telefon',
    'form.from': 'Från (stad, land)',
    'form.fromPh': 't.ex. Lviv, Ukraina',
    'form.to': 'Till (stad, land)',
    'form.toPh': 't.ex. Berlin, Tyskland',
    'form.cargo': 'Uppgifter om godset',
    'form.cargoPh': 'Typ av gods, vikt, antal pallar, önskade datum…',
    'form.submit': 'Skicka förfrågan',
    'form.note': 'När du skickar öppnas ditt e-postprogram med förfrågan ifylld.',
    'footer.tagline': 'Vägtransporter inom Ukraina och i hela Europeiska unionen.',
    'footer.rights': 'Alla rättigheter förbehållna.'
  };

  // Strings used only by the script (not present in the HTML)
  var MSG = {
    en: {
      required: 'Please fill in the required fields: name, email, from and to.',
      email: 'Please enter a valid email address.',
      opened: 'Your email app should open now. If it doesn’t, write to us at ',
      subject: 'Quote request',
      intro: 'Hello Ali Andr Logistics team,\n\nI would like to request a quote:\n'
    },
    uk: {
      required: 'Будь ласка, заповніть обов’язкові поля: ім’я, ел. пошта, звідки та куди.',
      email: 'Будь ласка, введіть коректну адресу ел. пошти.',
      opened: 'Зараз має відкритися ваш поштовий застосунок. Якщо цього не сталося, напишіть нам на ',
      subject: 'Запит на перевезення',
      intro: 'Добрий день, команда Ali Andr Logistics!\n\nПрошу розрахувати вартість перевезення:\n'
    },
    de: {
      required: 'Bitte füllen Sie die Pflichtfelder aus: Name, E-Mail, Von und Nach.',
      email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      opened: 'Ihr E-Mail-Programm sollte sich jetzt öffnen. Falls nicht, schreiben Sie uns an ',
      subject: 'Transportanfrage',
      intro: 'Guten Tag, Ali Andr Logistics,\n\nich bitte um ein Angebot:\n'
    },
    es: {
      required: 'Por favor, rellene los campos obligatorios: nombre, correo electrónico, origen y destino.',
      email: 'Introduzca una dirección de correo electrónico válida.',
      opened: 'Su aplicación de correo debería abrirse ahora. Si no es así, escríbanos a ',
      subject: 'Solicitud de presupuesto',
      intro: 'Hola, equipo de Ali Andr Logistics:\n\nMe gustaría solicitar un presupuesto:\n'
    },
    pl: {
      required: 'Wypełnij wymagane pola: imię i nazwisko, e-mail, skąd i dokąd.',
      email: 'Podaj poprawny adres e-mail.',
      opened: 'Twój program pocztowy powinien się teraz otworzyć. Jeśli nie, napisz do nas na ',
      subject: 'Zapytanie o transport',
      intro: 'Dzień dobry,\n\nproszę o wycenę transportu:\n'
    },
    sv: {
      required: 'Fyll i de obligatoriska fälten: namn, e-post, från och till.',
      email: 'Ange en giltig e-postadress.',
      opened: 'Ditt e-postprogram bör öppnas nu. Om inte, skriv till oss på ',
      subject: 'Offertförfrågan',
      intro: 'Hej Ali Andr Logistics,\n\nJag vill gärna ha en offert på följande transport:\n'
    }
  };

  var LANG_CODES = { en: 'EN', uk: 'UA', de: 'DE', es: 'ES', pl: 'PL', sv: 'SV' };
  var root = document.documentElement;
  var STORAGE_KEY = 'aliandr-lang';
  var currentLang = 'en';

  // Capture the English (default) strings from the markup
  var EN = {};
  var metaDesc = document.querySelector('meta[name="description"]');
  EN['meta.title'] = document.title;
  EN['meta.desc'] = metaDesc ? metaDesc.getAttribute('content') : '';
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    if (!(key in EN)) EN[key] = el.textContent.trim();
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    EN[el.getAttribute('data-i18n-placeholder')] = el.getAttribute('placeholder') || '';
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
    EN[el.getAttribute('data-i18n-aria-label')] = el.getAttribute('aria-label') || '';
  });
  I18N.en = EN;

  function t(key) {
    var d = I18N[currentLang];
    return d && d[key] != null ? d[key] : EN[key];
  }

  var langBox = document.getElementById('lang');
  var langBtn = langBox.querySelector('.lang-btn');
  var langCurrent = langBox.querySelector('.lang-current');

  function setLang(lang, persist) {
    if (!I18N[lang]) lang = 'en';
    currentLang = lang;
    root.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-placeholder'));
      if (v != null) el.setAttribute('placeholder', v);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-aria-label'));
      if (v != null) el.setAttribute('aria-label', v);
    });
    document.title = t('meta.title');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.desc'));

    langCurrent.textContent = LANG_CODES[lang];
    langBox.querySelectorAll('[data-lang]').forEach(function (btn) {
      if (btn.getAttribute('data-lang') === lang) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked */ }
    }
  }

  function detectLang() {
    var fromUrl = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
    if (fromUrl === 'ua') fromUrl = 'uk';
    if (I18N[fromUrl]) return fromUrl;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && I18N[saved]) return saved;
    } catch (e) { /* storage blocked */ }
    var langs = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < langs.length; i++) {
      var code = String(langs[i]).slice(0, 2).toLowerCase();
      if (I18N[code]) return code;
    }
    return 'en';
  }

  /* Language dropdown */
  function setLangMenu(open) {
    langBox.classList.toggle('is-open', open);
    langBtn.setAttribute('aria-expanded', String(open));
  }
  langBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = !langBox.classList.contains('is-open');
    setLangMenu(open);
    if (open) {
      var active = langBox.querySelector('[aria-current="true"]');
      if (active) active.focus();
    }
  });
  langBox.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.getAttribute('data-lang'), true);
      // a ?lang= in the address would override this choice on reload
      var url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        history.replaceState(null, '', url);
      }
      setLangMenu(false);
      langBtn.focus();
    });
  });
  langBox.addEventListener('keydown', function (e) {
    if (!langBox.classList.contains('is-open')) return;
    var items = Array.prototype.slice.call(langBox.querySelectorAll('[data-lang]'));
    var i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  });
  document.addEventListener('click', function (e) {
    if (!langBox.contains(e.target)) setLangMenu(false);
  });

  var initial = detectLang();
  if (initial !== 'en') setLang(initial, false);

  /* ------------------------------------------------------------
     Header: solid background after scrolling past the top
     ------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  var navToggle = header.querySelector('.nav-toggle');

  function updateHeader() {
    var open = header.classList.contains('nav-open');
    header.classList.toggle('is-solid', open || window.scrollY > 24);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------ */
  function setNav(open) {
    header.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    updateHeader();
  }
  navToggle.addEventListener('click', function () {
    setLangMenu(false);
    setNav(!header.classList.contains('nav-open'));
  });
  header.querySelectorAll('.site-nav a').forEach(function (a) {
    a.addEventListener('click', function () { setNav(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (langBox.classList.contains('is-open')) {
      setLangMenu(false);
      langBtn.focus();
    } else if (header.classList.contains('nav-open')) {
      setNav(false);
      navToggle.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (header.classList.contains('nav-open') && !header.contains(e.target)) setNav(false);
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', function (mq) {
    if (mq.matches) setNav(false);
  });

  /* ------------------------------------------------------------
     Reveal sections on scroll
     ------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) {
      // small stagger for siblings in grids
      var idx = Array.prototype.indexOf.call(el.parentElement.children, el);
      el.style.transitionDelay = Math.min(idx, 5) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ------------------------------------------------------------
     Quote form -> pre-filled email (no server needed)
     ------------------------------------------------------------ */
  var form = document.getElementById('quote-form');
  var status = document.getElementById('form-status');

  if (form) {
    var to = form.getAttribute('data-email');

    form.addEventListener('input', function (e) {
      var field = e.target.closest('.field');
      if (field) field.classList.remove('has-error');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = MSG[currentLang] || MSG.en;
      status.className = 'form-status';
      status.textContent = '';

      var invalid = [];
      form.querySelectorAll('[required]').forEach(function (input) {
        var bad = !input.value.trim();
        input.closest('.field').classList.toggle('has-error', bad);
        input.setAttribute('aria-invalid', String(bad));
        if (bad) invalid.push(input);
      });
      if (invalid.length) {
        status.classList.add('is-error');
        status.textContent = m.required;
        invalid[0].focus();
        return;
      }
      var emailInput = form.elements.email;
      if (!emailInput.checkValidity()) {
        emailInput.closest('.field').classList.add('has-error');
        emailInput.setAttribute('aria-invalid', 'true');
        status.classList.add('is-error');
        status.textContent = m.email;
        emailInput.focus();
        return;
      }

      var lines = [];
      form.querySelectorAll('input, textarea').forEach(function (input) {
        var value = input.value.trim();
        if (!value) return;
        var label = form.querySelector('label[for="' + input.id + '"]');
        lines.push((label ? label.textContent.trim() : input.name) + ': ' + value);
      });

      var subject = m.subject + ': ' + form.elements.from.value.trim() + ' → ' + form.elements.to.value.trim();
      var body = m.intro + '\n' + lines.join('\n');

      window.location.href = 'mailto:' + to +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      status.classList.add('is-ok');
      status.textContent = m.opened + to;
    });
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
