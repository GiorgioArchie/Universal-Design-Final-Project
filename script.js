// Tiny progressive enhancement: keep the year current and make external-link
// behavior explicit without making navigation depend on JavaScript.
document.querySelectorAll('.footer-meta').forEach((item) => {
  item.textContent = `A student-made field guide · ${new Date().getFullYear()}`;
});
