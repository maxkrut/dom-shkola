# Changelog

## 1.0.8 - 2026-12-02

- **Источники.** Официальные PDF/XLSX, даты актов и сверки, сведения о сборке и лицензии собраны в разделе «Источники и лицензии». У каждого района один список документов.

<details>
<summary>English</summary>

- **Sources.** Official PDF/XLSX files, document dates, source verification dates, build information and licences are together in Sources and licences. Each district has a single document list.

</details>

## 1.0.7 - 2026-12-02

- **Карточка школы.** Списки домов на улицах по умолчанию свёрнуты и открываются при выборе улицы.
- **Источники.** В разделе «О проекте» обе даты видны на узком экране. Документы сгруппированы по районам для вспомогательных технологий.
- **Загрузка.** Блоки больших школьных списков загружаются параллельно с ограничением одновременных запросов.

<details>
<summary>English</summary>

- **School card.** Street groups start collapsed and expand when selected.
- **Sources.** Both dates fit on small screens in About. District documents have their own row groups for assistive technology.
- **Loading.** Large school lists load in parallel batches with a request limit.

</details>

## 1.0.6 - 2026-12-02

- **Поиск.** Смена района сохраняет введённый запрос и уточняет варианты. Пользователь сам выбирает нужный дом или школу.
- **Переходы.** `Escape` последовательно закрывает вложенный просмотр, затем возвращает к предыдущей карточке. Из школы, открытой из карточки дома, показывается один возврат к этому дому.
- **Клавиатура.** После закрытия карточки фокус приходит к карте. После повтора загрузки адресов участка, дома или школы фокус переходит к результату, если пользователь продолжает работать в этой карточке.

<details>
<summary>English</summary>

- **Search.** Changing districts keeps the query and refines the results. The user chooses the intended address or school.
- **Navigation.** Escape steps out of nested views and returns to the previous card. A school opened from a house card shows one return link to that house.
- **Keyboard.** Closing a card returns focus to the map. Retrying an area, address or school load takes focus to the result when the user has stayed in that card.

</details>

## 1.0.5 - 2026-12-02

- **Поиск.** Подсказки для конкретного дома сгруппированы по районам. Варианты из разных районов требуют явного выбора адреса. В пустом результате появился пример запроса.
- **Участки и документы.** Приблизительные границы поясняются в начале карточки. Сравнение школ открывается по запросу. Одинаковые документы сгруппированы, а переключатель целой страницы расположен до изображения. Легенда показывает границы СНТ.
- **Мобильная карта.** Панель занимает своё место при первой отрисовке. Длинные адреса помещаются рядом с кнопкой закрытия, исправлено переполнение панели документа. Карта показывает состояние загрузки.
- **Доступность.** Ссылка пропуска ведёт к полю поиска, исправлены доступные имена и контраст меток на карте.

<details>
<summary>English</summary>

- **Search.** Address suggestions for a specific house are grouped by district. When matches span districts, the user chooses the address explicitly. The empty state includes an example query.
- **Areas and documents.** The approximate boundary note appears at the top of the card. School comparison opens on request. Excerpts from the same document are grouped, and the full-page switch sits before the image. The legend includes garden association boundaries.
- **Mobile map.** The panel takes its position on the first paint. Long addresses fit next to the close button and the document panel no longer overflows. The map shows a loading state.
- **Accessibility.** The skip link goes to the search field. Accessible names and map badge contrast have been improved.

</details>

## 1.0.4 - 2026-11-29

- **Адреса.** Уточнены координаты 217 адресов Пушкинского района в 221 записи о закреплении. Точки сверены с исходными зданиями HOITH и OpenStreetMap.
- **Карта.** Пересчитаны затронутые школьные контуры. При выборе школы карта показывает обновлённую область и уточнённые точки домов.

<details>
<summary>English</summary>

- **Addresses.** Improved the coordinates of 217 addresses in Pushkinsky District across 221 school assignment records. The points were checked against building data from HOITH and OpenStreetMap.
- **Map.** Rebuilt the affected school area boundaries. Selecting a school shows its updated area and corrected house points on the map.

</details>

## 1.0.3 - 2026-11-19

**Безопасность.** Карта использует MapLibre GL JS 6.4.1 вместо 6.0.0. Эта версия исправляет уязвимость межсайтового скриптинга (XSS) при обработке HTML. [GHSA-jrc7-96c5-q579](https://github.com/advisories/GHSA-jrc7-96c5-q579)

<details>
<summary>English</summary>

**Security.** The map now uses MapLibre GL JS 6.4.1, upgraded from 6.0.0. This fixes a cross-site scripting (XSS) vulnerability in HTML sanitization. [GHSA-jrc7-96c5-q579](https://github.com/advisories/GHSA-jrc7-96c5-q579)

</details>

## 1.0.2 - 2026-11-19

Выпуск использует адреса, координаты и закрепления из 1.0.1. Предложенные изменения по 13 районам отложены до сверки с районными источниками.

- **Карта.** Фиолетовый контур у школы № 142 Выборгского района показывает, что граница построена по приблизительным точкам адресов. При выборе школы контур подсвечивается синим. В карточке появилось пояснение и указание сверять закрепление дома с документом.
- **Счётчики школ.** Сайт рассчитывает число адресов и число записей о закреплении по опубликованному реестру. У школы № 75 Петроградского района теперь отображается 81 действующий адрес вместо 80. У школы № 99 того же района 123 действующих адреса, на которые приходится 245 действующих записей.
- **Публикация.** Сборка останавливается, если в поставке отсутствуют тайлы, файлы реестра или страницы документов, если карта и адресный индекс расходятся по контурам или школам либо если размер сайта превышает 1 ГБ.

<details>
<summary>English</summary>

This patch uses the addresses, coordinates and school assignments from 1.0.1. Proposed changes across 13 districts are pending verification against district sources.

- **Map.** School 142 in Vyborgsky District has a purple outline because its area was drawn around approximate address points. Selecting the school highlights it in blue. The school card explains how to confirm a home's assignment in the official document.
- **School totals.** Address and assignment counts now come from the published register. School 75 in Petrogradsky District shows 81 current addresses, up from 80. School 99 in the same district has 123 current addresses across 245 current assignment records.
- **Publication.** The build stops if the package is missing referenced tiles, register files or document pages, if the map and address index disagree on areas or their schools, or if the site exceeds 1 GB.

</details>

## 1.0.1 - 2026-11-11

- Viewer: keep school areas visible when an address is selected; clearer shared-area labels and `∩` badges on the map.
- Mobile: map refit when showing the map; screen-reader labels on the map toggle; readable «О проекте» table on narrow screens.
- SNT: «Информация о СНТ» instead of a misleading boundary button; district in the card; garden rows stay expanded in school lists.
- Documents: single-document schools hide the redundant selector; deduplicated rule lines; PDF fragment scroll centers on the highlighted row.
- School card: explain map marker when the building address is missing in the register.

## 1.0.0 - 2026-11-08

- Search for schools and addresses in Saint Petersburg.
- View assigned addresses and approximate school areas on an interactive map.
- Open excerpts and links to official district documents.
