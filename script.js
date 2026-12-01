// Глобальные переменные
let currentLang = 'ru';
let currentDate = new Date();
let viewingDate = new Date();

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    initDate();
    initNavigation();
    initLanguageSwitch();
    initCheckboxes();
    initMoodTracker();
    initVisionBoard();
    initDaySelector();
    initAddButtons();
    updateUI();
});

// Инициализация даты (автоматическая, защищённая)
function initDate() {
    currentDate = new Date();
    viewingDate = new Date(currentDate);
    updateDateDisplay();
}

// Обновление отображения даты
function updateDateDisplay() {
    const daysOfWeek = currentLang === 'ru' 
        ? ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
        : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    const months = currentLang === 'ru'
        ? ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
        : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const dateStr = `${daysOfWeek[viewingDate.getDay()]}, ${viewingDate.getDate()} ${months[viewingDate.getMonth()]}`;
    document.getElementById('currentDate').textContent = dateStr;
    document.getElementById('currentDayDisplay').textContent = dateStr;
}

// Навигация по вкладкам
function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    const tabs = document.querySelectorAll('.tab');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            navBtns.forEach(b => b.classList.remove('active'));
            tabs.forEach(t => t.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });
}

// Переключатель языка
function initLanguageSwitch() {
    const langSwitch = document.getElementById('langSwitch');
    langSwitch.addEventListener('click', () => {
        currentLang = currentLang === 'ru' ? 'en' : 'ru';
        updateLanguage();
    });
}

function updateLanguage() {
    document.querySelectorAll('[data-ru]').forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });
    updateDateDisplay();
}

// Чекбоксы с сохранением
function initCheckboxes() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach((cb, index) => {
        cb.addEventListener('change', () => {
            localStorage.setItem(`task_${index}`, cb.checked);
            updateProgress();
        });
        
        const saved = localStorage.getItem(`task_${index}`);
        if (saved === 'true') cb.checked = true;
    });

    // Сохранение предметов
    const subjectInputs = document.querySelectorAll('.subject-input');
    subjectInputs.forEach((input, index) => {
        input.addEventListener('input', () => {
            localStorage.setItem(`subject_${index}`, input.value);
        });
        
        const saved = localStorage.getItem(`subject_${index}`);
        if (saved) input.value = saved;
    });

    // Сохранение плейлиста и благодарности
    const playlistInput = document.getElementById('playlistInput');
    const gratitudeInput = document.getElementById('gratitudeInput');
    
    playlistInput.addEventListener('input', () => {
        localStorage.setItem('playlist', playlistInput.value);
    });
    
    gratitudeInput.addEventListener('input', () => {
        localStorage.setItem('gratitude', gratitudeInput.value);
    });

    const savedPlaylist = localStorage.getItem('playlist');
    if (savedPlaylist) playlistInput.value = savedPlaylist;
    
    const savedGratitude = localStorage.getItem('gratitude');
    if (savedGratitude) gratitudeInput.value = savedGratitude;
}

// Трекер настроения
function initMoodTracker() {
    const moodBtns = document.querySelectorAll('.mood-btn');
    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            moodBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            localStorage.setItem('mood', btn.dataset.mood);
        });
        
        const savedMood = localStorage.getItem('mood');
        if (savedMood === btn.dataset.mood) btn.classList.add('selected');
    });
}

// Карта желаний
function initVisionBoard() {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const visionBoard = document.getElementById('visionBoard');

    uploadZone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = document.createElement('img');
                img.src = event.target.result;
                img.style.width = '100%';
                img.style.borderRadius = '15px';
                img.style.border = '2px solid var(--sage-green)';
                visionBoard.insertBefore(img, uploadZone);
                localStorage.setItem('visionImage', event.target.result);
            };
            reader.readAsDataURL(file);
        }
    });

    const savedImage = localStorage.getItem('visionImage');
    if (savedImage) {
        const img = document.createElement('img');
        img.src = savedImage;
        img.style.width = '100%';
        img.style.borderRadius = '15px';
        img.style.border = '2px solid var(--sage-green)';
        visionBoard.insertBefore(img, uploadZone);
    }
}

