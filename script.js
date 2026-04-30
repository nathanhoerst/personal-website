document.addEventListener('DOMContentLoaded', () => {
    const hoursInput = document.getElementById('hours');
    const experienceInput = document.getElementById('experience');
    const impactScoreDisplay = document.getElementById('impact-score');
    const impactDescDisplay = document.getElementById('impact-desc');
    const contactForm = document.getElementById('contact-form');

    function calculateImpact() {
        const hours = parseFloat(hoursInput.value) || 0;
        const experience = parseFloat(experienceInput.value) || 0;

        // A simple formula for impact: (hours * 10) + (experience * 50)
        const score = Math.floor((hours * 10) + (experience * 50));
        
        // Update the display
        impactScoreDisplay.textContent = score.toLocaleString();

        // Update the description based on the score
        if (score === 0) {
            impactDescDisplay.textContent = "Start your journey today!";
        } else if (score < 200) {
            impactDescDisplay.textContent = "You're building a solid foundation.";
        } else if (score < 500) {
            impactDescDisplay.textContent = "You're making a noticeable impact!";
        } else {
            impactDescDisplay.textContent = "Expert level! Your contribution is significant.";
        }
    }

    // Listen for changes in the input fields
    hoursInput.addEventListener('input', calculateImpact);
    experienceInput.addEventListener('input', calculateImpact);

    // Initial calculation on load
    calculateImpact();

    // Handle the contact form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thanks for your message! This is a demo site, so no email was actually sent, but the form interaction works.');
        contactForm.reset();
    });
});
