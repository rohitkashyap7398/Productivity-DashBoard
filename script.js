// Mobile Menu Functionality
function mobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            menuBtn.innerHTML = nav.classList.contains('active') ? 
                '<i class="ri-close-line"></i>' : 
                '<i class="ri-menu-line"></i>';
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
                nav.classList.remove('active');
                menuBtn.innerHTML = '<i class="ri-menu-line"></i>';
            }
        });
    }
}

// Open Features Functionality
function openFeatures() {
    var allElems = document.querySelectorAll('.elem');
    var fullElemPage = document.querySelectorAll('.fullElem');
    var fullElemPageBackBtn = document.querySelectorAll('.fullElem .back');

    allElems.forEach(function (elem) {
        elem.addEventListener('click', function () {
            fullElemPage[elem.id].style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Close mobile menu if open
            const nav = document.querySelector('nav');
            const menuBtn = document.querySelector('.mobile-menu-btn');
            if (nav && menuBtn) {
                nav.classList.remove('active');
                menuBtn.innerHTML = '<i class="ri-menu-line"></i>';
            }
        });
    });

    fullElemPageBackBtn.forEach(function (back) {
        back.addEventListener('click', function () {
            fullElemPage[back.id].style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });
}

// Todo List Functionality
function todoList() {
    var currentTask = [];

    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'));
    }

    function renderTask() {
        var allTask = document.querySelector('.allTask');
        var sum = '';

        if (currentTask.length === 0) {
            sum = '<div class="empty-task"><p>No tasks yet. Add your first task!</p></div>';
        } else {
            currentTask.forEach(function (elem, idx) {
                var impClass = elem.imp ? 'true' : 'false';
                var impText = elem.imp ? ' ⭐ Important' : '';
                
                sum = sum + `<div class="task">
                    <h5>${elem.task}${impText} <span class="${impClass}">imp</span></h5>
                    <button id="${idx}">Mark as Completed</button>
                </div>`;
            });
        }

        allTask.innerHTML = sum;
        localStorage.setItem('currentTask', JSON.stringify(currentTask));

        // Add event listeners to task buttons
        document.querySelectorAll('.task button').forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (confirm('Mark this task as completed?')) {
                    currentTask.splice(btn.id, 1);
                    renderTask();
                }
            });
        });
    }
    
    renderTask();

    let form = document.querySelector('.addTask form');
    let taskInput = document.querySelector('.addTask form #task-input');
    let taskDetailsInput = document.querySelector('.addTask form textarea');
    let taskCheckbox = document.querySelector('.addTask form #check');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (taskInput.value.trim()) {
                currentTask.push({
                    task: taskInput.value,
                    details: taskDetailsInput.value,
                    imp: taskCheckbox.checked
                });
                renderTask();

                // Reset form
                taskCheckbox.checked = false;
                taskInput.value = '';
                taskDetailsInput.value = '';
                taskInput.focus();
                
                // Show success message
                showNotification('Task added successfully!');
            } else {
                showNotification('Please enter a task!', 'error');
            }
        });
    }
}

// Daily Planner Functionality
function dailyPlanner() {
    var dayPlanner = document.querySelector('.day-planner');
    var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {};
    var hours = Array.from({ length: 18 }, (_, idx) => {
        let hour = 6 + idx;
        let nextHour = 7 + idx;
        let period1 = hour >= 12 ? (hour > 12 ? hour - 12 : hour) : hour;
        let period2 = nextHour >= 12 ? (nextHour > 12 ? nextHour - 12 : nextHour) : nextHour;
        let ampm1 = hour >= 12 ? 'PM' : 'AM';
        let ampm2 = nextHour >= 12 ? 'PM' : 'AM';
        return `${period1}${ampm1} - ${period2}${ampm2}`;
    });

    var wholeDaySum = '';
    hours.forEach(function (elem, idx) {
        var savedData = dayPlanData[idx] || '';
        wholeDaySum = wholeDaySum + `<div class="day-planner-time">
            <p>${elem}</p>
            <input id="${idx}" type="text" placeholder="Add plan..." value="${savedData}">
        </div>`;
    });

    dayPlanner.innerHTML = wholeDaySum;

    var dayPlannerInput = document.querySelectorAll('.day-planner input');
    dayPlannerInput.forEach(function (elem) {
        elem.addEventListener('input', function () {
            dayPlanData[elem.id] = elem.value;
            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData));
        });
        
        // Add focus effect
        elem.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        elem.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
}

