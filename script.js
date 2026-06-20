document.querySelectorAll('.poll button').forEach((button) => {
  button.addEventListener('click', () => {
    const poll = button.closest('.poll');
    poll.querySelectorAll('button').forEach((item) => {
      item.disabled = true;
      item.style.background = item === button ? '#ea011c' : '#fff';
      item.style.color = item === button ? '#fff' : '#000';
    });
    const output = poll.querySelector('output');
    output.textContent = 'Спасибо за ответ';
    output.style.display = 'block';
  });
});
