const stars  = document.querySelectorAll('.star');
const label  = document.getElementById('rating-label');
const labels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
let selected = 0;

stars.forEach(star => {
  const val = Number(star.dataset.star);

  star.addEventListener('mouseenter', () => highlight(val));
  star.addEventListener('mouseleave', () => highlight(selected));
  star.addEventListener('click', () => {
    selected = val;
    label.textContent = labels[val];
    highlight(val);
  });
});

function highlight(upTo) {
  stars.forEach(s => {
    s.classList.toggle('active', Number(s.dataset.star) <= upTo);
  });
}

function submitFeedback(e) {
  e.preventDefault();
  document.getElementById('feedback-form').classList.add('hidden');
  document.getElementById('success-msg').classList.remove('hidden');
}

