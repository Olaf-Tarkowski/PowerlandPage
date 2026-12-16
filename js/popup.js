/* ================================================================
   KOMUNIKAT NA START (popup)
   Wszystko, co zmieniasz, jest w bloku USTAWIENIA poniżej.
   ----------------------------------------------------------------
   • WYŁĄCZENIE komunikatu:  enabled: false
   • NOWY KOMUNIKAT: wrzuć plik do img/popup/, wpisz jego nazwę w
     image i zmień id (np. 'wielkanoc-2027') - wtedy wyświetli się
     znowu także osobom, które zamknęły poprzedni.
   ================================================================ */
(function(){
var USTAWIENIA={
  enabled:true,                       // true = pokazuj, false = wyłącz
  id:'mikolajki-2026',                // zmień przy nowym komunikacie
  image:'img/popup/Ulotka.jpeg',    // plik z grafiką (img/popup/...)
  alt:'Mikołajki dla grup w Powerlandzie, 89 zł od dziecka, rezerwacje: 604 095 473',
  link:'',                            // adres po kliknięciu w grafikę, np. '#kontakt'; puste = brak
  frequency:'session',                // 'session' raz na wizytę | 'daily' raz dziennie | 'once' tylko raz | 'always' za każdym razem
  delayMs:800,                        // opóźnienie po wejściu (ms)
  startDate:'',                       // pokazuj od dnia, np. '2026-12-01' (puste = od razu)
  endDate:''                          // pokazuj do dnia włącznie, np. '2026-12-24' (puste = bez końca)
};
/* ---------------- poniżej nic nie trzeba zmieniać ---------------- */
var U=USTAWIENIA;if(!U.enabled||!U.image)return;
var today=new Date();today=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
if(U.startDate&&today<U.startDate)return;
if(U.endDate&&today>U.endDate)return;
var key='pl_popup_'+U.id,store=U.frequency==='once'?'localStorage':'sessionStorage';
function get(){try{return window[store].getItem(key)}catch(e){return null}}
function set(v){try{window[store].setItem(key,v)}catch(e){}}
if(U.frequency==='daily'){try{if(localStorage.getItem(key)===today)return}catch(e){}}
else if(U.frequency!=='always'&&get())return;
var last=null,box;
function close(){if(!box)return;box.classList.remove('on');document.body.style.overflow='';document.removeEventListener('keydown',key2);
 setTimeout(function(){box.remove();box=null;if(last&&last.focus)last.focus()},250);
 if(U.frequency==='daily'){try{localStorage.setItem(key,today)}catch(e){}}else if(U.frequency!=='always')set('1')}
function key2(e){if(e.key==='Escape')close()}
function open(){
 last=document.activeElement;
 box=document.createElement('div');box.id='pp';box.style.cssText='position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6);overflow:auto';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Komunikat');
 var img='<img style="display:block;max-width:100%;max-height:calc(100vh - 32px);width:auto;height:auto" src="'+U.image+'" alt="'+U.alt.replace(/"/g,'&quot;')+'">';
 box.innerHTML='<div class="ppc"><button type="button" class="ppx" aria-label="Zamknij komunikat">&times;</button>'+(U.link?'<a href="'+U.link+'">'+img+'</a>':img)+'</div>';
 document.body.appendChild(box);document.body.style.overflow='hidden';
 box.addEventListener('click',function(e){if(e.target===box||e.target.closest('.ppx')||(U.link&&e.target.closest('a')))close()});
 document.addEventListener('keydown',key2);
 requestAnimationFrame(function(){box.classList.add('on');box.querySelector('.ppx').focus()});
}
var splash=false;try{splash=!sessionStorage.getItem('pl_splash')&&!matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
var pre=new Image();pre.src=U.image;
setTimeout(open,U.delayMs+(splash?2400:0));
})();
