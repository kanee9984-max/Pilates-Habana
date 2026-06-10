
const btn=document.querySelector('.menu-toggle');
const menu=document.querySelector('.nav__menu');
btn?.addEventListener('click',()=>menu.classList.toggle('open'));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
e.preventDefault();document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
}));
document.getElementById('contactForm')?.addEventListener('submit',e=>{
e.preventDefault();document.getElementById('msg').textContent='Formulario validado correctamente';
});
