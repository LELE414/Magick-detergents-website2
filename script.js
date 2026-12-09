(function(){
  var ids=['home','product','effectiveness','order','distributors'];
  var PH='27786000054',EM='sales@fernocorporategroup.co.za';
  function v(i){return document.getElementById(i).value.trim()}
  function wire(id,subject,body){
    var f=document.getElementById(id),wa=f.querySelector('.wa'),ml=f.querySelector('.ml'),ok=f.querySelector('.ok');
    function upd(){var t=body();wa.href='https://wa.me/'+PH+'?text='+encodeURIComponent(subject+'\n'+t);ml.href='mailto:'+EM+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(t);}
    f.addEventListener('input',upd);
    f.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.send');if(a&&!f.checkValidity()){e.preventDefault();f.reportValidity();ok.textContent='Please fill in the required fields first.';}else if(a){ok.textContent='Your message is ready. Send it in the app that opens.';}});
    upd();return upd;
  }
  var q=document.getElementById('q');
  function qn(){return Math.max(1,parseInt(q.value,10)||1)}
  function tot(){var n=qn(),m=n*15,o=n*25;function s(i,t){document.getElementById(i).textContent=t}s('tb',n);s('to','R'+o);s('tm','R'+m);s('ts','R'+(o-m));s('tot','R'+m);return m}
  var updO=wire('orderForm','New Magick order',function(){return 'Product: Magick Ultra Dishwashing Liquid, Lemon Fresh, 750 ml\nQuantity: '+qn()+' bottle(s) at R15 each\nTotal: R'+tot()+' (saving R'+(qn()*10)+' vs other brands)\nName: '+v('on')+'\nPhone: '+v('op')+'\nDelivery address: '+v('oa')+'\nNotes: '+v('ox');});
  function step(d){q.value=Math.max(1,(parseInt(q.value,10)||1)+d);updO();}
  document.getElementById('minus').addEventListener('click',function(){step(-1)});
  document.getElementById('plus').addEventListener('click',function(){step(1)});
  wire('distForm','Magick distributor application',function(){return 'Name: '+v('dn')+'\nPhone: '+v('dp')+'\nEmail: '+v('de')+'\nArea: '+v('dl')+'\nMessage: '+v('dm');});
  function route(){
    var h=(location.hash||'#home').slice(1);
    if(ids.indexOf(h)<0)h='home';
    ids.forEach(function(i){document.getElementById(i).classList.toggle('on',i===h)});
    document.querySelectorAll('header nav a').forEach(function(a){
      if(a.getAttribute('href')==='#'+h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);route();
  document.getElementById('contact').addEventListener('submit',function(e){
    e.preventDefault();
    document.getElementById('ok').textContent='Thank you. We’ll be in touch soon. (Demo form)';
    e.target.reset();
  });
})();
