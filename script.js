document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('flowers-container');
    const flowers = ['🌸', '🌷', '🌹', '🌺', '🌻', '💐'];

    // Функция создания одного цветка
    function createFlower() {
        const flower = document.createElement('div');
        flower.classList.add('falling-flower');
        
        // Выбираем случайный эмодзи
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        
        // Случайная позиция по горизонтали (от 0 до 100%)
        flower.style.left = Math.random() * 100 + 'vw';
        
        // Случайный размер (от 20px до 40px)
        flower.style.fontSize = (Math.random() * 20 + 20) + 'px';
        
        // Случайная длительность падения (от 3 до 8 секунд)
        const duration = Math.random() * 5 + 3;
        flower.style.animationDuration = duration + 's';
        
        // Добавляем на страницу
        container.appendChild(flower);

        // Удаляем цветок после того, как он упал, чтобы не забивать память
        setTimeout(() => {
            flower.remove();
        }, duration * 1000);
    }

    // Запускаем создание цветов каждые 300 миллисекунд
    setInterval(createFlower, 300);
});