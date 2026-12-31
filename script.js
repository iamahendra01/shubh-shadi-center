// Put the client's WhatsApp number here with 91, for example "919876543210"
const WHATSAPP = "917456046094";
const $ = s => document.querySelector(s);
$('#m').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
const io = new IntersectionObserver(l => l.forEach(e => e.isIntersecting && e.target.classList.add('in')), {threshold: .1});
document.querySelectorAll('.r').forEach(el => io.observe(el));
setInterval(() => { if (document.hidden) return; const p = document.createElement('i'); p.className = 'petal'; p.style.left = Math.random()*100+'vw'; p.style.animationDuration = 5+Math.random()*5+'s'; document.body.append(p); setTimeout(() => p.remove(), 10000); }, 900);
const q = new URLSearchParams(location.search);
if (location.pathname.includes('profiles')) {
  ['g','a','c'].forEach(k => $(`[name=${k}]`).value = q.get(k) || '');
  const [lo, hi] = (q.get('a') || '0-99').split('-').map(Number);
  let n = 0;
  document.querySelectorAll('.card').forEach(c => { const d = c.dataset;
    const ok = (!q.get('g') || d.g === q.get('g')) && (!q.get('c') || d.c === q.get('c')) && +d.a >= lo && +d.a <= hi;
    c.hidden = !ok; n += ok; });
  $('#none').hidden = n > 0;
}
const f = $('#f');
if (f) {
  if (q.get('profile')) f.Message.value = 'I would like to talk about ' + q.get('profile') + '’s profile.';
  f.onsubmit = e => { e.preventDefault();
    if (f.Gender.value === 'Groom' && +f.Age.value < 21) return $('#msg').textContent = 'A groom must be at least 21 years old.';
    if (!WHATSAPP) return $('#msg').textContent = 'The WhatsApp number is not set yet. Please contact the office.';
    const text = [...new FormData(f)].map(([k, v]) => k + ': ' + v).join('\n');
    location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`; };
}

$('#y').textContent = new Date().getFullYear();

// Shortlist (saved on this device) and quick profile view
let saved = []; try { saved = JSON.parse(localStorage.getItem('short')) || []; } catch {}
document.querySelectorAll('.card').forEach(c => {
  const name = c.querySelector('h3').textContent, b = document.createElement('button');
  b.className = 'heart'; b.textContent = '♥'; b.setAttribute('aria-label', 'Shortlist ' + name);
  b.classList.toggle('on', saved.includes(name));
  b.onclick = () => { saved = saved.includes(name) ? saved.filter(x => x !== name) : [...saved, name]; b.classList.toggle('on'); try { localStorage.setItem('short', JSON.stringify(saved)); } catch {} };
  c.append(b);
  c.querySelector('.ph').onclick = () => { const d = $('#dl');
    d.innerHTML = `<button class="btn">Close</button>${c.querySelector('.ph').innerHTML}<h3>${name}</h3><p>${c.dataset.a} years, ${c.dataset.c}</p><a class="btn" href="contact.html?profile=${name}">Send interest</a>`;
    d.querySelector('button').onclick = () => d.close(); d.showModal(); };
});
const only = $('#only');
if (only) only.onclick = () => { const on = only.getAttribute('aria-pressed') !== 'true'; only.setAttribute('aria-pressed', on);
  only.textContent = on ? 'Show all profiles' : '♥ Show shortlisted';
  if (!on) return location.reload();
  document.querySelectorAll('.card').forEach(c => { if (!saved.includes(c.querySelector('h3').textContent)) c.hidden = true; }); };
if (f) f.oninput = () => { const x = [...f.querySelectorAll('[name]')]; const p = Math.round(x.filter(e => e.value).length / x.length * 100); $('#bar').value = p; $('#pc').textContent = `Biodata ${p}% complete`; };
