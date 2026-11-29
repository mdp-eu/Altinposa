'use strict';
document.querySelectorAll('[data-asset]').forEach(img=>{const ready=()=>{if(img.naturalWidth>0)img.classList.add('asset-ready')};img.addEventListener('load',ready);if(img.complete)ready()});
/* Inserire soltanto dati verificati e autorizzati alla pubblicazione. */
const business={phone:'',whatsapp:'',email:'',area:'',legalName:'',vat:''};
const projects=[]; // {src:'foto-01.webp',alt:'Descrizione della foto',title:'Titolo del progetto'}
const links=document.querySelector('#contact-links');
function addLink(label,href){const a=document.createElement('a');a.textContent=label;a.href=href;links.append(a)}
if(business.phone)addLink('Telefono: '+business.phone,'tel:'+business.phone.replace(/[^+0-9]/g,''));
if(business.whatsapp)addLink('Scrivici su WhatsApp','https://wa.me/'+business.whatsapp.replace(/[^0-9]/g,''));
if(business.email)addLink(business.email,'mailto:'+business.email);
if(links.children.length||business.area)document.querySelector('#contact-status').textContent=business.area||'Contattaci per informazioni.';
const details=[business.legalName,business.vat?'P. IVA '+business.vat:''].filter(Boolean);
if(details.length)document.querySelector('#business-details').textContent=details.join(' · ');
if(projects.length){const gallery=document.querySelector('#gallery');gallery.replaceChildren();projects.forEach(p=>{const fig=document.createElement('figure'),img=document.createElement('img'),cap=document.createElement('figcaption');img.src=p.src;img.alt=p.alt;img.loading='lazy';cap.textContent=p.title;fig.append(img,cap);gallery.append(fig)})}
