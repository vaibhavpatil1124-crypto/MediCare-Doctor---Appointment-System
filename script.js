// Mobile navigation toggle
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');

menuBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
  menuBtn.textContent = isOpen ? '✕' : '☰';
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  });
});

// Set dynamic copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Doctor search and filter functionality
const searchInput = document.getElementById('doctorSearch');

function filterDoctors() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  document.querySelectorAll('.doctor-card').forEach(card => {
    const match = card.dataset.search.includes(query);
    card.hidden = !match;
    if (match) visibleCount++;
  });

  const oldEmpty = document.querySelector('.empty');
  if (oldEmpty) oldEmpty.remove();

  if (visibleCount === 0) {
    const message = document.createElement('p');
    message.className = 'empty';
    message.textContent = 'No matching doctor found. Try another name or speciality.';
    document.getElementById('doctorGrid').appendChild(message);
  }
}

document.getElementById('searchBtn').addEventListener('click', filterDoctors);
searchInput.addEventListener('input', filterDoctors);

// Auto-select doctor in booking form when clicked from card
document.querySelectorAll('.book-doctor').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('doctor').value = button.dataset.doctor;
    document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
  });
});

// Restrict appointment date picker to today or future dates
const dateInput = document.getElementById('date');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .split('T')[0];
dateInput.min = localToday;

// Client-side appointment form validation and submission feedback
document.getElementById('appointmentForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.getElementById('formMessage');

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const name = document.getElementById('patientName').value.trim();
  const doctor = document.getElementById('doctor').value;
  const date = document.getElementById('date').value;

  message.style.display = 'block';
  message.textContent = `Thank you, ${name}. Your form details passed browser validation for ${doctor} on ${date}. This is only a demo message; no appointment has been sent, saved or confirmed.`;
  
  form.reset();
  dateInput.min = localToday;
});