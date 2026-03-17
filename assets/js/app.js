/**
 * ZimBus Shared JavaScript
 * Dynamic functionality for a professional user experience.
 */

document.addEventListener('DOMContentLoaded', () => {
    initDatePickers();
    initTheme();
});

/**
 * Automatically set date inputs to tomorrow's date by default.
 */
function initDatePickers() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    if (dateInputs.length > 0) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dateString = tomorrow.toISOString().split('T')[0];
        
        dateInputs.forEach(input => {
            if (!input.value) {
                input.value = dateString;
                input.min = new Date().toISOString().split('T')[0];
            }
        });
    }
}

/**
 * Handle dark mode preference and toggle persistence.
 */
function initTheme() {
    // Check for system preference or stored preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

/**
 * Navigate to a different page.
 * @param {string} url 
 */
function navigate(url) {
    window.location.href = url;
}
