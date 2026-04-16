const body = document.body;
const gate = document.getElementById("exampleGate");
const siteHeader = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const revealItems = document.querySelectorAll(".reveal");
const faqItems = document.querySelectorAll(".faq-item");
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const testimonialCard = document.getElementById("testimonialCard");
const prevTestimonial = document.getElementById("prevTestimonial");
const nextTestimonial = document.getElementById("nextTestimonial");

const testimonials = [
  {
    quote: "Meu perfil ficou muito mais profissional e organizado. Agora as pessoas entendem o que eu faço antes mesmo de chamar no direct.",
    name: "Marina Costa",
    niche: "Nutricionista clínica"
  },
  {
    quote: "Finalmente comecei a postar com estratégia e propósito. O calendário tirou o peso de pensar em conteúdo todos os dias.",
    name: "Rafaela Mendes",
    niche: "Loja de roupas"
  },
  {
    quote: "O conteúdo começou a transmitir mais autoridade e meu público percebeu isso. A comunicação ficou mais clara e segura.",
    name: "Dra. Camila Rocha",
    niche: "Clínica de estética"
  },
  {
    quote: "Antes eu só postava. Agora eu tenho direção, frequência e uma identidade que combina com a experiência da minha marca.",
    name: "Bruno Almeida",
    niche: "Cafeteria"
  }
];

let testimonialIndex = 0;

function closeGate() {
  gate.classList.add("hidden");
  body.classList.remove("locked");
}

window.setTimeout(closeGate, 1600);

gate.addEventListener("click", closeGate);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !gate.classList.contains("hidden")) {
    closeGate();
  }
});

function updateHeader() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 18);
}

window.addEventListener("scroll", updateHeader);
updateHeader();

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => revealObserver.observe(item));

faqItems.forEach((item, index) => {
  const button = item.querySelector("button");

  if (index === 0) {
    item.classList.add("active");
  }

  button.addEventListener("click", () => {
    const shouldOpen = !item.classList.contains("active");
    faqItems.forEach((faq) => faq.classList.remove("active"));
    item.classList.toggle("active", shouldOpen);
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    portfolioItems.forEach((item) => {
      const shouldShow = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("hidden", !shouldShow);
    });
  });
});

function renderTestimonial() {
  const item = testimonials[testimonialIndex];
  testimonialCard.innerHTML = `
    <p>"${item.quote}"</p>
    <footer>
      <strong>${item.name}</strong>
      <span>${item.niche}</span>
    </footer>
  `;
}

function moveTestimonial(direction) {
  testimonialIndex = (testimonialIndex + direction + testimonials.length) % testimonials.length;
  renderTestimonial();
}

prevTestimonial.addEventListener("click", () => moveTestimonial(-1));
nextTestimonial.addEventListener("click", () => moveTestimonial(1));
renderTestimonial();

setInterval(() => {
  moveTestimonial(1);
}, 7000);
