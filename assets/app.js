(function(){
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(b&&n){
    b.addEventListener('click',function(){
      var open=n.classList.toggle('open');
      b.setAttribute('aria-expanded',open?'true':'false');
    });
    n.addEventListener('click',function(e){
      if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');}
    });
  }
  document.querySelectorAll('[data-gallery]').forEach(function(g){
    var img=g.querySelector('[data-main-img]');
    g.querySelectorAll('.sw').forEach(function(btn){
      btn.addEventListener('click',function(e){
        e.preventDefault();
        if(img&&btn.dataset.img){img.src=btn.dataset.img;}
        g.querySelectorAll('.sw').forEach(function(x){x.setAttribute('aria-pressed','false');});
        btn.setAttribute('aria-pressed','true');
        var lbl=g.querySelector('[data-vname]');
        if(lbl&&btn.dataset.name){lbl.textContent=btn.dataset.name;}
      });
    });
  });
})();
