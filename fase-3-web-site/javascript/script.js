const toggleBtn = document.getElementById("toggle-dark");

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Guardar preferencia
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("modo", "oscuro");
  } else {
    localStorage.setItem("modo", "claro");
  }
});

// Mantener preferencia al recargar
if (localStorage.getItem("modo") === "oscuro") {
  document.body.classList.add("dark-mode");
}

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

// ===== SLIDER DE FONDO =====
const images = [
  "https://www.colombiatudestino.com/viajes/wp-content/uploads/2018/10/amazonas6-696x464.jpg",
  "https://wwflac.awsassets.panda.org/img/original/jaguar_feroz.jpg",
  "https://content-viajes.nationalgeographic.com.es/medio/2024/05/21/amazonas-colombia_994d0e3e_453168871_240521144529_1200x630.jpg"
];

let index = 0;
const hero = document.querySelector("header");

function changeBackground() {
  index = (index + 1) % images.length;

  hero.style.background = `
    linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)),
    url('${images[index]}') center/cover
  `;
}

// Cambia en 5 segundos
setInterval(changeBackground, 5000);


const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((element) => {
    const rect = element.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
      element.classList.add("visible");
    }
  });
}

// Ejecutar cuando usauario haga scroll
window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const items = entry.target.querySelectorAll(".card");

      items.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add("visible");
        }, index * 200);
      });
    }
  });
});

document.querySelectorAll(".cards").forEach(section => {
  observer.observe(section);
});

//efecto cursor

document.addEventListener("mousemove", (e) => {
  const particle = document.createElement("div");

  particle.style.position = "fixed";
  particle.style.left = e.clientX + "px";
  particle.style.top = e.clientY + "px";
  particle.style.width = "8px";
  particle.style.height = "8px";
  particle.style.borderRadius = "50%";
  particle.style.background = "rgba(34,197,94,0.7)";
  particle.style.pointerEvents = "none";
  particle.style.zIndex = "9999";

  document.body.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 500);
});


//efecto escritura en el texto final

const textos = [
  "Escríbenos y asegura tu estadía en el corazón del Amazonas.",
  "Vive una experiencia única rodeado de naturaleza.",
  "Desconéctate del mundo y conecta con la selva.",
  "Explora el Amazonas como nunca antes.",
  "Aventura, descanso y naturaleza en un solo lugar."
];

let indexTexto = 0;
let indexLetra = 0;
let escribiendo = true;

const elemento = document.getElementById("texto-dinamico");

function escribir() {
  const textoActual = textos[indexTexto];

  if (escribiendo) {
    elemento.textContent = textoActual.substring(0, indexLetra++);
    
    if (indexLetra > textoActual.length) {
      escribiendo = false;
      setTimeout(escribir, 2000); // pausa
      return;
    }
  } else {
    elemento.textContent = textoActual.substring(0, indexLetra--);
    
    if (indexLetra === 0) {
      escribiendo = true;
      indexTexto = (indexTexto + 1) % textos.length;
    }
  }

  setTimeout(escribir, escribiendo ? 50 : 30);
}

// iniciar
escribir();

const btn = document.getElementById("btnIdioma");

btn.addEventListener("click", function(e) {
  e.preventDefault(); // evita que redirija inmediatamente

  Swal.fire({
    title: "Bienvenido",
    text: "Acá podrás elegir en qué idioma navegar en internet.",
    icon: "info",
    confirmButtonText: "Continuar",
    confirmButtonColor: "#22c55e",
    backdrop: true
  }).then((result) => {
    if (result.isConfirmed) {
      window.location.href = "./multilingue-sections.html";
    }
  });
});

