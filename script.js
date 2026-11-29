'use strict';
document.querySelectorAll('[data-asset]').forEach(img=>{const ready=()=>{if(img.naturalWidth>0)img.classList.add('asset-ready')};img.addEventListener('load',ready);if(img.dataset.src){img.src=img.dataset.src}if(img.complete)ready()});
/* Inserire soltanto dati verificati e autorizzati alla pubblicazione. */
const business={phone:'+39 331 859 7181',whatsapp:'393318597181',email:'',area:'Con sede a Savignano sul Rubicone (FC), operiamo nelle province di Forlì-Cesena, Rimini e Ravenna.',location:'Savignano sul Rubicone (FC)',legalName:'',vat:''};
const projects=[]; // {src:'foto-01.webp',alt:'Descrizione della foto',title:'Titolo del progetto'}
const links=document.querySelector('#contact-links');
function addLink(label,href){const a=document.createElement('a');a.textContent=label;a.href=href;links.append(a)}
if(business.phone&&!links.querySelector('a[href^="tel:"]'))addLink('Telefono: '+business.phone,'tel:'+business.phone.replace(/[^+0-9]/g,''));
if(business.whatsapp&&!links.querySelector('a[href^="https://wa.me/"]'))addLink('Scrivici su WhatsApp','https://wa.me/'+business.whatsapp.replace(/[^0-9]/g,''));
if(business.email)addLink(business.email,'mailto:'+business.email);
if(links.children.length||business.area)document.querySelector('#contact-status').textContent=business.area||'Contattaci per informazioni.';
const details=[business.legalName,business.location,business.vat?'P. IVA '+business.vat:''].filter(Boolean);
if(details.length)document.querySelector('#business-details').textContent=details.join(' · ');
if(projects.length){document.querySelector('#lavori').hidden=false;document.querySelector('#portfolio-nav').hidden=false;const gallery=document.querySelector('#gallery');gallery.replaceChildren();projects.forEach(p=>{const fig=document.createElement('figure'),img=document.createElement('img'),cap=document.createElement('figcaption');img.src=p.src;img.alt=p.alt;img.loading='lazy';cap.textContent=p.title;fig.append(img,cap);gallery.append(fig)})}

const form=document.querySelector('#quote-form');
if(form){
  form.querySelector('button[type=submit]').disabled=false;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const value=id=>document.getElementById(id).value.trim();
    const lines=['Buongiorno, vorrei richiedere un preventivo ad ALTIN POSA.','Lavorazione: '+value('job'),'Comune: '+value('town')];
    if(value('sqm'))lines.push('Superficie indicativa: '+value('sqm')+' m²');
    if(value('notes'))lines.push('Dettagli: '+value('notes'));
    window.location.assign('https://wa.me/'+business.whatsapp+'?text='+encodeURIComponent(lines.join('\n')));
  });
}
