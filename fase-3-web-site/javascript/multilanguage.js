// ================== TEXTOS (PRIMERO) ==================
const texts = {
  es: {
    titulo: "Bienvenido a Nuestro Portal",
    desc: "Esta plataforma te permite seleccionar el idioma en el que deseas navegar.",
    bilingue: "Esta página es bilingüe. Elige tu idioma:",
    logo: "🌐 Turismo en el Amazonas",
    exit: "🚪 Salir"
  },
  en: {
    titulo: "Welcome to Our Portal",
    desc: "This platform allows you to choose the language you want to browse in.",
    bilingue: "This page is bilingual. Choose your language:",
    logo: "🌐 Amazon Tourism",
    exit: "🚪 Exit"
  }
};

// ================== FUNCIÓN ==================
function setLanguage(lang) {
  const idioma = texts[lang] || texts["es"];

  document.getElementById("titulo").innerText = idioma.titulo;
  document.getElementById("desc").innerText = idioma.desc;
  document.getElementById("bilingue").innerText = idioma.bilingue;
  document.getElementById("logo").innerText = idioma.logo;
  document.getElementById("exit").innerText = idioma.exit;

  localStorage.setItem("idioma", lang);
}

// ================== EVENTOS ==================
document.addEventListener("DOMContentLoaded", () => {

  const btnEn = document.getElementById("btn-en");
  const btnEs = document.getElementById("btn-es");

  if (btnEn) {
    btnEn.addEventListener("click", () => setLanguage("en"));
    console.log("clic")
  }

  if (btnEs) {
    btnEs.addEventListener("click", () => setLanguage("es"));
  }

  // idioma guardado
  const idiomaGuardado = localStorage.getItem("idioma") || "es";
  setLanguage(idiomaGuardado);
});