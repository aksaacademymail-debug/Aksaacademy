// --- 1. Countdown Timer Logic ---
const countDownDate = new Date("April 18, 2026 21:00:00").getTime();

const x = setInterval(function() {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000);

    if (distance < 0) {
        clearInterval(x);
        document.querySelector(".top-banner").innerHTML = "সেশনটি শুরু হয়ে গেছে!";
    }
}, 1000);

// --- 2. Scroll Logic ---
document.querySelectorAll('.scroll-to-form').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById('booking-form-section').scrollIntoView({ behavior: 'smooth' });
    });
});

// --- 3. Form Logic ---
const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const modal = document.getElementById('successModal');

// আপনার গুগল অ্যাপস স্ক্রিপ্ট এর ওয়েব অ্যাপ URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwH7J_x51ND8-M2ED8xj-Ug3ZFOwmEf1a4bdpIsM4unl66nuYsODWYPf7PFWeAmWzlg6Q/exec'; 

form.addEventListener('submit', e => {
    e.preventDefault();
    submitBtn.innerHTML = 'অপেক্ষা করুন...';
    submitBtn.disabled = true;

    fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body: new FormData(form), mode: 'no-cors' })
    .then(() => {
        modal.style.display = 'flex';
        form.reset();
        submitBtn.innerHTML = '👉 এখনই সিট কনফার্ম করুন';
        submitBtn.disabled = false;
    })
    .catch(() => {
        alert('ত্রুটি হয়েছে, দয়া করে আবার চেষ্টা করুন।');
        submitBtn.disabled = false;
    });
});