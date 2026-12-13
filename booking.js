(()=>{
'use strict';
function boot(){
 document.querySelectorAll('.rlt:not([data-ready])').forEach(panel=>{
  const find=s=>panel.querySelector(s), fields=Array.from(panel.querySelectorAll('[data-field]')), f=Object.fromEntries(fields.map(e=>[e.dataset.field,e]));
  const status=find('.rlt-status'), preview=find('.rlt-preview'), review=find('[data-do=review]');
  const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const minDate=()=>{const t=new Date(today()+'T00:00:00Z'); t.setUTCDate(t.getUTCDate()+1);f.day.min=t.toISOString().slice(0,10)};
  const validatePhone=()=>{
   const value=f.phone.value.trim(), digits=value.replace(/\D/g,'');
   const valid=/^\+?[0-9 ()./-]+$/.test(value)&&digits.length>=6&&digits.length<=16&&/[1-9]/.test(digits);
   f.phone.setCustomValidity(valid?'':'Bitte geben Sie Ihre Telefonnummer mit Vorwahl ein.');
  };
  f.phone.addEventListener('input',validatePhone);
  minDate();f.day.addEventListener('focus',minDate);
  const quote=()=>f.intent.value==='angebot',fixed=()=>!quote()&&f.schedule.value==='fixed';
  const params=new URLSearchParams(location.search);
  if(params.get('anliegen')==='angebot') f.intent.value='angebot';
  const service=params.get('leistung');
  if(['maler','boden'].includes(service)) f.service.selectedIndex=service==='maler'?1:2;
  function refresh(){
   [f.type,f.schedule].forEach(e=>e.closest('label').hidden=quote());
   [f.time,f.day].forEach(e=>{e.closest('label').hidden=!fixed();e.required=fixed();e.disabled=!fixed()});
   f.notes.placeholder=f.service.selectedIndex===2?'Alter Boden und gewünschter Belag':f.service.selectedIndex===1?'Anzahl der Räume, Raumhöhe und Zustand der Wände':'Was möchten Sie machen lassen?';
   status.textContent='';
  }
  [f.service,f.intent,f.schedule].forEach(e=>e.addEventListener('change',refresh));refresh();
  function mode(check){
   fields.forEach(e=>e.disabled=check);
   if(!check)refresh();find('.rlt-check').hidden=!check;
   panel.querySelectorAll('[data-do]').forEach(b=>b.hidden=b===review?check:!check);
   status.textContent='';
   (check?find('[data-do=edit]'):f.service).focus();
  }
  function message(){
   const date=f.day.value.split('-').reverse().join('.');
   return ['Hallo Frau Leidenfrost,',quote()?'ich möchte ein Angebot anfragen.':'ich möchte einen Termin anfragen.','Leistung: '+f.service.value,quote()?'':'Terminart: '+f.type.value,quote()?'':fixed()?'Wunschtermin: '+date+' um '+f.time.value+' Uhr':'Zeitlich flexibel',f.area.value?'Fläche: '+f.area.value+' m²':'','Telefonnummer: '+f.phone.value.trim(),'Projektort: '+f.place.value.trim(),f.notes.value.trim(),quote()?'Bitte melden Sie sich für ein Angebot.':fixed()?'Bitte bestätigen Sie mir den Termin oder schlagen Sie eine Alternative vor.':'Bitte schlagen Sie mir einen Termin vor.','Viele Grüße',f.name.value.trim()].filter(Boolean).join('\n');
  }
  panel.addEventListener('click',ev=>{
   const b=ev.target.closest('button[data-do]');if(!b||b.hidden)return;
   const act=b.dataset.do;
   if(act==='edit'){mode(false);return}
   minDate();
   if(act==='review'){
    validatePhone();
    const bad=fields.find(e=>!e.checkValidity());
    if(bad){bad.reportValidity();status.textContent=bad===f.phone?f.phone.validationMessage:bad===f.day?'Bitte wählen Sie ein Datum ab morgen.':'Bitte füllen Sie das markierte Feld aus.';return}
    preview.textContent=message();mode(true);return;
   }
  });
  panel.dataset.ready='1';find('.rlt-content').hidden=false;
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
