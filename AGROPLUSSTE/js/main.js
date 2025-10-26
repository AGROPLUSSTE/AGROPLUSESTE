// Menu mobile basique : affiche/masque .nav-links
document.addEventListener('DOMContentLoaded', function(){
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');

  // Si tu veux ajouter un bouton hamburger, crée un élément et gère le toggle ici.
  // Exemple simple : ajouter un bouton si l'écran est petit
  function addToggle(){
    if(window.innerWidth <= 900){
      if(!document.getElementById('navToggle')){
        const btn = document.createElement('button');
        btn.id = 'navToggle';
        btn.innerText = '☰';
        btn.style.fontSize = '1.25rem';
        btn.style.border = 'none';
        btn.style.background = 'transparent';
        btn.style.cursor = 'pointer';
        navbar.insertBefore(btn, navbar.children[1]);
        btn.addEventListener('click', ()=> navLinks.classList.toggle('show'));
      }
    } else {
      const b = document.getElementById('navToggle');
      if(b) b.remove();
      navLinks.classList.remove('show');
    }
  }

  addToggle();
  window.addEventListener('resize', addToggle);
});