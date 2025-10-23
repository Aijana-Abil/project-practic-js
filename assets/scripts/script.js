// Секция “Most Popular Tools”
// Описание:
// Создайте секцию “Most Popular Tools”, как на примере.
// Это блок с карточками популярных инструментов для дизайнеров и разработчиков.
// Ваша цель — сверстать структуру, стилизовать карточки и реализовать эффект наведения (hover) как у карточки Sketch.

// Что должно быть на странице:
// Заголовок секции: Most Popular Tools
// Подзаголовок: Tools for the best Designers and Developers most popularly used in the world

// Сетка карточек (минимум 6 штук):
// - Figma
// - Sketch
// - Visual Studio Code
// - Notion
// - Slack
// - Invision
// Каждая карточка должна содержать:
// - Логотип инструмента
// - Название
// - Тип лицензии (Free, Paid или Trial & Paid)
// - Короткое описание (можно lorem ipsum)
// - Иконки (сердце ❤️ и папка 📁)
// - Кнопку Visit

// Карточка Sketch в примере выделена визуально (темный фон, оранжевая кнопка и активное сердечко).
// При наведении на любую карточку должно появляться точно такое же оформление, как у Sketch.
// Иконка сердца становится активной (красной)
// Внизу секции — кнопка “Load more”.
const likedIcon = document.getElementById("like_id")

if (likedIcon) {
    likedIcon.addEventListener("click", function() {       
        this.classList.toggle("liked")
    })
}
