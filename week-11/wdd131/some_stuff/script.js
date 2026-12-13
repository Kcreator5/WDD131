const menuButton = document.querySelector('.menu-button');
const mainNav = document.querySelector('.main-nav');

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.textContent = isOpen ? 'Close' : 'Menu';
  });
}

document.querySelectorAll('.filter-button').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach((item) => item.classList.toggle('active', item === button));
    document.querySelectorAll('.demo-card').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const status = document.querySelector('#player-status');
document.querySelectorAll('.play-button').forEach((button) => {
  button.addEventListener('click', () => {
    const wasPlaying = button.classList.contains('playing');
    document.querySelectorAll('.play-button').forEach((item) => {
      item.classList.remove('playing');
      item.setAttribute('aria-pressed', 'false');
      item.textContent = 'Play sample';
    });
    if (!wasPlaying) {
      button.classList.add('playing');
      button.setAttribute('aria-pressed', 'true');
      button.textContent = 'Pause sample';
      if (status) status.textContent = `Preview selected: ${button.dataset.title}. Add your audio file when it is ready.`;
    } else if (status) status.textContent = 'Preview paused.';
  });
});

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = document.querySelector('#form-message');
    const requiredFields = [...form.querySelectorAll('[required]')];
    const firstInvalid = requiredFields.find((field) => !field.value.trim() || !field.checkValidity());
    if (firstInvalid) {
      message.textContent = 'Please complete your name, a valid email address, and your message.';
      message.className = 'form-message error';
      firstInvalid.focus();
      return;
    }
    message.textContent = 'Thanks! Your message has been received.';
    message.className = 'form-message success';
    form.reset();
  });
}

document.querySelectorAll('#year').forEach((year) => { year.textContent = new Date().getFullYear(); });
