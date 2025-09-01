
// mobile nav
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('navLinks');
if(navToggle){navToggle.addEventListener('click',()=>{nav.classList.toggle('open')})}
// form basic
const contactForm = document.getElementById('contactForm');
if(contactForm){contactForm.addEventListener('submit',(e)=>{e.preventDefault();document.getElementById('formMsg').textContent='Merci, message envoyé!';contactForm.reset();})}
