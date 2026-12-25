'use strict';
const menu = document.querySelector('.menu');
const nav = document.getElementById('navigation');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.textContent = 'Menu';
}));
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='Menu'; menu.focus();
  }
});
const screens = [
  {src:'images/dashboard.png',alt:'Development dashboard showing risk statistics, machine learning evaluation and workflow history analytics',label:'Development dashboard snapshot'},
  {src:'images/github-actions.png',alt:'GitHub Actions job log showing a controlled HTTP 404 failure',label:'Controlled GitHub Actions HTTP 404 failure'},
  {src:'images/ml-evaluation.png',alt:'Model evaluation metrics from the prepared dataset, alongside workflow history analytics',label:'Machine learning evaluation snapshot'}
];
const galleryImage = document.getElementById('gallery-image');
const caption = document.getElementById('gallery-caption');
const expand = document.getElementById('expand-image');
const tabs = document.querySelectorAll('[data-gallery]');
const dialog = document.getElementById('image-dialog');
const dialogImage = document.getElementById('dialog-image');
let active = 0;
function selectScreen(index) {
  active = index;
  const screen = screens[index];
  galleryImage.src = screen.src; galleryImage.alt = screen.alt;
  caption.textContent = screen.label + ' · Click to enlarge';
  expand.setAttribute('aria-label','Enlarge ' + screen.label);
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===index)));
}
tabs.forEach(tab => tab.addEventListener('click',() => selectScreen(Number(tab.dataset.gallery))));
expand.addEventListener('click', () => {
  const screen = screens[active];
  dialogImage.src = screen.src; dialogImage.alt = screen.alt;
  document.getElementById('dialog-title').textContent = screen.label;
  dialog.showModal();
});
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click',e=>{ if(e.target === dialog) {const r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();}});
dialog.addEventListener('close', ()=>expand.focus());
document.getElementById('year').textContent = new Date().getFullYear();
