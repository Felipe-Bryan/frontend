export function handleActivePage(pageId: string) {
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach((link) => {
    if (link.id === pageId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}
