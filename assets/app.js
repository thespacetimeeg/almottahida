(function(){
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(!b||!n)return;
  b.addEventListener('click',function(){
    var open=n.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');
  });
  n.addEventListener('click',function(e){
    if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');}
  });
})();
