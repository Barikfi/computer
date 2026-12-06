(function(){
 var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
 var slides=$$('.slide'),dots=$('.dots'),i=0,t;
 slides.forEach(function(_,n){var b=document.createElement('button');b.setAttribute('aria-label','Slide '+(n+1));b.onclick=function(){go(n)};dots.appendChild(b)});
 function go(n){i=(n+slides.length)%slides.length;slides.forEach(function(s,k){s.classList.toggle('on',k===i)});$$('button',dots).forEach(function(d,k){d.classList.toggle('on',k===i)});clearInterval(t);t=setInterval(function(){go(i+1)},5500)}
 $('.arrow.l').onclick=function(){go(i-1)};$('.arrow.r').onclick=function(){go(i+1)};go(0);
 var tr=$('#track');$('#pp').onclick=function(){tr.classList.toggle('paused')};
 var nav=$('#nav'),bg=$('#burger');bg.onclick=function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
 var fs=16;$$('[data-fs]').forEach(function(b){b.onclick=function(){var d=+b.dataset.fs;fs=d===0?16:Math.max(13,Math.min(22,fs+d*2));document.documentElement.style.setProperty('--fs',fs+'px')}});
 $('#contrast').onclick=function(){document.body.classList.toggle('hc')};
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,to=+el.dataset.to,s=performance.now();(function f(n){var p=Math.min((n-s)/1400,1);el.textContent=Math.round(to*p);if(p<1)requestAnimationFrame(f)})(s)})},{threshold:.5});
 $$('[data-to]').forEach(function(e){io.observe(e)});
 var lb=$('#lb'),box=$('div',lb);$$('.grid button').forEach(function(b){b.onclick=function(){box.style.backgroundImage=b.style.backgroundImage;lb.hidden=false}});
 lb.onclick=function(e){if(e.target!==box)lb.hidden=true};document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.hidden=true});
 var up=$('#top');addEventListener('scroll',function(){up.hidden=scrollY<400});up.onclick=function(){scrollTo({top:0})};
 $('#yr').textContent=new Date().getFullYear();
})();
