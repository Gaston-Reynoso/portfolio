// aplica el tema guardado antes de pintar, para que no parpadee
try {
  if (localStorage.getItem("theme") === "light") {
    document.documentElement.dataset.theme = "light"
  }
} catch {
  // sin acceso a localStorage: queda el tema oscuro
}
