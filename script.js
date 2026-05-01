function updateTimer(targetDate, elementIds) {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        return; // Timer finished
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    if (document.getElementById(elementIds.days)) {
        document.getElementById(elementIds.days).textContent = days.toString().padStart(2, '0');
        document.getElementById(elementIds.hours).textContent = hours.toString().padStart(2, '0');
        document.getElementById(elementIds.minutes).textContent = minutes.toString().padStart(2, '0');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Graduation Date: May 15, 2027
    const gradDate = new Date("May 15, 2027 00:00:00").getTime();
    
    // Hunting Season (Ohio Archery): September 26, 2026
    const huntDate = new Date("September 26, 2026 00:00:00").getTime();

    // Update timers every minute
    setInterval(() => {
        updateTimer(gradDate, { days: 'days', hours: 'hours', minutes: 'minutes' });
        updateTimer(huntDate, { days: 'h-days', hours: 'h-hours', minutes: 'h-minutes' });
    }, 1000);

    // Initial call
    updateTimer(gradDate, { days: 'days', hours: 'hours', minutes: 'minutes' });
    updateTimer(huntDate, { days: 'h-days', hours: 'h-hours', minutes: 'h-minutes' });

    // Handle the contact form submission
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Hide the form
            contactForm.style.display = 'none';
            // Show the success message
            successMessage.style.display = 'block';
        });
    }
});
