// Smooth reveal on scroll
const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Contact helpers
function mailtoCompose(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = encodeURIComponent(document.getElementById('msg').value.trim());
    const subject = encodeURIComponent(`Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${decodeURIComponent(msg)}`);
    window.location.href = `mailto:taroitalo@protonmail.com?subject=${subject}&body=${body}`;
}

// Optional: copy-to-clipboard for email (not shown in UI, but easy to wire)
function copyEmail() {
    navigator.clipboard.writeText('taroitalo@protonmail.com');
    alert('Email copied to clipboard');
}
