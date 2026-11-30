(function(){
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[data-pop]');
    if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    e.preventDefault();
    var href=a.href,o=document.createElement('div');
    o.className='pop-overlay';o.innerHTML='<span>ELSHA</span>';
    o.style.setProperty('--x',e.clientX+'px');o.style.setProperty('--y',e.clientY+'px');
    a.classList.add('popping');document.body.appendChild(o);
    requestAnimationFrame(function(){requestAnimationFrame(function(){o.classList.add('go')})});
    setTimeout(function(){location.href=href},620);
  });
  window.addEventListener('pageshow',function(e){if(e.persisted)document.querySelectorAll('.pop-overlay').forEach(function(n){n.remove()});document.querySelectorAll('.popping').forEach(function(n){n.classList.remove('popping')})});
  // shop.html?cat=kids|dress|acc opens that section directly
  var c=new URLSearchParams(location.search).get('cat');
  if(c){var b=document.querySelector('.category-pill[data-category="'+c.replace(/[^a-z]/g,'')+'"]');if(b)b.click()}
})();
