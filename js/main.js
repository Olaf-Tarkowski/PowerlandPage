/* Powerland Biłgoraj – skrypty strony (godziny, zakładki, warsztaty, wydarzenia, formularz, animacje) */
var H1={1:[12,20],2:[12,20],3:[12,20],4:[12,20],5:[12,20],6:[9,20],0:[11,20]};
var H2={1:[11,18],2:[11,18],3:[11,18],4:[11,18],5:[11,18],6:[11,18],0:[11,18]};
var names=[["Poniedziałek",1],["Wtorek",2],["Środa",3],["Czwartek",4],["Piątek",5],["Sobota",6],["Niedziela",0]];
var now=new Date(),d=now.getDay(),hr=now.getHours()+now.getMinutes()/60;
function render(id,H){document.getElementById(id).innerHTML=names.map(function(n){var h=H[n[1]];return '<div class="row'+(n[1]===d?' today':'')+'"><span>'+n[0]+'</span><span>'+h[0]+':00 – '+h[1]+':00</span></div>'}).join('')}
render('h1',H1);render('h2',H2);
var t=H1[d],open=hr>=t[0]&&hr<t[1];
document.getElementById('dot').className='dot'+(open?' on':'');
document.getElementById('state').textContent=open?'Sala zabaw otwarta, do '+t[1]+':00':(hr<t[0]?'Sala zabaw otwieramy dziś o '+t[0]+':00':'Sala zabaw zamknięta, zapraszamy jutro');
var P=[["Tu zaczyna się","zabawa"],["Tu dzieciaki szaleją","z radości"],["Tu energia","nie ma końca"],["Każdy dzień to","wielka przygoda"],["Tu śmiech słychać","wszędzie"],["Skacz, baw się,","wyszalej się"],["Tu wakacje trwają","cały rok"],["Jeden dzień,","dziesiątki przygód"],["Rodzice odpoczywają,","dzieci szaleją"]];
var pi=Math.floor(Math.random()*P.length),h=document.getElementById('rot');document.getElementById('l1').textContent=P[pi][0];document.getElementById('l2').textContent=P[pi][1];
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){setInterval(function(){h.classList.add('out');setTimeout(function(){pi=(pi+1)%P.length;document.getElementById('l1').textContent=P[pi][0];document.getElementById('l2').textContent=P[pi][1];h.classList.remove('out')},450)},600000)}
var USE_EMBED=!/claude|anthropic/i.test(location.hostname);/* prawdziwa mapa Google włącza się sama poza podglądem Claude (tam ramki innych stron są blokowane); wymuś true/false, jeśli trzeba */
if(USE_EMBED){document.getElementById('mpv').innerHTML='<iframe loading="lazy" title="Mapa dojazdu" src="https://www.google.com/maps?q=Bagienna+36,+23-400+Bi%C5%82goraj&output=embed"></iframe>'}
var FORM_ENDPOINT='';/* wpisz adres usługi formularzy (np. Formspree), a wiadomości będą wysyłane automatycznie */
var cf=document.getElementById('cf'),TO='kontakt@powerlandbilgoraj.pl';
function bad(id,m){var el=document.getElementById(id);el.classList.add('bad');document.querySelector('[data-e="'+id+'"]').textContent=m}
cf.addEventListener('submit',function(e){e.preventDefault();
document.querySelectorAll('.kf .bad').forEach(function(x){x.classList.remove('bad')});document.querySelectorAll('.err').forEach(function(x){x.textContent=''});
var n=cf.name.value.trim(),m=cf.email.value.trim(),sj=cf.subject.value.trim(),t=cf.message.value.trim(),ok=true;
if(cf.website.value)return;
if(!n){bad('f1','Podaj imię i nazwisko');ok=false}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){bad('f2','Podaj poprawny adres e-mail');ok=false}
if(!t){bad('f4','Wpisz treść wiadomości');ok=false}
if(!ok)return;
var body='Od: '+n+' ('+m+')\n\n'+t,subj=sj||'Wiadomość ze strony';
function done(sent){var k=document.getElementById('kf');k.classList.add('done');
if(sent){document.getElementById('okp').textContent='Dziękujemy, odpiszemy najszybciej, jak się da.';document.getElementById('mt').style.display='none';document.getElementById('cp').style.display='none'}
else{document.getElementById('okp').textContent='Ta wersja strony nie wysyła wiadomości sama. Otwórz ją w poczcie albo skopiuj i wyślij na '+TO+'.';document.getElementById('mt').href='mailto:'+TO+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);document.getElementById('cp').onclick=function(){try{navigator.clipboard.writeText(TO+'\n'+subj+'\n\n'+body);this.textContent='Skopiowano ✓'}catch(x){}}}}
if(FORM_ENDPOINT){fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:n,email:m,subject:subj,message:t})}).then(function(r){r.ok?done(true):done(false)}).catch(function(){done(false)})}else done(false)});
var w=['SKACZ','BAW SIĘ','ŚMIEJ SIĘ','URODZINY','PARK ROZRYWKI','SALA ZABAW','GIGANCI ROZTOCZA','RODZINNIE'];
var s=w.map(function(x){return x+' ✦ '}).join('');document.getElementById('mq').textContent=s+s+s+s;
document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){var g=b.dataset.g;document.querySelectorAll('.tab[data-g="'+g+'"]').forEach(function(x){x.setAttribute('aria-selected',x===b)});document.querySelectorAll('.panel[data-g="'+g+'"]').forEach(function(p){p.classList.toggle('on',p.id===b.dataset.p)})})});
document.querySelectorAll('.wch button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.wch button').forEach(function(x){x.setAttribute('aria-checked',x===b)});document.getElementById('wpick').textContent='Wybrane warsztaty: '+b.dataset.w+'. Zgłoś wybór przy rezerwacji urodzin.'})});
var WS=[
["🧪","Kraina Nietypowego Lodu","39 zł","Dzieci poznają niezwykłe właściwości suchego lodu i przekonują się, że nauka może wyglądać spektakularnie.",["efektowne doświadczenia z suchym lodem","tajemnicza mgła i niezwykłe bąbelki","czym suchy lód różni się od zwykłego"],"przedszkola, szkoły i inne grupy"],
["🌈","Kolorowy Zawrót Głowy","39 zł","Czy kolory potrafią nas oszukać? Świat barw, światła i iluzji optycznych. Dzieci same uczestniczą w doświadczeniach.",["eksperymenty z kolorami","zaskakujące złudzenia optyczne","jak powstają i mieszają się barwy"],"przedszkola i szkoły"],
["🔬","Laboratorium Małego Chemika","39 zł","Dzieci zakładają fartuchy i zamieniają się w młodych naukowców. Łączą składniki i obserwują reakcje.",["samodzielne doświadczenia","kolorowe i efektowne reakcje","zmiany kolorów i powstawanie piany"],"grupy szkolne"],
["🕯️","Świece z wosku","39 zł","Pachnące, kreatywne warsztaty. Każdy uczestnik tworzy własną, niepowtarzalną świecę.",["poznają etapy powstawania świecy","wybierają kolor i zapach","dekorują i zabierają ją do domu"],"przedszkola, szkoły i inne grupy"],
["🌲","Las w Szkle","49 zł","Własny miniaturowy, zielony świat w szklanym naczyniu. Dzieci uczą się, jak działa mały ekosystem i jak dbać o rośliny.",["samodzielne sadzenie roślin","układanie warstw podłoża","dekorowanie kamyczkami i dodatkami","wykonany las zabierają ze sobą"],"przedszkola, szkoły i inne grupy"],
["🌌","Kosmos w Szkle","39 zł","Podróż w kosmos bez opuszczania Ziemi. Każdy tworzy własną, kolorową galaktykę w szklanym naczyniu.",["tworzenie galaktyki w szkle","dekorowanie brokatem","ciekawostki o planetach i gwiazdach","kompozycję zabierają do domu"],"przedszkola, szkoły i inne grupy"],
["🍫","Czekoladowa Przygoda","39 zł","Skąd pochodzi kakao i jak powstaje czekolada? Każde dziecko robi własną, niepowtarzalną czekoladę.",["przygotowanie własnej czekolady","wybór dodatków i dekoracji","pakowanie i zabranie czekolady ze sobą"],"przedszkola, szkoły i inne grupy"],
["🧼","Pachnące Mydełka","39 zł","Krok po kroku poznajemy, jak powstaje mydło, a potem każdy tworzy swoje własne.",["wybór kolorów, zapachów i kształtów","kreatywne dekorowanie","gotowe mydełko zabierają do domu"],"przedszkola, szkoły i inne grupy"],
["🍕","Mały Pizzaiolo","39 zł","Dzieci zamieniają się w prawdziwych pizzaiolo i przygotowują własną pizzę. Na koniec degustacja.",["formowanie ciasta","sos i ulubione składniki","wspólne pieczenie","degustacja własnej pizzy"],"przedszkola i szkoły"],
["🛁","Naukowe SPA","39 zł","Pachnące warsztaty eksperymentalne: chemia, kosmetyki i świetna zabawa. Dzieci samodzielnie odmierzają, mieszają i łączą składniki.",["pachnące i kolorowe doświadczenia","poznawanie właściwości składników","własnoręcznie przygotowany produkt do zabrania"],"grupy szkolne"],
["🍓","Kuchnia Molekularna","","Gotowanie, chemia i fizyka w jednym. Dzieci tworzą jadalne kuleczki przypominające kawior i poznają zjawisko sferyfikacji.",["eksperymenty w kuchni jak w laboratorium","zmiana kształtu i konsystencji produktów","samodzielne doświadczenia"],"przedszkola i szkoły"],
["🥬","Czy kapusta ma „pe-ha”?","39 zł","Kolorowe warsztaty chemiczne. Kapusta zostaje chemicznym detektywem: poznajemy pH, kwasy i zasady.",["naturalny wskaźnik z czerwonej kapusty","samodzielne mieszanie i obserwacja zmian kolorów","wyciąganie wniosków"],"przedszkola i szkoły"],
["🎅","Laboratorium św. Mikołaja","","Magiczne warsztaty świąteczne dla grup szkolnych i przedszkolnych.",["świąteczny klimat","sezonowo, w okresie przedświątecznym"],"grupy szkolne i przedszkolne"],
["💚","Niesamowite polimery/slimery","","Dlaczego niektóre substancje są elastyczne i rozciągliwe? Dzieci łączą składniki, badają reakcje i właściwości.",["dużo samodzielnego eksperymentowania","zaskakujące reakcje","eksperymenty, których można dotknąć"],"przedszkola i szkoły"]];
var wg=document.getElementById('wgrid');
WS.forEach(function(w){var c=document.createElement('button');c.type='button';c.className='wc rv';c.setAttribute('aria-expanded','false');
c.innerHTML='<div class="wh"><span class="we">'+w[0]+'</span><div class="wt"><h4>'+w[1]+'</h4><span class="wp'+(w[2]?'':' ask')+'">'+(w[2]?w[2]+' / os.':'cena: zapytaj')+'</span></div></div><div class="wb"><p>'+w[3]+'</p><ul>'+w[4].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><div class="meta">⏱️ ok. 60 minut · '+(w[2]?w[2]+' / uczestnik':'cena do ustalenia przy rezerwacji')+' · 👧🧒 '+w[5]+'</div></div>';
c.addEventListener('click',function(){var o=c.classList.toggle('open');c.setAttribute('aria-expanded',o)});wg.appendChild(c)});
var EV=[
["🔥","Ogniska i spotkania integracyjne","Doskonałe zakończenie dnia pełnego atrakcji.",'<p>Wspólne ognisko to doskonałe zakończenie dnia pełnego atrakcji. Organizujemy ogniska dla grup szkolnych, przedszkolnych, rodzin oraz grup zorganizowanych, tworząc przestrzeń do odpoczynku, integracji i wspólnego spędzania czasu.</p><p>Pobyt można połączyć z zabawą w Powerland, warsztatami, animacjami oraz innymi atrakcjami, tworząc kompletny program wycieczki w jednym miejscu.</p>'],
["🎅","Wioska Świętego Mikołaja","Zimą Powerland zmienia się w bajkową, świąteczną krainę.",'<p>Zimą Powerland zmienia się w bajkową, świąteczną krainę. Wioska Świętego Mikołaja to miejsce pełne dekoracji, świateł, świątecznej atmosfery i atrakcji przygotowanych specjalnie dla najmłodszych.</p><p>Spotkanie ze Świętym Mikołajem, świąteczne warsztaty, animacje i wspólna zabawa pozwalają dzieciom poczuć prawdziwą magię Bożego Narodzenia.</p><p>To wyjątkowa propozycja na mikołajkowe i przedświąteczne wycieczki szkolne oraz przedszkolne.</p>'],
["🛷","Kuligi, zimowa przygoda w Powerland","Kiedy pojawia się śnieg, zapraszamy na zimowe kuligi.",'<p>Kiedy pojawia się śnieg, zapraszamy na zimowe kuligi, pełne radości, wyjątkowego klimatu i wspólnie spędzonych chwil.</p><p>Przejażdżkę można połączyć z ogniskiem, ciepłym poczęstunkiem, zabawami oraz innymi atrakcjami Powerland, tworząc kompletny program zimowego wyjazdu dla dzieci i dorosłych.</p>'],
["🥔","Dzień Pieczonego Ziemniaka","Jesienna przygoda dla grup szkolnych i przedszkolnych. Od 79 zł / dziecko.",'<p>Jesień w Powerland ma swój wyjątkowy klimat! Dzień Pieczonego Ziemniaka to propozycja szczególnie dla szkół i przedszkoli, łącząca zabawę na świeżym powietrzu z integracją i jesienną atmosferą.</p><p>Wspólne ognisko, pieczenie ziemniaków, zabawy i animacje sprawiają, że zwykła wycieczka zamienia się w pełen radości jesienny dzień.</p><div class="pk2"><div class="po"><h3>🥔 Dzień Pieczonego Ziemniaka</h3><p>Jesienna przygoda dla grup szkolnych i przedszkolnych. Ognisko, pieczenie ziemniaków i kiełbasek, gry integracyjne i animacje.</p><div class="bigp">79 zł<small> / dziecko</small></div><p><b>Pakiet I:</b> ok. 1,5 godz. + 1,5 godz. na parku lub 2 godz. w sali zabaw.</p><ul><li>wspólne ognisko</li><li>pieczenie ziemniaków i kiełbasek</li><li>gry i zabawy integracyjne</li><li>jesienne animacje</li><li>zabawa na Parku Rozrywki</li></ul></div><div class="po"><h3>🍫 Ziemniak + warsztaty</h3><p>To samo, plus warsztaty do wyboru: czekoladowe, eksperymentów lub mydełek.</p><div class="bigp">99 zł<small> / dziecko</small></div><p><b>Pakiet II:</b> ok. 2,5 godz. + 1,5 godz. na parku lub 2 godz. w sali zabaw.</p><ul><li>wszystko z pakietu I</li><li>warsztaty czekoladowe, eksperymentów lub mydełek</li></ul></div></div><span class="gift">1 opiekun na każde 10 dzieci gratis</span>']];
var eg=document.getElementById('evg');
EV.forEach(function(v){var c=document.createElement('button');c.type='button';c.className='xc rv'+(v[0]==='🥔'?' pot open fixed':'');c.setAttribute('aria-expanded','false');
c.innerHTML='<div class="xh"><span class="xe">'+v[0]+'</span><h3>'+v[1]+'</h3><span class="xt">+</span></div><div class="xs">'+v[2]+'</div><div class="xb">'+v[3]+'</div>';
c.addEventListener('click',function(e){if(c.classList.contains('fixed')||e.target.closest('.xb a'))return;var o=c.classList.toggle('open');c.setAttribute('aria-expanded',o)});eg.appendChild(c)});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});
var co=new IntersectionObserver(function(e){e.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);var n=+x.target.dataset.n,st=performance.now();(function f(t){var p=Math.min((t-st)/1400,1);x.target.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(st)})},{threshold:.5});
document.querySelectorAll('[data-n]').forEach(function(el){co.observe(el)});

