function toggleMenu() {
  const nav = document.getElementById("nav-menu");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

function scrollToAbout() {
  document.getElementById("about").scrollIntoView({
    behavior: "smooth"
  });
}
