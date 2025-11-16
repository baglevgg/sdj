document.querySelectorAll('.faq-item h4').forEach(faq => {
  faq.addEventListener('click', () => {
    const p = faq.nextElementSibling;
    p.style.display = (p.style.display === 'block') ? 'none' : 'block';
  });
});
