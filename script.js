// list of services
const services = [
    { name: 'Waxing', text: 'Smooth, gentle hair removal for arms, legs and full body.' },
    { name: 'Threading', text: 'Neat brows and facial shaping, quick and precise.' },
    { name: 'Facial', text: 'Cleanup, glow and anti-tan facials for your skin type.' },
    { name: 'Spa', text: 'Relaxing hand, foot and body spa treatments.' },
    { name: 'Full body massage', text: 'A calming massage to release stress and tension.' },
    { name: 'Haircut and styling', text: 'Trims, layers and styles to suit your face.' },
    { name: 'Hair wash and blow dry', text: 'Wash, conditioning and a smooth finish.' },
    { name: 'Hair coloring', text: 'Global color, highlights and root touch-ups.' },
    { name: 'Manicure and pedicure', text: 'Clean, polished hands and feet.' },
    { name: 'Bridal and party makeup', text: 'Complete looks for weddings and events.' }
];

// make a card for each service
const grid = document.querySelector('#services-grid');

for (const service of services) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `<h3>${service.name}</h3><p>${service.text}</p><a href="#contact">Book this</a>`;
    grid.append(card);
}

// mobile menu
const menuBtn = document.querySelector('#menu-btn');
const menu = document.querySelector('#menu');

menuBtn.addEventListener('click', function () {
    menu.classList.toggle('open');
});

// close the menu when a link is clicked
const links = document.querySelectorAll('#menu a');

for (const link of links) {
    link.addEventListener('click', function () {
        menu.classList.remove('open');
    });
}

// faq: click a question to show or hide the answer
const questions = document.querySelectorAll('.faq-q');

for (const question of questions) {
    question.addEventListener('click', function () {
        question.nextElementSibling.classList.toggle('open');
    });
}

// booking form
const sendBtn = document.querySelector('#send-btn');
const nameInput = document.querySelector('#name');
const phoneInput = document.querySelector('#phone');
const message = document.querySelector('#form-msg');

sendBtn.addEventListener('click', function () {
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (name.length < 2) {
        message.textContent = 'Please enter your name.';
    } else if (phone.length !== 10 || !(parseInt(phone) > 999999999)) {
        // a valid number has 10 digits and does not start with 0
        message.textContent = 'Please enter a valid 10-digit phone number.';
    } else {
        message.textContent = 'Thank you, ' + name + '! We will contact you soon to confirm your appointment.';
        nameInput.value = '';
        phoneInput.value = '';
    }
});