// Motivational Quote Functionality
function motivationalQuote() {
    var motivationQuoteContent = document.querySelector('.motivation-2 h1');
    var motivationAuthor = document.querySelector('.motivation-3 h2');

    // Default quotes in case API fails
    var defaultQuotes = [
        {
            content: "The secret of getting ahead is getting started.",
            author: "Mark Twain"
        },
        {
            content: "Don't watch the clock; do what it does. Keep going.",
            author: "Sam Levenson"
        },
        {
            content: "The way to get started is to quit talking and begin doing.",
            author: "Walt Disney"
        }
    ];

    async function fetchQuote() {
        try {
            let response = await fetch('https://api.quotable.io/random');
            if (!response.ok) throw new Error('Network response was not ok');
            
            let data = await response.json();
            motivationQuoteContent.innerHTML = `"${data.content}"`;
            motivationAuthor.innerHTML = `- ${data.author}`;
        } catch (error) {
            console.error('Error fetching quote:', error);
            // Use random default quote
            const randomQuote = defaultQuotes[Math.floor(Math.random() * defaultQuotes.length)];
            motivationQuoteContent.innerHTML = `"${randomQuote.content}"`;
            motivationAuthor.innerHTML = `- ${randomQuote.author}`;
        }
    }

    fetchQuote();
    
    // Refresh quote every hour
    setInterval(fetchQuote, 3600000);
}

