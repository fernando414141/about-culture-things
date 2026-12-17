'use strict';
const contact=document.querySelector('.act-whatsapp');
const messages={en:['WhatsApp Rita','Hello Rita! I would like information about your tours.'],pt:['Contactar a Rita pelo WhatsApp','Olá Rita! Gostaria de saber mais sobre os seus passeios.'],es:['Contactar con Rita por WhatsApp','¡Hola Rita! Me gustaría recibir información sobre los tours.']};
function localizeContact(){const l=document.documentElement.lang.slice(0,2);const [label,body]=messages[l]||messages.en;contact.setAttribute('aria-label',label);contact.href='https://wa.me/351968510019?text='+encodeURIComponent(body);}
if(contact){localizeContact();new MutationObserver(localizeContact).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