// Селектор дней
function initDaySelector() {
    const prevDay = document.getElementById('prevDay');
    const nextDay = document.getElementById('nextDay');

    prevDay.addEventListener('click', () => {
        viewingDate.setDate(viewingDate.getDate() - 1);
        updateUI();
    });

    nextDay.addEventListener('click', () => {
        viewingDate.setDate(viewingDate.getDate() + 1);
        updateUI();
    });
}

// Кнопки добавления
function initAddButtons() {
    const addTaskBtn = document.getElementById('addTaskBtn');
    addTaskBtn.addEventListener('click', () => {
        const taskName = prompt(currentLang === 'ru' ? 'Название задачи:' : 'Task name:');
        if (taskName) {
            const taskList = document.getElementById('eveningTasks');
            const li = document.createElement('li');
            const checkboxId = `custom_${Date.now()}`;
            li.innerHTML = `<input type="checkbox" id="${checkboxId}"> <label for="${checkboxId}">${taskName}</label>`;
            taskList.appendChild(li);
        }
    });

    const addGoalBtn = document.getElementById('addGoalBtn');
    addGoalBtn.addEventListener('click', () => {
        const goalName = prompt(currentLang === 'ru' ? 'Название цели:' : 'Goal name:');
        if (goalName) {
            const goalCards = document.getElementById('goalCards');
            const card = document.createElement('div');
            card.className = 'card';
            card.textContent = goalName;
            goalCards.appendChild(card);
        }
    });

    const addVisionBtn = document.getElementById('addVisionBtn');
    addVisionBtn.addEventListener('click', () => {
        const wishText = prompt(currentLang === 'ru' ? 'Твоё желание:' : 'Your wish:');
        if (wishText) {
            const visionBoard = document.getElementById('visionBoard');
            const wish = document.createElement('div');
            wish.className = 'card';
            wish.textContent = wishText;
            visionBoard.appendChild(wish);
        }
    });

    const addEventBtn = document.getElementById('addEventBtn');
    addEventBtn.addEventListener('click', () => {
        const eventName = prompt(currentLang === 'ru' ? 'Название события:' : 'Event name:');
        if (eventName) {
            alert(`${currentLang === 'ru' ? 'Событие добавлено:' : 'Event added:'} ${eventName}`);
        }
    });

    const nextMonthBtn = document.getElementById('nextMonthBtn');
    nextMonthBtn.addEventListener('click', () => {
        alert(currentLang === 'ru' ? 'Функция следующего месяца в разработке!' : 'Next month feature in development!');
    });
}

// Обновление UI
function updateUI() {
    updateDateDisplay();
    checkKitchenDuty();
    checkAdvent();
    updateNewYearTask();
    updateProgress();
    updateCalendar();
}

// Проверка дежурства на кухне (паттерн: 1 день дежурство, 2 отдыха, 2 дежурства, 2 отдыха)
function checkKitchenDuty() {
    const day = viewingDate.getDate();
    const month = viewingDate.getMonth();
    
    // Только для декабря 2024
    if (month === 11 && viewingDate.getFullYear() === 2024) {
        // Паттерн: 1(да), 2-3(нет), 4-5(да), 6-7(нет), 8-9(да)...
        const isDuty = (day - 1) % 4 < 1 || ((day - 1) % 4 >= 2 && (day - 1) % 4 < 3);
        
        // Упрощённая логика: 1, 4-5, 8-9, 12-13, 16-17, 20-21, 24-25, 28-29
        const dutyDays = [1, 4, 5, 8, 9, 12, 13, 16, 17, 20, 21, 24, 25, 28, 29];
        const isKitchenDuty = dutyDays.includes(day);
        
        const kitchenAlert = document.getElementById('kitchenAlert');
        const kitchenTasks = document.querySelectorAll('.kitchen-task');
        
        if (isKitchenDuty) {
            kitchenAlert.style.display = 'block';
            kitchenTasks.forEach(task => task.style.display = 'flex');
        } else {
            kitchenAlert.style.display = 'none';
            kitchenTasks.forEach(task => task.style.display = 'none');
        }
    } else {
        document.getElementById('kitchenAlert').style.display = 'none';
        document.querySelectorAll('.kitchen-task').forEach(task => task.style.display = 'none');
    }
}