/* intro z kleksem, raz na sesję */
(function(){var s=document.getElementById('splash'),k=document.getElementById('navk');if(!s||!k)return;var skip=false;
try{skip=sessionStorage.getItem('pl_splash')||matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
if(skip){s.remove();return}
try{sessionStorage.setItem('pl_splash','1')}catch(e){}
document.body.style.overflow='hidden';k.style.opacity=0;var im=s.firstElementChild;
setTimeout(function(){var a=im.getBoundingClientRect(),b=k.getBoundingClientRect();
var sc=b.width/a.width,dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
im.style.transform='translate('+dx+'px,'+dy+'px) scale('+sc+')';s.classList.add('out');
setTimeout(function(){k.style.opacity=1;s.remove();document.body.style.overflow=''},780)},1500)})();

/* galeria + lightbox. Żeby usunąć zdjęcie, skasuj jego wiersz poniżej */
(function(){var G=[
["zjezdzalnia","Kolorowa zjeżdżalnia wodna",540,720],["park-linowy","Park linowy",720,540],["dino","Dinozaur",542,720],
["piana-dzieci","Impreza z pianą",720,540],["karuzela","Karuzela łańcuchowa",720,540],["krolik-i-mis","Króliczek i miś tańczą z dziećmi",540,720],
["strefa-wodna","Strefa wodna",540,720],["szachy-giganty","Szachy giganty",720,540],["tunel-swietlny","Tunel świetlny",540,720],
["mis-samochodzik","Miś polarny przy samochodziku",540,720],["park-trampoliny","Park trampolin",720,540],["rozowe-drzewo","Różowe drzewo z huśtawkami",540,720],
["wedkowanie","Wędkowanie w fontannie z żabami",540,720],["grinch","Grinch na rowerku",540,720],["dino-plaza","Dinozaur na plaży",540,720],
["dino-w-pianie","Dinozaur w pianie",540,720],["giganci-krzeslo","Gigantyczne krzesło i stół",540,720],["publicznosc","Wspólna zabawa na scenie",720,542]];
var box=document.getElementById('gal');if(!box)return;var cur=0,lb,li,lt,last;
G.forEach(function(g,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Powiększ: '+g[1]);
b.innerHTML='<img src="img/foto/t/'+g[0]+'.webp" alt="'+g[1]+'" loading="lazy" width="'+g[2]+'" height="'+g[3]+'">';
b.addEventListener('click',function(){open(i,b)});box.appendChild(b)});
function build(){lb=document.createElement('div');lb.id='lb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Galeria zdjęć');
lb.innerHTML='<button class="lc" type="button" aria-label="Zamknij">×</button><button class="lp" type="button" aria-label="Poprzednie">‹</button><img alt=""><button class="ln" type="button" aria-label="Następne">›</button><div class="lt"></div>';
document.body.appendChild(lb);li=lb.querySelector('img');lt=lb.querySelector('.lt');
lb.querySelector('.lc').onclick=close;lb.querySelector('.lp').onclick=function(e){e.stopPropagation();go(-1)};lb.querySelector('.ln').onclick=function(e){e.stopPropagation();go(1)};
lb.addEventListener('click',function(e){if(e.target===lb)close()});
var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(d<0?1:-1);x0=null});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1)})}
function show(){var g=G[cur];li.src='img/foto/'+g[0]+'.webp';li.alt=g[1];lt.textContent=g[1]+'  ·  '+(cur+1)+' / '+G.length}
function open(i,from){if(!lb)build();last=from;cur=i;show();lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lc').focus()}
function go(d){cur=(cur+d+G.length)%G.length;show()}
function close(){lb.hidden=true;document.body.style.overflow='';if(last)last.focus()}
})();

/* menu hamburger */
(function(){var b=document.getElementById('burger'),m=document.getElementById('mm');if(!b||!m)return;
function set(o){m.hidden=!o;b.setAttribute('aria-expanded',o?'true':'false')}
b.addEventListener('click',function(){set(m.hidden)});
m.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
document.addEventListener('click',function(e){if(!m.hidden&&!m.contains(e.target)&&!b.contains(e.target))set(false)});
window.addEventListener('resize',function(){if(innerWidth>980)set(false)});
})();
