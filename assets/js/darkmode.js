const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');

// Set the toggle and its icon to match a theme
function applyTheme(theme) {
    if (toggleSwitch) toggleSwitch.checked = theme === 'dark';
    const img = document.getElementById("darkmodeImage");
    if (img) img.src = theme === 'dark' ? "/assets/images/moon.svg" : "/assets/images/sun.svg";
}

// Theme switch logic
function switchTheme(e) {
    const theme = e.target.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    applyTheme(theme);
}

// Initial theme setup (data-theme is already set by inline script in <head>)
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    applyTheme(savedTheme);
} else {
    const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
    applyTheme(darkQuery.matches ? 'dark' : 'light');

    // Listen for changes in system preference
    darkQuery.addEventListener('change', event => {
        const newColorScheme = event.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newColorScheme);
        applyTheme(newColorScheme);
    });
}

// Add event listener to the toggle switch
if (toggleSwitch) {
    toggleSwitch.addEventListener('change', switchTheme, false);
}
