# Практична робота №7-8 — JavaScript: інтерактивність мінісайту

**Автор:** Владислав Данюк  
**Дисципліна:** Створення Web-сайтів (Front-end) / Web-програмування

## Реалізовані функції

| # | Завдання | Файл | Функція |
|---|----------|------|---------|
| 1 | Структура JS, підключення через `defer`, init-функції | `js/main.js` | `init()` |
| 2 | Підсвічування активного пункту навігації | `js/main.js` | `initActiveNav()` |
| 3 | Мобільне меню (бургер) + анімація в хрестик | `js/main.js` | `initMenuToggle()` |
| 4 | Перемикач теми 🌙☀️ + збереження в `localStorage` | `js/main.js` | `initThemeToggle()` |
| 5 | Кнопка «↑ Вгору» + динамічний рік у footer | `js/main.js` | `initBackToTop()` / `initFooterYear()` |
| 6 | Акордеон FAQ (index.html) | `js/main.js` | `initAccordion()` |
| 7 | Фільтрація карток навичок + пошук по таблиці | `js/main.js` | `initFilters()` / `initTableSearch()` |
| 8 | Модальне вікно для зображення | `js/main.js` | `initModal()` |
| 9 | Валідація форми + лічильник символів | `js/contact.js` | `validateForm()` / `initCharCounter()` |
| 10 | Чернетка в `localStorage` + `FormData` submit | `js/contact.js` | `initDraftAutoSave()` / `initSubmitHandler()` |
| Б5 | Модальне підтвердження очищення чернетки | `js/contact.js` | `initClearDraft()` |

## Технічні особливості

- Без inline-обробників (`onclick="..."` не використовується)
- Перевірка наявності елементів перед роботою (`if (!el) return`)
- Ключі localStorage: `siteTheme`, `contactDraft`
- Тема відновлюється при перезавантаженні будь-якої сторінки
- Чернетка форми відновлюється автоматично
- XSS-захист у блоці підтвердження (`escapeHtml`)
- Закриття модалок клавішею `Escape` і кліком на overlay
- Фокус-менеджмент при відкритті/закритті модалок

## Як запустити

```bash
git clone https://github.com/Kmanill/lab07-js.git
```
Відкрити `index.html` у браузері або через **Live Server** у VS Code.

## Структура проєкту

```
lab07-js/
├─ index.html
├─ pages/
│  ├─ about.html
│  └─ contact.html
├─ assets/
│  ├─ img/
│  └─ media/
├─ styles/
│  ├─ style.css
│  └─ responsive.css
├─ js/
│  ├─ main.js
│  └─ contact.js
└─ README.md
```
