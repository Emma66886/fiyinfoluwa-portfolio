(function(){
var $=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))},pages=$('.page'),nav=document.querySelector('.nav'),mb=document.querySelector('.mb'),first=true;
function show(){var p=pages[0];if(!p||p.id!=='p-work')return;var f=location.hash.slice(1);if(!/^(products|websites|decks)$/.test(f))f='all';
  $('.filt a').forEach(function(a){if(a.dataset.f===f)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});$('#p-work .pc').forEach(function(c){c.hidden=f!=='all'&&c.dataset.k!==f})}
function menu(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'}
mb.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
document.querySelector('.skip').addEventListener('click',function(e){e.preventDefault();var h=document.querySelector('.page.on h1');h.focus()});
/* lightbox */
var dlg=document.getElementById('lb'),im=dlg.querySelector('img'),cap=dlg.querySelector('p'),set=[],at=0;
function draw(){var b=set[at],i=b.querySelector('img');im.className=(+i.getAttribute('height')/+i.getAttribute('width')>1.9&&!('fit' in b.dataset))?'':'fit';im.src=i.currentSrc||i.src;im.alt=i.alt;cap.textContent=b.dataset.c+' ('+(at+1)+' of '+set.length+')';dlg.querySelector('.lv').scrollTop=0}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.shot');if(!b)return;set=$('.shot',b.closest('.gal')||b.closest('.page'));if(!b.closest('.gal'))set=set.filter(function(x){return !x.closest('.gal')});at=set.indexOf(b);draw();dlg.showModal()});
function mv(d){at=(at+d+set.length)%set.length;draw()}
dlg.querySelector('.pv').onclick=function(){mv(-1)};dlg.querySelector('.nx').onclick=function(){mv(1)};dlg.querySelector('.cl').onclick=function(){dlg.close()};
dlg.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')mv(-1);if(e.key==='ArrowRight')mv(1)});
dlg.querySelector('.lv').addEventListener('click',function(e){if(e.target===this)dlg.close()});
if(document.getElementById('cf'))(function(){
/* contact */
var fm=document.getElementById('cf'),say=document.getElementById('say'),K='fa-contact',ids=['c-name','c-email','c-type','c-msg'],el=function(i){return document.getElementById(i)};
try{var d=JSON.parse(localStorage.getItem(K)||'{}');ids.forEach(function(i){if(d[i])el(i).value=d[i]})}catch(e){}
fm.addEventListener('input',function(e){var x=el(e.target.id+'-e');if(x){x.textContent='';e.target.removeAttribute('aria-invalid')}try{var o={};ids.forEach(function(i){o[i]=el(i).value});localStorage.setItem(K,JSON.stringify(o))}catch(e){}});
function ok(){var bad=null;[['c-name',function(v){return v?'':'Enter your name.'}],['c-email',function(v){return /^\S+@\S+\.\S+$/.test(v)?'':'Enter an email address like name@example.com.'}],['c-msg',function(v){return v?'':'Write a short message.'}]].forEach(function(r){var i=el(r[0]),m=r[1](i.value.trim());el(r[0]+'-e').textContent=m;if(m){i.setAttribute('aria-invalid','true');bad=bad||i}else i.removeAttribute('aria-invalid')});if(bad)bad.focus();return !bad}
function text(){return 'Hi Fiyinfoluwa,\n\n'+el('c-msg').value.trim()+'\n\nLooking for: '+el('c-type').value+'\nFrom: '+el('c-name').value.trim()+' ('+el('c-email').value.trim()+')'}
fm.addEventListener('submit',function(e){e.preventDefault();if(!ok())return;var a=document.createElement('a');a.href='mailto:fiyinfoluwatolu6@gmail.com?subject='+encodeURIComponent('Project enquiry: '+el('c-type').value)+'&body='+encodeURIComponent(text());a.click();say.textContent='Your email app should open with the message ready to send. If it doesn’t, use Copy message.'});
function copy(t,m){var bad=function(){say.textContent='Copying is blocked here. My address is fiyinfoluwatolu6@gmail.com.'};try{navigator.clipboard.writeText(t).then(function(){say.textContent=m},bad)}catch(e){bad()}}
el('cp').onclick=function(){if(ok())copy(text(),'Message copied. Paste it into an email to fiyinfoluwatolu6@gmail.com.')};
})();
window.addEventListener('hashchange',show);show();
})();
