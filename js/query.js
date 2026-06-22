// Highlight radio-option rows when selected
document.querySelectorAll('.radio-options').forEach(group => {
  const options = group.querySelectorAll('.radio-option');
  options.forEach(option => {
    option.addEventListener('click', () => {
      const radio = option.querySelector('input[type="radio"]');
      radio.checked = true;
      // Clear siblings
      options.forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
    });
  });
});
