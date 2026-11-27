// Die Überschriften in den Ecken – (Über Uns), (Werke), (Workshops), (Fred), (Doris) –
// öffnen per Klick das Burger-Menü (wie der Button mit dem Logo).
(function () {
  const burger = document.getElementById('ueberBurgerBtn');
  if (!burger) return;
  document.querySelectorAll('.page-nav-label, .panel-nav-label, .kalender-label').forEach(el => {
    el.classList.add('label-menue');
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', 'Menü öffnen');
    const oeffnen = () => burger.click();
    el.addEventListener('click', oeffnen);
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); oeffnen(); }
    });
  });
})();