// Pomodoro Timer Functionality
function pomodoroTimer() {
    let timer = document.querySelector('.pomo-timer h1');
    var startBtn = document.querySelector('.pomo-timer .start-timer');
    var pauseBtn = document.querySelector('.pomo-timer .pause-timer');
    var resetBtn = document.querySelector('.pomo-timer .reset-timer');
    var session = document.querySelector('.pomodoro-fullpage .session');
    var isWorkSession = true;

    let totalSeconds = 25 * 60;
    let timerInterval = null;
    let isRunning = false;

    function updateTimer() {
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        timer.innerHTML = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    function startTimer() {
        if (isRunning) return;
        
        isRunning = true;
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        
        clearInterval(timerInterval);

        timerInterval = setInterval(function () {
            if (totalSeconds > 0) {
                totalSeconds--;
                updateTimer();
                
                // Update tab title with timer
                if (isWorkSession) {
                    document.title = `${timer.textContent} - Work Session`;
                } else {
                    document.title = `${timer.textContent} - Break Time`;
                }
            } else {
                clearInterval(timerInterval);
                isRunning = false;
                startBtn.disabled = false;
                
                if (isWorkSession) {
                    isWorkSession = false;
                    totalSeconds = 5 * 60;
                    session.innerHTML = 'Break Time';
                    session.style.backgroundColor = 'var(--blue)';
                    showNotification('Time for a break! 5 minutes starts now.', 'info');
                } else {
                    isWorkSession = true;
                    totalSeconds = 25 * 60;
                    session.innerHTML = 'Work Session';
                    session.style.backgroundColor = 'var(--green)';
                    showNotification('Break time over! Ready for another work session.', 'info');
                }
                updateTimer();
                document.title = 'Productivity Dashboard';
            }
        }, 1000);
    }

    function pauseTimer() {
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        document.title = 'Productivity Dashboard';
    }
    
    function resetTimer() {
        clearInterval(timerInterval);
        isRunning = false;
        isWorkSession = true;
        totalSeconds = 25 * 60;
        session.innerHTML = 'Work Session';
        session.style.backgroundColor = 'var(--green)';
        updateTimer();
        startBtn.disabled = false;
        pauseBtn.disabled = false;
        document.title = 'Productivity Dashboard';
    }
    
    if (startBtn) startBtn.addEventListener('click', startTimer);
    if (pauseBtn) pauseBtn.addEventListener('click', pauseTimer);
    if (resetBtn) resetBtn.addEventListener('click', resetTimer);
    
    // Initialize
    updateTimer();
    pauseBtn.disabled = true;
}

// Weather Functionality
function weatherFunctionality() {
    // For demo purposes, using static data
    // In production, you would use a weather API with your API key
    var header1Time = document.querySelector('.header1 h1');
    var header1Date = document.querySelector('.header1 h2');
    var header1Location = document.querySelector('.header1 h4');
    var header2Temp = document.querySelector('.header2 h2');
    var header2Condition = document.querySelector('.header2 h4');
    var precipitation = document.querySelector('.header2 .precipitation');
    var humidity = document.querySelector('.header2 .humidity');
    var wind = document.querySelector('.header2 .wind');

    function updateWeatherData() {
        // Demo weather data - you can replace with real API call
        const weatherData = {
            temp: '20°C',
            condition: 'Light Rain',
            windSpeed: '10 km/h',
            humidity: '49%',
            precipitation: '35%'
        };
        
        header2Temp.innerHTML = weatherData.temp;
        header2Condition.innerHTML = weatherData.condition;
        wind.innerHTML = `Wind: ${weatherData.windSpeed}`;
        humidity.innerHTML = `Humidity: ${weatherData.humidity}`;
        precipitation.innerHTML = `Precipitation: ${weatherData.precipitation}`;
    }

    function timeDate() {
        const totalDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        
        var date = new Date();
        var dayOfWeek = totalDaysOfWeek[date.getDay()];
        var hours = date.getHours();
        var minutes = date.getMinutes();
        var seconds = date.getSeconds();
        var tarik = date.getDate();
        var month = monthNames[date.getMonth()];
        var year = date.getFullYear();

        header1Date.innerHTML = `${tarik} ${month}, ${year}`;

        var ampm = hours >= 12 ? 'PM' : 'AM';
        var displayHours = hours % 12 || 12;
        
        header1Time.innerHTML = `${dayOfWeek}, ${String(displayHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} ${ampm}`;
    }

    // Initialize
    updateWeatherData();
    timeDate();
    setInterval(timeDate, 1000);
    
    // Update weather every 30 minutes
    setInterval(updateWeatherData, 1800000);
}

// Theme Changing Functionality
function changeTheme() {
    var themeButton = document.querySelector('.theme');
    var rootElement = document.documentElement;
    var themeDots = document.querySelectorAll('.theme-dot');

    // Theme configurations
    var themes = [
        {
            name: "theme1",
            pri: '#F8F4E1',
            sec: '#381c0a',
            tri1: '#FEBA17',
            tri2: '#74512D',
            red: 'red',
            green: 'rgb(9, 138, 89)',
            blue: 'rgb(0, 191, 255)',
            black: 'black'
        },
        {
            name: "theme2",
            pri: '#F8F4E1',
            sec: '#222831',
            tri1: '#948979',
            tri2: '#393E46',
            red: '#ff6b6b',
            green: '#51cf66',
            blue: '#339af0',
            black: '#1a1a2e'
        },
        {
            name: "theme3",
            pri: '#F1EFEC',
            sec: '#030303',
            tri1: '#D4C9BE',
            tri2: '#123458',
            red: '#dc2626',
            green: '#16a34a',
            blue: '#0284c7',
            black: '#000000'
        }
    ];

    // Load saved theme or default to theme1
    var currentThemeIndex = localStorage.getItem('currentTheme') || 0;
    
    // Apply theme on load
    applyTheme(currentThemeIndex);

    // Theme button click to cycle through themes
    themeButton.addEventListener('click', function () {
        currentThemeIndex = (parseInt(currentThemeIndex) + 1) % themes.length;
        applyTheme(currentThemeIndex);
        localStorage.setItem('currentTheme', currentThemeIndex);
        
        // Show notification
        showNotification(`Theme changed to ${themes[currentThemeIndex].name}`);
    });

    // Theme dot click to select specific theme
    themeDots.forEach(function(dot, index) {
        dot.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent theme button click
            currentThemeIndex = index;
            applyTheme(currentThemeIndex);
            localStorage.setItem('currentTheme', currentThemeIndex);
            
            // Show notification
            showNotification(`Theme changed to ${themes[currentThemeIndex].name}`);
        });
    });

    function applyTheme(index) {
        const theme = themes[index];
        
        // Update CSS variables
        rootElement.style.setProperty('--pri', theme.pri);
        rootElement.style.setProperty('--sec', theme.sec);
        rootElement.style.setProperty('--tri1', theme.tri1);
        rootElement.style.setProperty('--tri2', theme.tri2);
        rootElement.style.setProperty('--red', theme.red);
        rootElement.style.setProperty('--green', theme.green);
        rootElement.style.setProperty('--blue', theme.blue);
        rootElement.style.setProperty('--black', theme.black);
        
        // Update active dot
        themeDots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
}

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--tri2);
        color: var(--pri);
        padding: 15px 20px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        max-width: 300px;
    `;
    
    // Add close button styles
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: var(--pri);
        font-size: 24px;
        cursor: pointer;
        padding: 0;
        margin: 0;
        line-height: 1;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Close button functionality
    closeBtn.addEventListener('click', function() {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 3000);
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    mobileMenu();
    openFeatures();
    todoList();
    dailyPlanner();
    motivationalQuote();
    pomodoroTimer();
    weatherFunctionality();
    changeTheme();
    
    // Add some default styles
    addDefaultStyles();
    
    // Handle window resize
    window.addEventListener('resize', handleResize);
});

// Add default styles
function addDefaultStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .empty-task {
            text-align: center;
            padding: 40px;
            color: var(--pri);
            opacity: 0.7;
            font-size: 18px;
        }
        
        .notification {
            font-family: Arial, sans-serif;
        }
        
        .notification.success {
            border-left: 4px solid var(--green);
        }
        
        .notification.error {
            border-left: 4px solid var(--red);
        }
        
        .notification.info {
            border-left: 4px solid var(--blue);
        }
    `;
    document.head.appendChild(style);
}

// Handle window resize
function handleResize() {
    // Any responsive adjustments can go here
    const nav = document.querySelector('nav');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    if (window.innerWidth > 767 && nav && menuBtn) {
        nav.classList.remove('active');
        menuBtn.innerHTML = '<i class="ri-menu-line"></i>';
    }
}

// Handle back button for mobile
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('back')) {
        document.body.style.overflow = 'auto';
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape key to close modals
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.fullElem[style*="display: block"]');
        if (openModals.length > 0) {
            openModals.forEach(modal => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
    }
    
    // Ctrl/Cmd + T to change theme
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault();
        document.querySelector('.theme').click();
    }
});