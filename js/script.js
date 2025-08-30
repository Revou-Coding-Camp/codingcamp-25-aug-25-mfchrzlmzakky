const byId = (id) => document.getElementById(id);
const show = (el, flag) => (el.style.display = flag ? "block" : "none");
const escapeHtml = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");

(function initMobileMenu() {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
})();

(function initActiveNav() {
  const sections = [...document.querySelectorAll("section")];
  const links = [...document.querySelectorAll(".nav-links a")];

  const setActive = (id) => {
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
  };

  const ioNav = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((s) => ioNav.observe(s));
})();

(function initRevealOnScroll() {
  const revealEls = document.querySelectorAll(".reveal");
  const ioReveal = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("appear");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => ioReveal.observe(el));
})();

(function initGreeting() {
  const welcome = byId("welcome-text");
  const nameInput = byId("nameInput");
  byId("setNameBtn").addEventListener("click", (e) => {
    e.preventDefault();
    const name = (nameInput.value || "").trim();
    welcome.textContent = name ? `Hi, ${name} — Welcome To Website` : "Hi, Guest — Welcome To Website";
  });
})();

(function initClock() {
  function updateTime() {
    const now = new Date();
    const str = now.toString().replace(/\s*\(.*\)$/, "");
    byId("currentTime").textContent = str;
  }
  updateTime();
  setInterval(updateTime, 1000);
})();

(function initForm() {
  const form = byId("contactForm");
  const err = byId("formError");
  const ok = byId("formSuccess");
  const result = byId("resultBox");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      name: byId("fName").value.trim(),
      dob: byId("fDob").value,
      gender: document.querySelector('input[name="fGender"]:checked')?.value || "",
      msg: byId("fMsg").value.trim(),
    };

    const errors = [];
    if (!data.name) errors.push("Name is required.");
    if (!data.dob) errors.push("Birth date is required.");
    if (!data.gender) errors.push("Gender must be selected.");
    if (!data.msg) errors.push("Message cannot be empty.");

    if (errors.length) {
      show(ok, false);
      err.textContent = errors.join(" ");
      show(err, true);
      return;
    }

    show(err, false);
    show(ok, true);
    result.innerHTML = `
      <div><strong>Name:</strong> ${escapeHtml(data.name)}</div>
      <div><strong>Birth Date:</strong> ${escapeHtml(data.dob)}</div>
      <div><strong>Gender:</strong> ${escapeHtml(data.gender)}</div>
      <div><strong>Message:</strong> ${escapeHtml(data.msg)}</div>
    `;

    form.reset();
  });
})();