// Проверка адвент-календаря
function checkAdvent() {
    const day = viewingDate.getDate();
    const month = viewingDate.getMonth();
    const year = viewingDate.getFullYear();
    
    if (month === 11 && year === 2024 && day >= 7 && day <= 30) {
        document.getElementById('adventAlert').style.display = 'block';
        const daysToNY = 31 - day;
        document.getElementById('daysToNYAdv').textContent = daysToNY;
        document.getElementById('daysToNY').textContent = daysToNY;
    } else {
        document.getElementById('adventAlert').style.display = 'none';
    }
}

// Новогодняя активность
function updateNewYearTask() {
    const day = viewingDate.getDate();
    const month = viewingDate.getMonth();
    const year = viewingDate.getFullYear();
    const nyTaskEl = document.getElementById('nyTask');
    
    const nyActivities = [
        currentLang === 'ru' ? "Напиши письмо Деду Морозу ✉️" : "Write a letter to Santa ✉️",
        currentLang === 'ru' ? "Испеки имбирный пряник 🍪" : "Bake a gingerbread cookie 🍪",
        currentLang === 'ru' ? "Выпей какао на улице ☕" : "Drink hot cocoa outside ☕",
        currentLang === 'ru' ? "Сделай бумажную снежинку ❄️" : "Make a paper snowflake ❄️",
        currentLang === 'ru' ? "Найди самые теплые тапочки 🧦" : "Find the warmest slippers 🧦",
        currentLang === 'ru' ? "Посмотри новогодний фильм 🎬" : "Watch a New Year movie 🎬",
        currentLang === 'ru' ? "Укрась свой блокнот 🎀" : "Decorate your notebook 🎀"
    ];
    
    if (month === 11 && year === 2024 && day >= 7 && day <= 30) {
        const activityIndex = (day - 7) % nyActivities.length;
        nyTaskEl.innerHTML = `<p>${nyActivities[activityIndex]}</p>`;
    } else {
        nyTaskEl.innerHTML = `<p>${currentLang === 'ru' ? 'Новогодние активности начнутся 7 декабря! 🎅' : 'New Year activities start December 7th! 🎅'}</p>`;
    }
}

// Обновление прогресса
function updateProgress() {
    const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');
    const checkedCheckboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    
    const total = allCheckboxes.length;
    const completed = checkedCheckboxes.length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;
    
    document.getElementById('progressFill').style.width = `${percentage}%`;
    document.getElementById('completedCount').textContent = completed;
    document.getElementById('totalCount').textContent = total;
    
    // Челленджи
    const challengeCheckboxes = document.querySelectorAll('.challenges input[type="checkbox"]');
    const completedChallenges = document.querySelectorAll('.challenges input[type="checkbox"]:checked').length;
    const challengePercentage = (completedChallenges / 5) * 100;
    
    document.getElementById('challengeProgress').style.width = `${challengePercentage}%`;
    document.getElementById('completedChallenges').textContent = completedChallenges;
}

// Обновление календаря
function updateCalendar() {
    const calendar = document.getElementById('miniCalendar');
    calendar.innerHTML = '';
    
    const daysOfWeek = currentLang === 'ru' 
        ? ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
        : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    daysOfWeek.forEach(day => {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day header';
        dayEl.textContent = day;
        calendar.appendChild(dayEl);
    });
    
    const year = viewingDate.getFullYear();
    const month = viewingDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        calendar.appendChild(emptyDay);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        dayEl.textContent = day;
        
        if (day === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear()) {
            dayEl.classList.add('today');
        }
        
        calendar.appendChild(dayEl);
    }
}
