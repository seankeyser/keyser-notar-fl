function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

function handleSubmit() {
  const fname = document.getElementById('fname').value.trim();
  const email = document.getElementById('email').value.trim();
  if (!fname || !email) {
    alert('Please fill in your name and email address.');
    return;
  }
  document.getElementById('formSuccess').style.display = 'block';
  document.querySelector('.btn-submit').disabled = true;
  document.querySelector('.btn-submit').style.opacity = '0.5';
}
