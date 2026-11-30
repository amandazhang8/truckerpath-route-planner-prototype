/* Prototype interactions — not part of the shipped page */
(function(){
  // inside the phone-preview iframe, hide the review toolbar (it belongs to the host page)
  if(window.self!==window.top){document.addEventListener('DOMContentLoaded',function(){var b=document.querySelector('.rp-bar');if(b)b.style.display='none'})}
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* ---------- sample data (placeholder, not real) ---------- */
  var CATS=[
    {id:'truckstops',label:'Truck stops',count:214},
    {id:'parking',label:'Truck parking',count:96},
    {id:'diesel',label:'Diesel stations',count:143},
    {id:'rest',label:'Rest areas',count:38},
    {id:'hotels',label:'Hotels with truck parking',count:58},
    {id:'walmart',label:'Walmarts with truck parking',count:22},
    {id:'repair',label:'Truck repair',count:31},
    {id:'tires',label:'Truck tires',count:14},
    {id:'wash',label:'Truck wash',count:9},
    {id:'weigh',label:'Weigh stations',count:12},
    {id:'scales',label:'Scales',count:7}
  ];
  var ROWS={
    truckstops:[
      {n:'Sapp Bros. — Troy, IL',m:'Mile 92 · 0.4 mi off'},
      {n:'Road Ranger — Mount Vernon, IL',m:'Mile 143 · 0.7 mi off'},
      {n:"Love's — Sikeston, MO",m:'Mile 205 · 0.3 mi off'},
      {n:'TA — Joplin, MO',m:'Mile 344 · on exit',x:1},
      {n:'Pilot — El Reno, OK',m:'Mile 512 · 1.1 mi off',x:1},
      {n:'Flying J — Ardmore, OK',m:'Mile 664 · on exit',x:1},
      {n:'Buc-ee’s — Terrell, TX',m:'Mile 871 · 0.6 mi off',x:1}],
    parking:[
      {n:'Hampton Truck Stop — Springfield, IL',m:'Mile 118 · on route'},
      {n:'County rest area — I-44 W, mm 185',m:'Mile 341 · on route'},
      {n:'Paid lot — Rolla, MO',m:'Mile 262 · 0.9 mi off'},
      {n:'Pilot overflow — Joplin, MO',m:'Mile 348 · 0.3 mi off',x:1},
      {n:'Secured yard — Oklahoma City, OK',m:'Mile 508 · 1.4 mi off',x:1},
      {n:'Travel Center lot — Waxahachie, TX',m:'Mile 892 · on exit',x:1}],
    diesel:[
      {n:'Thorntons — Springfield, IL',m:'Mile 121 · 0.5 mi off'},
      {n:'Casey’s — Lebanon, MO',m:'Mile 232 · on exit'},
      {n:'Taqueria Fuel Stop — Oklahoma City, OK',m:'Mile 503 · 0.8 mi off'},
      {n:'Loves — Arkoma, OK',m:'Mile 428 · on exit',x:1},
      {n:'Petro — Denton, TX',m:'Mile 845 · 0.4 mi off',x:1}],
    rest:[
      {n:'Rest area — I-55 S, mm 65',m:'Mile 65 · on route'},
      {n:'Rest area — I-44 W, mm 189',m:'Mile 345 · on route'},
      {n:'Rest area — I-35 S, mm 51',m:'Mile 668 · on route',x:1},
      {n:'Rest area — I-35 S, mm 121',m:'Mile 738 · on route',x:1}],
    hotels:[
      {n:'Red Roof — Springfield, IL',m:'Mile 116 · 1.2 mi off'},
      {n:'Best Western — Joplin, MO',m:'Mile 347 · 2.0 mi off'},
      {n:'La Quinta — Oklahoma City, OK',m:'Mile 510 · 1.8 mi off',x:1}],
    walmart:[
      {n:'Walmart — Jacksonville, IL',m:'Mile 78 · 1.1 mi off'},
      {n:'Walmart — Guthrie, OK',m:'Mile 556 · 2.2 mi off'},
      {n:'Walmart — Greenville, TX',m:'Mile 858 · 1.6 mi off',x:1}],
    repair:[
      {n:'Speedco — Bolingbrook, IL',m:'Mile 28 · on exit'},
      {n:'Diesel Doctor — Joplin, MO',m:'Mile 346 · 0.9 mi off'},
      {n:'TA Truck Service — Oklahoma City, OK',m:'Mile 506 · on exit',x:1}],
    tires:[
      {n:'Love’s Tire Pass — Springfield, MO',m:'Mile 224 · 0.7 mi off'},
      {n:'Bridgestone — Denton, TX',m:'Mile 847 · 1.3 mi off',x:1}],
    wash:[
      {n:'Blue Beacon — Troy, IL',m:'Mile 94 · 1.0 mi off'},
      {n:'Wash Guys — Ardmore, OK',m:'Mile 662 · 0.8 mi off',x:1}],
    weigh:[
      {n:'Weigh station — I-55 S, mm 54 (Williamsville, IL)',m:'Mile 54'},
      {n:'Weigh station — I-44 W, mm 161 (Leasburg, MO)',m:'Mile 317'},
      {n:'Weigh station — I-35 S, mm 84 (Marietta, OK)',m:'Mile 701',x:1}],
    scales:[
      {n:'Cat scale — Sapp Bros., Troy, IL',m:'Mile 92 · on site'},
      {n:'Cat scale — Love’s, Sikeston, MO',m:'Mile 205 · on site',x:1}]
  };
  var PINS={
    truckstops:[[134,112],[196,300],[318,362],[244,282],[420,478]],
    parking:[[150,170],[298,330],[478,532],[272,306]],
    diesel:[[176,224],[338,394],[508,562],[208,258]],
    rest:[[142,140],[308,346],[448,502]],
    hotels:[[158,196],[352,414],[456,512]],
    walmart:[[126,92],[382,436],[524,542]],
    repair:[[118,76],[344,404],[414,470]],
    tires:[[232,270],[464,520]],
    wash:[[140,152],[470,540]],
    weigh:[[188,236],[432,492]],
    scales:[[140,152],[212,262]]
  };
  var ALERTS=[
    {t:'ROAD CLOSED',h:'I-35 S — all lanes closed near Wynnewood, OK (mm 51)',m:'Crash · Detour via US-177 · Updated 8:41 AM CT'},
    {t:'CONSTRUCTION',h:'I-44 W — right lane closed mm 185–191 (Lebanon, MO)',m:'Bridge rehab · Expect delays · Updated 7:58 AM CT',x:1},
    {t:'INCIDENT',h:'I-55 S — crash, left shoulder blocked mm 92 (Troy, IL)',m:'Updated 8:22 AM CT',x:1},
    {t:'CONSTRUCTION',h:'I-35 S — ramp closed at exit 99 (Pauls Valley, OK)',m:'Detour posted · Updated 6:40 AM CT',x:1},
    {t:'INCIDENT',h:'I-45? — ignored',m:'',skip:1},
    {t:'CONSTRUCTION',h:'I-55 S — lane restriction mm 40–46 (Springfield, IL)',m:'Overnight work · Updated 5:12 AM CT',x:1},
    {t:'INCIDENT',h:'I-44 W — stalled vehicle, right lane mm 253 (Joplin, MO)',m:'Updated 8:47 AM CT',x:1},
    {t:'INCIDENT',h:'I-35 S — debris in roadway mm 138 (Purcell, OK)',m:'Updated 8:02 AM CT',x:1},
    {t:'CONSTRUCTION',h:'US-75 alt — width limit 12 ft near Waxahachie, TX',m:'Updated yesterday',x:1},
    {t:'INCIDENT',h:'I-20 E — sigalert? — ignored',m:'',skip:1}
  ].filter(function(a){return !a.skip});

  /* ---------- state ---------- */
  var role='guest';
  function setRole(r){
    role=r; document.body.setAttribute('data-role',r);
    $$('.rp-bar .seg[data-seg=role] button').forEach(function(b){b.classList.toggle('on',b.dataset.v===r)});
    renderPlaces(); renderRoads(); updateCaps();
  }
  function updateCaps(){
    $$('.rp-sec').forEach(function(sec){
      var cap=sec.querySelector('.cnt');
      if(cap&&cap.dataset.guest) cap.textContent=(role==='guest')?cap.dataset.guest:cap.dataset.auth;
    });
  }

  /* ---------- map ---------- */
  var SVGNS='http://www.w3.org/2000/svg';
  function pin(parent,cat,x,y,mode,label){
    var g=document.createElementNS(SVGNS,'g');
    g.setAttribute('class','rp-pin'); g.setAttribute('data-cat',cat);
    if(mode==='paid'){
      var p=document.createElementNS(SVGNS,'path');
      p.setAttribute('d','M'+(x-16)+','+y+' a16,16 0 1,1 32,0 c0,11 -16,26 -16,26 c0,0 -16,-15 -16,-26 z');
      p.setAttribute('fill','#1688ca'); p.setAttribute('stroke','#fff'); p.setAttribute('stroke-width','2.5');
      var c=document.createElementNS(SVGNS,'circle');
      c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r','7');c.setAttribute('fill','#fff');
      g.appendChild(p);g.appendChild(c);
    }else if(mode==='free'){
      var d=document.createElementNS(SVGNS,'circle');
      d.setAttribute('cx',x);d.setAttribute('cy',y);d.setAttribute('r','5');
      d.setAttribute('fill','#1688ca');d.setAttribute('opacity','.55');
      var ring=document.createElementNS(SVGNS,'circle');
      ring.setAttribute('cx',x);ring.setAttribute('cy',y);ring.setAttribute('r','8.5');
      ring.setAttribute('fill','none');ring.setAttribute('stroke','#1688ca');ring.setAttribute('opacity','.3');
      g.appendChild(ring);g.appendChild(d);
    }else{
      var h=document.createElementNS(SVGNS,'circle');
      h.setAttribute('cx',x);h.setAttribute('cy',y);h.setAttribute('r','3.5');
      h.setAttribute('fill','#fff');h.setAttribute('stroke','#babfc4');h.setAttribute('stroke-width','1.5');
      g.appendChild(h);
    }
    var tip=$('#rp-tip');
    g.addEventListener('mouseenter',function(){tip.textContent=label;tip.style.left=x+'px';tip.style.top=(y-18)+'px';tip.classList.add('on')});
    g.addEventListener('mouseleave',function(){tip.classList.remove('on')});
    g.addEventListener('click',function(){showTab('places');setChip(cat);var sec=$('.rp-sec[data-cat='+cat+']');if(sec){sec.scrollIntoView({block:'center'});sec.style.transition='none';sec.style.background='var(--tpl-blue-wash)';setTimeout(function(){sec.style.background=''},600)}});
    parent.appendChild(g);
  }
  function alertTri(parent,x,y){
    var g=document.createElementNS(SVGNS,'g');
    g.setAttribute('class','rp-pin');
    var p=document.createElementNS(SVGNS,'path');
    p.setAttribute('d','M'+x+','+(y-10)+' L'+(x+10)+','+(y+8)+' L'+(x-10)+','+(y+8)+' Z');
    p.setAttribute('fill','#eb5200');p.setAttribute('stroke','#fff');p.setAttribute('stroke-width','2');
    var t=document.createElementNS(SVGNS,'text');
    t.setAttribute('x',x);t.setAttribute('y',y+6);t.setAttribute('text-anchor','middle');
    t.setAttribute('font-family','Poppins');t.setAttribute('font-size','9');t.setAttribute('font-weight','700');t.setAttribute('fill','#fff');
    t.textContent='!';
    g.appendChild(p);g.appendChild(t);parent.appendChild(g);
  }
  function renderMap(){
    var layer=$('#rp-pins'); if(!layer) return;
    layer.innerHTML='';
    CATS.forEach(function(c){
      var pts=PINS[c.id]||[];
      pts.forEach(function(pt,i){
        var mode=(i<3)?'free':'locked';
        var row=(ROWS[c.id]||[])[i]||{n:c.label};
        pin(layer,c.id,pt[0],pt[1],i===0&&c.id==='truckstops'?'paid':mode,row.n);
      });
    });
    // 511: closure always; others only when unlocked
    alertTri(layer,478,532);
    if(role!=='guest'){alertTri(layer,338,394);alertTri(layer,176,224);}
  }

  /* ---------- places list ---------- */
  function renderPlaces(){
    var host=$('#rp-list'); if(!host) return;
    host.innerHTML='';
    CATS.forEach(function(c){
      var sec=document.createElement('div');
      sec.className='rp-sec'; sec.setAttribute('data-cat',c.id);
      var rows=ROWS[c.id]||[];
      var free=rows.filter(function(r){return !r.x}).length;
      var extra=rows.filter(function(r){return r.x}).length;
      var h='<div class="rp-sec-h"><h4>'+c.label+'</h4><span class="cnt" data-guest="'+c.count+' on this route · showing the first '+free+' free" data-auth="'+c.count+' on this route · showing all">'+c.count+' on this route · showing the first '+free+' free</span></div>';
      sec.innerHTML=h;
      rows.forEach(function(r){
        var d=document.createElement('div');
        d.className='rp-row'+(r.x?' rp-extra':'');
        d.innerHTML='<span class="nm">'+r.n+'</span><span class="meta">'+r.m+'</span>';
        sec.appendChild(d);
      });
      if(c.id==='weigh'){
        var note=document.createElement('div');
        note.className='rp-status-note';
        note.innerHTML='ⓘ Weigh station open / closed status is available in the Trucker Path app.';
        sec.appendChild(note);
      }else if(role==='guest'){
        var lk=document.createElement('div');
        lk.className='rp-locked';
        lk.innerHTML='<span class="lk">🔒</span><h5>'+(c.count-free)+' more '+c.label.toLowerCase()+' on this route</h5>'+
          '<p>See every one with reviews, amenities and how far off the route it is.</p>'+
          '<button class="tp-site-button tp-site-button_component tp-site-button_variant-primary js-signup">Sign up free</button>'+
          '<a class="js-app">or open in the Trucker Path app</a>';
        sec.appendChild(lk);
      }
      host.appendChild(sec);
    });
    bindSignups();
    applyFilter(curCat);
    updateCaps();
  }

  /* ---------- roads list ---------- */
  function renderRoads(){
    var host=$('#rp-alerts'); if(!host) return;
    host.innerHTML='';
    var closures=ALERTS.filter(function(a){return a.t==='ROAD CLOSED'}).length,
        cons=ALERTS.filter(function(a){return a.t==='CONSTRUCTION'}).length,
        inc=ALERTS.filter(function(a){return a.t==='INCIDENT'}).length;
    $('#rp-n-closure').textContent=closures;
    $('#rp-n-cons').textContent=cons;
    $('#rp-n-inc').textContent=inc;
    ALERTS.forEach(function(a){
      var d=document.createElement('div');
      d.className='rp-alert'+(a.t!=='ROAD CLOSED'?' info':'')+(a.x?' rp-extra':'');
      d.innerHTML='<div class="t">'+a.t+'</div><h4>'+a.h+'</h4><div class="meta">'+a.m+'</div>';
      host.appendChild(d);
    });
    var lk=$('#rp-roads-lock');
    var tabRoads=document.querySelector('.rp-tab[data-tab=roads] .n');
    if(tabRoads) tabRoads.textContent=ALERTS.length;
    var lh=lock.querySelector('h5');
    if(lh) lh.textContent=(ALERTS.length-1)+' more alerts along this route';
    lk.style.display=(role==='guest')?'block':'none';
  }

  /* ---------- tabs / chips ---------- */
  var curCat='all';
  function setChip(id){
    curCat=id;
    $$('.rp-chip').forEach(function(ch){ch.classList.toggle('on',ch.dataset.cat===id)});
    applyFilter(id);
  }
  function applyFilter(id){
    $$('.rp-sec').forEach(function(sec){
      sec.style.display=(id==='all'||sec.getAttribute('data-cat')===id)?'':'none';
    });
    $$('#rp-pins .rp-pin[data-cat]').forEach(function(p){
      p.style.display=(id==='all'||p.getAttribute('data-cat')===id)?'':'none';
    });
    var paid=$('#rp-paid-card');
    if(paid) paid.style.display=(id==='all'||id==='truckstops')?'':'none';
  }
  function showTab(name){
    $$('.rp-tab').forEach(function(t){t.classList.toggle('on',t.dataset.tab===name)});
    $$('.rp-pane').forEach(function(p){p.classList.toggle('on',p.id==='rp-pane-'+name)});
  }

  /* ---------- modal ---------- */
  function openModal(){$('#rp-modal').classList.add('on')}
  function closeModal(){$('#rp-modal').classList.remove('on')}
  function bindSignups(){
    $$('.js-signup').forEach(function(b){b.onclick=openModal});
    $$('.js-app').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded',function(){
    // prefill sample route for one-click review
    var o=$('#trp-static-origin'),d=$('#trp-static-destination');
    if(o)o.value='Chicago, IL'; if(d)d.value='Dallas, TX';
    // block real form submits
    $$('form').forEach(function(f){f.setAttribute('novalidate','');f.addEventListener('submit',function(e){e.preventDefault();goResult(f)})});
    // lane links
    $$('a[href*="truck-route-planner/result"]').forEach(function(a){
      a.addEventListener('click',function(e){
        e.preventDefault();
        var q=new URLSearchParams(a.getAttribute('href').split('?')[1]||'');
        var o=$('#trp-static-origin'),d=$('#trp-static-destination');
        if(o&&q.get('o'))o.value=q.get('o');
        if(d&&q.get('d'))d.value=q.get('d');
        goResult();
      });
    });
    $('#rp-back').addEventListener('click',function(){$('#rp-result').hidden=true;document.body.classList.remove('rp-solid-header');window.scrollTo({top:0})});
    // tabs
    $$('.rp-tab').forEach(function(t){t.addEventListener('click',function(){showTab(t.dataset.tab)})});
    // chips
    $$('.rp-chip').forEach(function(ch){ch.addEventListener('click',function(){setChip(ch.dataset.cat)})});
    // chrome login/signup -> modal
    $$('.tp-site-header a,.tp-site-header button').forEach(function(a){
      var txt=(a.textContent||'').trim().toLowerCase();
      if(txt==='log in'||txt==='sign up'){a.addEventListener('click',function(e){e.preventDefault();openModal()})}
    });
    $('#rp-modal .x').addEventListener('click',closeModal);
    $('#rp-modal .dim').addEventListener('click',closeModal);
    document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});
    // review toolbar
    $$('.rp-bar .seg[data-seg=role] button').forEach(function(b){b.addEventListener('click',function(){setRole(b.dataset.v)})});
    $('#rp-dev-phone').addEventListener('click',function(){
      document.body.classList.add('rp-phone-mode');
      $('#rp-iframe').src=location.href.split('#')[0];
    });
    $('#rp-dev-exit').addEventListener('click',function(){document.body.classList.remove('rp-phone-mode')});
    setRole('guest'); renderMap(); renderPlaces(); renderRoads(); showTab('places');
  });

  function goResult(f){
    if(f){ // keep whatever the user typed; default sample
      var o=$('#trp-static-origin'),d=$('#trp-static-destination');
      if(o&&!o.value)o.value='Chicago, IL';
      if(d&&!d.value)d.value='Dallas, TX';
      var ro=$('#rp-origin'),rd=$('#rp-dest');
      if(ro&&o)ro.value=o.value;
      if(rd&&d)rd.value=d.value;
    }
    $('#rp-result').hidden=false;
    document.body.classList.add('rp-solid-header');
    window.scrollTo({top:$('#rp-result').offsetTop-8});
  }
})();
