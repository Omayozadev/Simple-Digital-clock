document.addEventListener("DOMContentLoaded", function() {
    // DOM Elements
    const hourId = document.querySelector("#hourId");
    const minutesId = document.querySelector("#minutesId");
    const secondsId = document.querySelector("#secondsId");
    const amPmId = document.querySelector("#amPmId");
    const dateId = document.querySelector("#dateId");
    const fullDate = document.querySelector("#fullDate");
    const timezoneOffset = document.querySelector("#timezoneOffset");
    
    // Control Elements
    const themeToggle = document.querySelector("#themeToggle");
    const formatToggle = document.querySelector("#formatToggle");
    const settingsBtn = document.querySelector("#settingsBtn");
    const closeSettings = document.querySelector("#closeSettings");
    const settingsPanel = document.querySelector("#settingsPanel");
    
    // Settings Elements
    const timeFormatSelect = document.querySelector("#timeFormat");
    const colorThemeSelect = document.querySelector("#colorTheme");
    const showSecondsCheckbox = document.querySelector("#showSeconds");
    const pulseEffectCheckbox = document.querySelector("#pulseEffect");
    
    // State
    let is24HourFormat = false;
    let currentTheme = 'default';
    let showSeconds = true;
    let pulseEffect = true;
    
    // Initialize
    function init() {
        updateTimezone();
        updateDate();
        
        // Set initial theme
        document.body.setAttribute('data-theme', 'dark');
        
        // Event Listeners
        themeToggle.addEventListener('click', toggleTheme);
        formatToggle.addEventListener('click', toggleTimeFormat);
        settingsBtn.addEventListener('click', openSettings);
        closeSettings.addEventListener('click', closeSettingsPanel);
        
        // Settings event listeners
        timeFormatSelect.addEventListener('change', updateTimeFormat);
        colorThemeSelect.addEventListener('change', updateColorTheme);
        showSecondsCheckbox.addEventListener('change', toggleSeconds);
        pulseEffectCheckbox.addEventListener('change', togglePulseEffect);
        
        // Close settings when clicking outside
        document.addEventListener('click', (e) => {
            if (!settingsPanel.contains(e.target) && !settingsBtn.contains(e.target)) {
                closeSettingsPanel();
            }
        });
        
        // Start clock
        updateClock();
        setInterval(updateClock, 1000);
    }
    
    // Update clock
    function updateClock() {
        let current_date = new Date();
        let current_hour = current_date.getHours();
        let current_minutes = current_date.getMinutes();
        let current_seconds = current_date.getSeconds();
        
        let amPm = "AM";
        let displayHour = current_hour;
        
        // Format for 12-hour display
        if (!is24HourFormat) {
            if (current_hour >= 12) {
                amPm = "PM";
            }
            if (current_hour > 12) {
                displayHour = current_hour - 12;
            }
            if (current_hour === 0) {
                displayHour = 12;
            }
        } else {
            amPm = "";
        }
        
        // Format numbers with leading zeros
        displayHour = String(displayHour).padStart(2, '0');
        current_minutes = String(current_minutes).padStart(2, '0');
        current_seconds = String(current_seconds).padStart(2, '0');
        
        // Update DOM
        hourId.textContent = displayHour;
        minutesId.textContent = current_minutes;
        secondsId.textContent = showSeconds ? current_seconds : '';
        
        // Hide/show colon for seconds
        const colonElements = document.querySelectorAll('.colon');
        if (showSeconds) {
            colonElements[1].style.display = 'block';
        } else {
            colonElements[1].style.display = 'none';
        }
        
        // Update AM/PM
        amPmId.textContent = amPm;
        
        // Pulse effect
        if (pulseEffect) {
            secondsId.classList.add('pulse');
        } else {
            secondsId.classList.remove('pulse');
        }
        
        // Update date every minute
        if (current_seconds === '00') {
            updateDate();
        }
    }
    
    // Update date display
    function updateDate() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateString = now.toLocaleDateString('en-US', options);
        
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: !is24HourFormat
        }).replace(/AM|PM/, '');
        
        dateId.textContent = dateString;
        fullDate.textContent = `${dateString} • ${timeString}`;
    }
    
    // Update timezone
    function updateTimezone() {
        const offset = new Date().getTimezoneOffset();
        const timezone = (offset / -60);
        timezoneOffset.textContent = `UTC${timezone >= 0 ? '+' : ''}${timezone}`;
    }
    
    // Toggle theme
    function toggleTheme() {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', newTheme);
        
        // Update button icon
        const icon = themeToggle.querySelector('i');
        icon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
        themeToggle.querySelector('span').textContent = newTheme === 'dark' ? 'Dark' : 'Light';
    }
    
    // Toggle time format
    function toggleTimeFormat() {
        is24HourFormat = !is24HourFormat;
        timeFormatSelect.value = is24HourFormat ? '24' : '12';
        formatToggle.querySelector('span').textContent = is24HourFormat ? '12H Format' : '24H Format';
        updateClock();
        updateDate();
    }
    
    // Open settings
    function openSettings() {
        settingsPanel.classList.add('active');
    }
    
    // Close settings
    function closeSettingsPanel() {
        settingsPanel.classList.remove('active');
    }
    
    // Update time format from settings
    function updateTimeFormat() {
        is24HourFormat = timeFormatSelect.value === '24';
        formatToggle.querySelector('span').textContent = is24HourFormat ? '12H Format' : '24H Format';
        updateClock();
        updateDate();
    }
    
    // Update color theme from settings
    function updateColorTheme() {
        const theme = colorThemeSelect.value;
        document.documentElement.style.setProperty('--primary-color', getThemeColor(theme).primary);
        document.documentElement.style.setProperty('--secondary-color', getThemeColor(theme).secondary);
        document.documentElement.style.setProperty('--accent-color', getThemeColor(theme).accent);
        currentTheme = theme;
    }
    
    // Get color values for theme
    function getThemeColor(theme) {
        const themes = {
            default: { primary: '#00f3ff', secondary: '#7b61ff', accent: '#ff2e63' },
            purple: { primary: '#b362ff', secondary: '#ff61f7', accent: '#61ffb3' },
            green: { primary: '#00ff9d', secondary: '#61ff7b', accent: '#ffb361' },
            red: { primary: '#ff2e63', secondary: '#ff6161', accent: '#61b3ff' }
        };
        return themes[theme] || themes.default;
    }
    
    // Toggle seconds display
    function toggleSeconds() {
        showSeconds = showSecondsCheckbox.checked;
        updateClock();
    }
    
    // Toggle pulse effect
    function togglePulseEffect() {
        pulseEffect = pulseEffectCheckbox.checked;
        updateClock();
    }
    
    // Initialize the app
    init();
});