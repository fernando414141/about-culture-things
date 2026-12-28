'use strict';
// Only publish direct-channel visitor totals explicitly approved and verified in the Bókun widget.
// Amounts are in EUR cents, inclusive of mandatory booking fees and applicable taxes.
// Keep empty until the operator approves and the relevant live quote is verified.
const APPROVED_DIRECT_PRICES = Object.freeze({});
const labels = {
 en:{person:'per person',group:'per private group',from:'From'},
 pt:{person:'por pessoa',group:'por grupo privado',from:'Desde'},
 es:{person:'por persona',group:'por grupo privado',from:'Desde'}
};
function directPriceLabel(id,lang,prices=APPROVED_DIRECT_PRICES){
 const price=Object.hasOwn(prices,id)?prices[id]:null;
 const copy=labels[lang];
 if(!copy||!price||!Number.isSafeInteger(price.cents)||price.cents<=0||
    !['person','group'].includes(price.unit)||typeof price.from!=='boolean')return '';
 const amount=new Intl.NumberFormat(lang,{style:'currency',currency:'EUR',minimumFractionDigits:price.cents%100?2:0,maximumFractionDigits:2}).format(price.cents/100);
 return (price.from?copy.from+' ':'')+amount+' '+copy[price.unit];
}
module.exports={APPROVED_DIRECT_PRICES,directPriceLabel};
