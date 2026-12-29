const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#navigation");
const mobile = window.matchMedia("(max-width: 760px)");

if (menuButton && navigation) {
  function setMenu(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "Fermer" : "Menu";
    navigation.hidden = mobile.matches && !open;
  }

  function updateLayout() {
    menuButton.hidden = !mobile.matches;
    setMenu(false);
  }

  menuButton.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!mobile.matches || !link) return;

    setMenu(false);
    const section = document.getElementById(link.hash.slice(1));
    if (section) {
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" &&
        menuButton.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuButton.focus();
    }
  });

  mobile.addEventListener("change", updateLayout);
  updateLayout();
}
