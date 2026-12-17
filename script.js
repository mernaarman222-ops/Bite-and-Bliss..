const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const reservationForm = document.getElementById('reservationForm');
reservationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('guestName').value.trim();
  document.getElementById('formMessage').textContent =
    `Thanks, ${name}! Your reservation request is ready. Please call us to confirm your booking.`;
  reservationForm.reset();
});

// Prevent selecting a date in the past.
const dateInput = document.getElementById('bookingDate');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split('T')[0];
dateInput.min = localToday;
