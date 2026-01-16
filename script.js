// --- База данных меню (Обновленные картинки) ---
const menuData = {
    hot: [
        { id: 1, name: "Эспрессо", desc: "Крепкий и насыщенный, база всего.", price: 150, img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600" },
        { id: 2, name: "Капучино", desc: "Идеальная молочная пена.", price: 250, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=600" },
        { id: 3, name: "Латте Макиато", desc: "Много молока и шот эспрессо.", price: 280, img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600" },
        { id: 4, name: "Флэт Уайт", desc: "Двойной эспрессо и гладкое молоко.", price: 290, img: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Flat_White_1_%28cropped%29.jpg" },
        { id: 6, name: "Горячий Шоколад", desc: "Густой бельгийский шоколад.", price: 300, img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=600" }
    ],
    cold: [
        // Обновил картинку на красивый слоистый Айс Латте
        { id: 7, name: "Айс Латте", desc: "Классика со льдом и молоком.", price: 280, img: "https://vkusvill.ru/upload/resize/1321056/mindalnyy-ays-latte_588x409x90_c.webp" },
        // Обновил на Бамбл (кофе + апельсин)
        { id: 8, name: "Бамбл Кофе", desc: "Эспрессо с апельсиновым соком и карамелью.", price: 350, img: "https://cdn.starterapp.ru/w:1024/aHR0cHM6Ly9pbWFnZXMyLnN0YXJ0ZXJhcHAuY28vaW1hZ2VzL3FscXN4ajZtL3Byb2R1Y3Rpb24vYjZlZDI1YjUxZWQ1MjU4M2QyMGQ0ZTg0MTBiYjdhZmQ1NTM0ODQ3MS0zNTM0eDM1MzQuanBn" },
        // Обновил на Эспрессо Тоник (пузырьки и лимон)
        { id: 9, name: "Эспрессо Тоник", desc: "Бодрящий, с горчинкой и лаймом.", price: 340, img: "https://shoco.ua/wp-content/uploads/2024/11/img_3009.jpg" },
        // Обновил на Холодную Матчу (зеленая)
        { id: 10, name: "Айс Матча", desc: "Японский чай с кокосовым молоком.", price: 360, img: "https://static.tildacdn.com/tild6337-6636-4666-b831-323265626133/air-tokyo-iced-match.jpg" },
        { id: 12, name: "Лимонад Цитрус", desc: "Домашний лимонад с мятой.", price: 250, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600" }
    ],
    desserts: [
        { id: 13, name: "Чизкейк Нью-Йорк", desc: "Классика.", price: 450, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600" },
        { id: 14, name: "Медовик", desc: "По маминому рецепту.", price: 380, img: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=600" },
        // Обновил на Наполеон (слои)
        { id: 16, name: "Тирамису", desc: "Итальянское облако.", price: 420, img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=600" },
        // Обновил на Красный бархат
        { id: 17, name: "Красный Бархат", desc: "Яркий бисквит с сырным кремом.", price: 400, img: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=600" },
        { id: 18, name: "Эклеры (Сет)", desc: "Ваниль, шоколад, фисташка.", price: 350, img: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?q=80&w=600" },
        { id: 19, name: "Брауни", desc: "Очень шоколадный.", price: 290, img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=600" },
        { id: 20, name: "Макаронс (3 шт)", desc: "Французское печенье.", price: 300, img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=600" },
        { id: 21, name: "Морковный торт", desc: "Пряный и полезный.", price: 370, img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=600" },
        { id: 22, name: "Круассан", desc: "С миндалем.", price: 220, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600" },
        { id: 24, name: "Тарталетка", desc: "Со свежими ягодами.", price: 330, img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=600" }
    ]
};

// --- Состояние Корзины ---
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Рендеринг товаров
    renderCategory('hot', 'hot-container');
    renderCategory('cold', 'cold-container');
    renderCategory('desserts', 'dessert-container');

    // 2. Логика Бургера
    const mobileMenu = document.getElementById('mobile-menu');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-list a');

    mobileMenu.addEventListener('click', () => {
        navList.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // 3. Модальное окно
    const modal = document.getElementById('cart-modal');
    const cartBtn = document.getElementById('cart-btn');
    const closeBtn = document.querySelector('.close-btn');

    cartBtn.addEventListener('click', openCart);

    // Закрытие с анимацией
    closeBtn.addEventListener('click', closeCartWithAnimation);
    window.onclick = (e) => {
        if (e.target == modal) closeCartWithAnimation();
    };

    // 4. Инициализация анимаций скролла (Intersection Observer)
    initScrollAnimations();
});

// --- АНИМАЦИИ СКРОЛЛА ---
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1, // Элемент должен быть виден хотя бы на 10%
        rootMargin: "0px 0px -50px 0px" // Срабатывает чуть раньше, чем элемент достигнет низа
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-visible');
                observer.unobserve(entry.target); // Анимируем только один раз
            }
        });
    }, observerOptions);

    // Следим за заголовками секций
    document.querySelectorAll('.scroll-animate').forEach(el => {
        el.classList.add('scroll-hidden');
        observer.observe(el);
    });

    // Следим за карточками (они уже отрендерены)
    document.querySelectorAll('.card').forEach(el => {
        observer.observe(el);
    });
}

function renderCategory(category, containerId) {
    const container = document.getElementById(containerId);

    menuData[category].forEach((item, index) => {
        const card = document.createElement('div');
        // Добавляем класс для скрытия изначально
        card.className = 'card scroll-hidden';

        // Добавляем задержку (stagger effect), чтобы карточки появлялись лесенкой
        // index % 3 обеспечивает красивую волну даже на больших экранах
        card.style.transitionDelay = `${(index % 4) * 100}ms`;

        card.innerHTML = `
            <div class="card-image" style="background-image: url('${item.img}');"></div>
            <div class="card-info">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div class="card-bottom">
                    <span class="price">${item.price} ₴</span>
                    <button class="add-btn" onclick="addToCart(${item.id}, '${category}')">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function addToCart(id, category) {
    const item = menuData[category].find(i => i.id === id);
    cart.push(item);
    updateCartCount();

    // Эффект нажатия на кнопку
    const btn = event.target.closest('.add-btn');
    const originalContent = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = "#D4A373";
    btn.style.transform = "scale(1.2)"; // Небольшой "скачок" кнопки

    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.style.background = "";
        btn.style.transform = "scale(1)";
    }, 1000);
}

function updateCartCount() {
    const countBadge = document.getElementById('cart-count');
    countBadge.innerText = cart.length;

    // Анимация прыжка иконки корзины
    countBadge.parentElement.style.transform = "scale(1.3)";
    setTimeout(() => {
        countBadge.parentElement.style.transform = "scale(1)";
    }, 200);
}

function openCart() {
    const modal = document.getElementById('cart-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const totalEl = document.getElementById('total-price');
    const prepayEl = document.getElementById('prepayment-price');

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">В корзине пусто :(</p>';
        totalEl.innerText = '0 ₴';
        prepayEl.innerText = '0 ₴';
    } else {
        let total = 0;
        const counts = {};
        cart.forEach(x => { counts[x.id] = (counts[x.id] || 0) + 1; });
        const uniqueItems = [...new Set(cart)];

        uniqueItems.forEach((item, index) => {
            const qty = counts[item.id];
            const itemSum = item.price * qty;
            total += itemSum;

            const div = document.createElement('div');
            div.className = 'cart-item';
            // Анимация вылета пунктов в корзине
            div.style.animationDelay = `${index * 50}ms`;

            div.innerHTML = `
                <div>
                    <b>${item.name}</b> <br>
                    <small>${item.price} ₴ x ${qty}</small>
                </div>
                <div>
                    <b>${itemSum} ₴</b>
                    <i class="fas fa-trash" style="color:red; margin-left:10px; cursor:pointer;" onclick="removeFromCart(${item.id})"></i>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });

        totalEl.innerText = total + ' ₴';
        const prepayment = Math.round(total * 0.2);
        prepayEl.innerText = prepayment + ' ₴';
    }

    modal.style.display = 'flex';
    // Небольшой таймаут чтобы CSS transition сработал после display: flex
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

function closeCartWithAnimation() {
    const modal = document.getElementById('cart-modal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300); // Ждем окончания анимации CSS (0.3s)
}

function removeFromCart(id) {
    const index = cart.findIndex(i => i.id === id);
    if (index > -1) {
        cart.splice(index, 1);
    }
    updateCartCount();
    openCart();
}