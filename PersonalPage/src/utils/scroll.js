// Smooth-scrolls to a home-page section. The router uses hash mode, so
// in-page "#id" links would be read as routes: use this instead.
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el === null) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}
