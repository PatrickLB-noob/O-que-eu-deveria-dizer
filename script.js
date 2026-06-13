const buttons = document.querySelectorAll('[data-go]');
const screens = document.querySelectorAll('.screen');

function showScreen(id) {
  screens.forEach((screen) => {
    screen.classList.toggle('active', screen.id === id);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    showScreen(button.dataset.go);
  });
});
