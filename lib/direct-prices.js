'use strict';
// Only publish direct-channel visitor totals explicitly approved and verified in the Bókun widget.
// Amounts are in EUR cents, inclusive of mandatory booking fees and applicable taxes.
// Operator-approved direct prices, verified in the Bókun booking calendar (2026-12-28).
const APPROVED_DIRECT_PRICES = Object.freeze({
 1333724: Object.freeze({cents:9000,unit:'person',from:false,minimumCents:18000}),
 1333723: Object.freeze({cents:38000,unit:'group',from:false}),
 1333725: Object.freeze({cents:3200,unit:'person',from:false,minimumCents:6400}),
 1396533: Object.freeze({cents:60000,unit:'group',from:false})
});
const labels = {
 en:{person:'per person',group:'per private group',from:'From',minimum:'minimum per booking'},
 pt:{person:'por pessoa',group:'por grupo privado',from:'Desde',minimum:'mínimo por reserva'},
 es:{person:'por persona',group:'por grupo privado',from:'Desde',minimum:'mínimo por reserva'}
};
function directPriceLabel(id,lang,prices=APPROVED_DIRECT_PRICES){
 const price=Object.hasOwn(prices,id)?prices[id]:null;
 const copy=labels[lang];
 if(!copy||!price||!Number.isSafeInteger(price.cents)||price.cents<=0||
    !['person','group'].includes(price.unit)||typeof price.from!=='boolean')return '';
 if(price.minimumCents!==undefined&&(!Number.isSafeInteger(price.minimumCents)||price.minimumCents<price.cents||price.unit!=='person'))return '';
 const amount=cents=>new Intl.NumberFormat(lang==='pt'?'pt-PT':lang,{style:'currency',currency:'EUR',minimumFractionDigits:cents%100?2:0,maximumFractionDigits:2}).format(cents/100);
 return (price.from?copy.from+' ':'')+amount(price.cents)+' '+copy[price.unit]+(price.minimumCents?' · '+amount(price.minimumCents)+' '+copy.minimum:'');
}
module.exports={APPROVED_DIRECT_PRICES,directPriceLabel};

