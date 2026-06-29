const CA = 'C9546c2s3cqqgys9MbMgq6D58bACKBpjoW4AwQaWpump';

const copyBtn = document.getElementById('copy-ca');
const toast = document.getElementById('toast');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(CA);
    showToast('Contract address copied!');
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = CA;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast('Contract address copied!');
  }
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.token-fill').forEach(bar => {
          bar.style.width = bar.style.width;
        });
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll('.bullnomics').forEach(el => observer.observe(el));

window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav');
  nav.style.background = window.scrollY > 50
    ? 'rgba(5, 5, 5, 0.95)'
    : 'rgba(5, 5, 5, 0.85)';
});
