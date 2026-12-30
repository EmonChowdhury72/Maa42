import { pathOf } from "./config/path";
const drawer = document.querySelector<HTMLDialogElement>("#site-menu")!;
const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle")!;
const closeButton = drawer.querySelector<HTMLButtonElement>(".menu-close")!;
const desktop = document.querySelector<HTMLElement>(".masthead .desktop")!;
const main = document.querySelector("main")!;
const logo = document.querySelector<HTMLElement>(".masthead .brand")!;

function closeSection(root: HTMLElement, restore = false) {
  const expanded = root.querySelector<HTMLDetailsElement>("details[open]");
  if (!expanded) return;
  expanded.open = false;
  if (restore) expanded.querySelector("summary")?.focus();
}
function closeMenu(restore = true) {
  if (!drawer.open) return;
  drawer.close();
  toggle.setAttribute("aria-expanded", "false");
  closeSection(drawer);
  if (restore) toggle.focus({ preventScroll: true });
}
toggle.addEventListener("click", () => {
  closeSection(desktop);
  drawer.showModal();
  toggle.setAttribute("aria-expanded", "true");
  drawer.querySelector(".drawer-content")?.scrollTo(0, 0);
  closeButton.focus();
});
closeButton.addEventListener("click", () => closeMenu());
drawer.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeMenu();
});
drawer.addEventListener("click", (event) => {
  if (
    event.target === drawer &&
    event.clientX < drawer.getBoundingClientRect().left
  )
    closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (drawer.open && event.key === "Tab") {
    const controls = Array.from(
      drawer.querySelectorAll<HTMLElement>("a,button,summary"),
    ).filter((el) => el.checkVisibility());
    const first = controls[0],
      last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
  if (!drawer.open && event.key === "Escape") closeSection(desktop, true);
});
document.addEventListener("focusin", (event) => {
  if (
    event.target instanceof Node &&
    !desktop.querySelector("details[open]")?.contains(event.target)
  )
    closeSection(desktop);
});
document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  if (!desktop.contains(event.target)) closeSection(desktop);
  const link = event.target.closest("a");
  if (!link || event.metaKey || event.shiftKey || event.ctrlKey || event.altKey)
    return;
  if (drawer.contains(link)) closeMenu(false);
  if (link.classList.contains("skip-link")) {
    event.preventDefault();
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  if (link.classList.contains("to-top")) {
    event.preventDefault();
    logo.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  if (desktop.contains(link)) closeSection(desktop);
});
function markLocation() {
  const path = pathOf(location.pathname);
  const fragment = location.hash;
  const links = document.querySelectorAll<HTMLAnchorElement>(
    ".groups a, .institution nav a",
  );
  const full = Array.from(links).some(
    (link) => link.getAttribute("href") === path + fragment,
  );
  const current = full ? path + fragment : path;
  links.forEach((link) => {
    if (link.getAttribute("href") === current)
      link.setAttribute("aria-current", fragment && full ? "location" : "page");
    else link.removeAttribute("aria-current");
  });
}
markLocation();
window.addEventListener("hashchange", () => {
  markLocation();
  closeMenu(false);
  closeSection(desktop);
  const target = document.getElementById(location.hash.slice(1));
  if (target) {
    target.focus({ preventScroll: true });
  }
});
window.addEventListener("pagehide", () => {
  closeMenu(false);
  closeSection(desktop);
});
// Read the actual CSS layout so the scripted behavior follows zoom and text resizing.
const syncLayout = () => {
  const compact = toggle.getClientRects().length > 0;
  if (!compact && drawer.open) {
    closeMenu(false);
    logo.focus();
  }
  if (compact && desktop.querySelector("details[open]")) {
    closeSection(desktop);
    toggle.focus();
  }
};
new ResizeObserver(syncLayout).observe(document.querySelector(".masthead")!);
window.addEventListener("resize", syncLayout);
