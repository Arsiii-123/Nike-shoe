const menuIcon = document.getElementById("menu-icon");
const navMenu = document.getElementById("nav-menu");

menuIcon.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

const buyBtn = document.querySelector(".btn");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closeBtn");

// Open popup
buyBtn.addEventListener("click", (e) => {
  e.preventDefault();
  popup.style.display = "flex";
});

// Close popup
closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// Close when click outside box
window.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});

// ===== SOCIAL BUTTONS =====
document.querySelector('.nk-fb').addEventListener('click', (e) => { e.preventDefault(); nikeToast('📘 Opening Facebook...'); });
document.querySelector('.nk-ig').addEventListener('click', (e) => { e.preventDefault(); nikeToast('📸 Opening Instagram...'); });
document.querySelector('.nk-tw').addEventListener('click', (e) => { e.preventDefault(); nikeToast('🐦 Opening Twitter...'); });
document.querySelector('.nk-yt').addEventListener('click', (e) => { e.preventDefault(); nikeToast('▶️ Opening YouTube...'); });

// ===== NEWSLETTER SUBSCRIBE =====
document.getElementById('nikeSubscribe').addEventListener('click', () => {
  const email = document.getElementById('nikeEmail').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    nikeToast('❌ Please enter your email!');
    return;
  }
  if (!emailRegex.test(email)) {
    nikeToast('❌ Please enter a valid email!');
    return;
  }

  document.getElementById('nikeEmail').value = '';
  nikeToast('✅ Subscribed! Welcome to Nike family!');
});

// ===== COMING SOON LINKS =====
document.querySelectorAll('.nike-footer-col ul li a[href="#"], .nike-bottom-links a[href="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    nikeToast('🚧 Coming Soon!');
  });
});

// ===== BACK TO TOP =====
document.getElementById('nikeBackTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== TOAST FUNCTION =====
function nikeToast(msg) {
  const t = document.getElementById('nikeToast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}